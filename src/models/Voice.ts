import mongoose, { Schema, Document, Model } from "mongoose";

export interface IVoice extends Document {
  userId: mongoose.Types.ObjectId;
  name: string;
  type: "stock" | "cloned" | "custom";
  provider: "elevenlabs" | "openai" | "custom" | "built-in";
  providerVoiceId: string;
  previewUrl?: string;
  createdAt: Date;
}

const VoiceSchema: Schema<IVoice> = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true },
    type: { type: String, enum: ["stock", "cloned", "custom"], default: "stock" },
    provider: { type: String, enum: ["elevenlabs", "openai", "custom", "built-in"], default: "built-in" },
    providerVoiceId: { type: String, required: true },
    previewUrl: { type: String },
  },
  { timestamps: true }
);

const Voice: Model<IVoice> = mongoose.models.Voice || mongoose.model<IVoice>("Voice", VoiceSchema);
export default Voice;
