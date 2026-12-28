import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Media from '@/models/media.model';

/**
 * Serves images stored in MongoDB by the upload fallback used when Cloudinary
 * env vars (CLOUDINARY_CLOUD_NAME / CLOUDINARY_API_KEY / CLOUDINARY_API_SECRET)
 * are not configured on the host. Public IDs look like db-uploads/<uuid>.
 */
export async function GET(
  _req: NextRequest,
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

  return new NextResponse(new Uint8Array(bytes), {
    headers: {
      'Content-Type': media.mimeType || 'application/octet-stream',
      'Content-Length': String(bytes.length),
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
}
