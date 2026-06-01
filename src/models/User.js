import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    age: { type: Number, required: true },
    gender: { type: String, required: true, enum: ["male", "female"] },
    height: { type: Number, required: true },
    weight: { type: Number, required: true },
    preference: { type: String, required: true },
    goal: { type: String, required: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

export default mongoose.models.User || mongoose.model("User", UserSchema);
