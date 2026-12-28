import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IMedia extends Document {
  url: string;
  publicId: string;
  originalFilename: string;
  mimeType: string;
  sizeBytes: number;
  uploadedBy: string;
  storage?: 'cloudinary' | 'database';
  /** Image bytes, only for database-fallback uploads (Cloudinary not configured). */
  data?: Buffer;
  createdAt: Date;
  updatedAt: Date;
}

const MediaSchema = new Schema<IMedia>(
  {
    url: { type: String, required: true },
    publicId: { type: String, required: true, unique: true },
    originalFilename: { type: String, required: true },
    mimeType: { type: String, required: true },
    sizeBytes: { type: Number, required: true },
    uploadedBy: { type: String, default: 'admin' },
    storage: { type: String, enum: ['cloudinary', 'database'], default: 'cloudinary' },
    // select:false so media list queries never carry image bytes.
    data: { type: Buffer, select: false },
  },
  { timestamps: true }
);

const Media: Model<IMedia> =
  mongoose.models.Media || mongoose.model<IMedia>('Media', MediaSchema);

export default Media;
