import mongoose, { Schema, Document, Model } from "mongoose";

export interface IVideoJob extends Document {
  userId: mongoose.Types.ObjectId;
  status: "queued" | "processing" | "completed" | "failed";
  progress: number;
  step: string;
  title: string;
  script: string;
  voiceId: mongoose.Types.ObjectId;
  aspectRatio: "16:9" | "9:16" | "1:1" | "4:3";
  visuals: Array<{ type: "image" | "ai" | "color"; url?: string; order: number }>;
  audioUrl?: string;
  videoUrl?: string;
  durationSeconds?: number;
  error?: string;
  createdAt: Date;
  completedAt?: Date;
}

const VideoJobSchema: Schema<IVideoJob> = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    status: { type: String, enum: ["queued", "processing", "completed", "failed"], default: "queued" },
    progress: { type: Number, default: 0 },
    step: { type: String, default: "Queued" },
    title: { type: String, required: true },
    script: { type: String, required: true },
    voiceId: { type: Schema.Types.ObjectId, ref: "Voice", required: true },
    aspectRatio: { type: String, enum: ["16:9", "9:16", "1:1", "4:3"], default: "16:9" },
    visuals: [{ type: { type: String }, url: String, order: Number }],
    audioUrl: String,
    videoUrl: String,
    durationSeconds: Number,
    error: String,
    completedAt: Date,
  },
  { timestamps: true }
);

const VideoJob: Model<IVideoJob> = mongoose.models.VideoJob || mongoose.model<IVideoJob>("VideoJob", VideoJobSchema);
export default VideoJob;
