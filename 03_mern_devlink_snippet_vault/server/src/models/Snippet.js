import mongoose from "mongoose";

const snippetSchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    title: { type: String, required: true, trim: true },
    language: { type: String, required: true, lowercase: true, default: "javascript" },
    code: { type: String, required: true },
    tags: [{ type: String, lowercase: true, trim: true }],
    isPublic: { type: Boolean, default: false },
  },
  { timestamps: true }
);

snippetSchema.index({ title: "text", code: "text", tags: "text" });

export default mongoose.model("Snippet", snippetSchema);
