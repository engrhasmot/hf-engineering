import { v2 as cloudinary } from 'cloudinary';
import { randomUUID } from 'crypto';
import dbConnect from '@/lib/db';
import Media from '@/models/media.model';

/**
 * Cloudinary credentials are read from server env vars. The canonical names are
 * CLOUDINARY_CLOUD_NAME / CLOUDINARY_API_KEY / CLOUDINARY_API_SECRET.
 * A single CLOUDINARY_URL (cloudinary://<api_key>:<api_secret>@<cloud_name>,
 * the format Cloudinary's dashboard shows) is also accepted, as is the public
 * cloud-name alias. If none of these are set on the host (e.g. Vercel), the
 * SDK throws "Must supply api_key" on upload — so uploads fall back to
 * database storage (see uploadImageBuffer) instead of failing.
 */
function resolveCloudinaryConfig() {
  let cloudName =
    process.env.CLOUDINARY_CLOUD_NAME ||
    process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ||
    '';
  let apiKey = process.env.CLOUDINARY_API_KEY || '';
  let apiSecret = process.env.CLOUDINARY_API_SECRET || '';

  const cloudinaryUrl = process.env.CLOUDINARY_URL || '';
  if (cloudinaryUrl.startsWith('cloudinary://')) {
    try {
      const parsed = new URL(cloudinaryUrl);
      apiKey = apiKey || decodeURIComponent(parsed.username);
      apiSecret = apiSecret || decodeURIComponent(parsed.password);
      cloudName = cloudName || parsed.hostname;
    } catch {
      // Malformed CLOUDINARY_URL: ignore it and rely on the named vars.
    }
  }

  return { cloudName, apiKey, apiSecret };
}

const config = resolveCloudinaryConfig();

cloudinary.config({
  cloud_name: config.cloudName || undefined,
  api_key: config.apiKey || undefined,
  api_secret: config.apiSecret || undefined,
  secure: true,
});

export default cloudinary;

export function isCloudinaryConfigured(): boolean {
  return Boolean(config.cloudName && config.apiKey && config.apiSecret);
}

/** Names (never values) of the canonical env vars that are not set. */
export function missingCloudinaryEnvNames(): string[] {
  const missing: string[] = [];
  if (!config.cloudName) missing.push('CLOUDINARY_CLOUD_NAME');
  if (!config.apiKey) missing.push('CLOUDINARY_API_KEY');
  if (!config.apiSecret) missing.push('CLOUDINARY_API_SECRET');
  return missing;
}

export interface UploadedImage {
  url: string;
  publicId: string;
  storage: 'cloudinary' | 'database';
}

const DB_FALLBACK_PUBLIC_ID_PREFIX = 'db-uploads/';
/** Keep database-stored images well under MongoDB's 16 MB document limit. */
const DB_FALLBACK_MAX_BYTES = 8 * 1024 * 1024;

async function uploadToDatabase(
  buffer: Buffer,
  options: { mimeType: string; filename: string }
): Promise<UploadedImage> {
  if (buffer.length > DB_FALLBACK_MAX_BYTES) {
    throw new Error(
      'Image is too large for database fallback storage (max 8 MB). ' +
        'Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET on the server to enable Cloudinary uploads.'
    );
  }
  const publicId = `${DB_FALLBACK_PUBLIC_ID_PREFIX}${randomUUID()}`;
  const url = `/api/media/${publicId}`;
  await dbConnect();
  await Media.create({
    url,
    publicId,
    originalFilename: options.filename,
    mimeType: options.mimeType,
    sizeBytes: buffer.length,
    uploadedBy: 'admin',
    storage: 'database',
    data: buffer,
  });
  return { url, publicId, storage: 'database' };
}

/**
 * Upload an image buffer. Uses Cloudinary when its env vars are configured;
 * otherwise (or if Cloudinary rejects the credentials) stores the bytes in
 * MongoDB and serves them from /api/media/<publicId>, so admin uploads keep
 * working until the Cloudinary env vars are set on the host.
 * The Media record is created here for both storage backends.
 */
export async function uploadImageBuffer(
  buffer: Buffer,
  options: { folder?: string; mimeType: string; filename: string }
): Promise<UploadedImage> {
  if (isCloudinaryConfigured()) {
    try {
      const result = await new Promise<any>((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
          { folder: options.folder || 'hf-engineering/uploads', resource_type: 'image' },
          (error, uploadResult) => {
            if (error) reject(error);
            else resolve(uploadResult);
          }
        );
        uploadStream.end(buffer);
      });
      await dbConnect();
      await Media.create({
        url: result.secure_url,
        publicId: result.public_id,
        originalFilename: options.filename,
        mimeType: options.mimeType,
        sizeBytes: buffer.length,
        uploadedBy: 'admin',
        storage: 'cloudinary',
      });
      return { url: result.secure_url, publicId: result.public_id, storage: 'cloudinary' };
    } catch (error) {
      console.error(
        'Cloudinary upload failed, falling back to database storage:',
        error instanceof Error ? error.message : error
      );
    }
  } else {
    console.warn(
      `Cloudinary env vars missing (${missingCloudinaryEnvNames().join(', ')}); ` +
        'storing upload in database instead.'
    );
  }
  return uploadToDatabase(buffer, options);
}

/**
 * Upload an image to Cloudinary with optimization defaults.
 */
export async function uploadImage(
  file: string,
  folder: string = 'hf-engineering/projects'
) {
  return cloudinary.uploader.upload(file, {
    folder,
    resource_type: 'image',
    transformation: [
      { quality: 'auto:best', fetch_format: 'auto' },
    ],
  });
}

/**
 * Delete an image by its public ID (Cloudinary or database fallback).
 */
export async function deleteImage(publicId: string) {
  if (publicId.startsWith(DB_FALLBACK_PUBLIC_ID_PREFIX) || !isCloudinaryConfigured()) {
    await dbConnect();
    return Media.findOneAndDelete({ publicId });
  }
  return cloudinary.uploader.destroy(publicId);
}

/**
 * Generate an optimized Cloudinary URL with transformations.
 */
export function getOptimizedUrl(
  publicId: string,
  options: {
    width?: number;
    height?: number;
    crop?: string;
    quality?: string;
  } = {}
): string {
  const { width, height, crop = 'fill', quality = 'auto:best' } = options;
  return cloudinary.url(publicId, {
    transformation: [
      {
        width,
        height,
        crop,
        quality,
        fetch_format: 'auto',
      },
    ],
    secure: true,
  });
}
