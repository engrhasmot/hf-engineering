import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Media from '@/models/media.model';

/**
 * Serves images stored in MongoDB by the upload fallback used when Cloudinary
 * env vars (CLOUDINARY_CLOUD_NAME / CLOUDINARY_API_KEY / CLOUDINARY_API_SECRET)
 * are not configured on the host. Public IDs look like db-uploads/<uuid>.
 *
 * Optional ?w=<width> returns a server-resized WebP thumbnail so small
 * gallery thumbnails do not depend on the Next.js image optimizer fetching
 * the full-size original. Widths are allowlisted; anything else (or any
 * resize failure) falls back to the original bytes unchanged.
 */
const ALLOWED_WIDTHS = [64, 96, 128, 160, 192, 256, 320];
const RESIZABLE_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/avif',
  'image/tiff',
]);

function requestedWidth(req: NextRequest): number | null {
  const raw = req.nextUrl.searchParams.get('w');
  if (!raw) return null;
  const width = Number.parseInt(raw, 10);
  return ALLOWED_WIDTHS.includes(width) ? width : null;
}

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ publicId: string[] }> }
) {
  const { publicId: segments } = await params;
  const publicId = segments.map(decodeURIComponent).join('/');

  await dbConnect();
  const media = await Media.findOne({ publicId }).select('+data').lean();
  if (!media?.data) {
    return NextResponse.json({ error: 'Image not found' }, { status: 404 });
  }

  const bytes = Buffer.isBuffer(media.data)
    ? media.data
    : Buffer.from((media.data as any).buffer ?? media.data);
  const mimeType = media.mimeType || 'application/octet-stream';
  const width = requestedWidth(req);

  if (width && RESIZABLE_TYPES.has(mimeType)) {
    try {
      const sharp = (await import('sharp')).default;
      const resized = await sharp(bytes)
        .rotate()
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 75 })
        .toBuffer();
      return new NextResponse(new Uint8Array(resized), {
        headers: {
          'Content-Type': 'image/webp',
          'Content-Length': String(resized.length),
          'Cache-Control': 'public, max-age=31536000, immutable',
          'X-Content-Type-Options': 'nosniff',
        },
      });
    } catch {
      // Fall through to the original bytes below.
    }
  }

  return new NextResponse(new Uint8Array(bytes), {
    headers: {
      'Content-Type': mimeType,
      'Content-Length': String(bytes.length),
      'Cache-Control': 'public, max-age=31536000, immutable',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
