import mongoose, { mongo } from "mongoose";
import bcrypt from "bcryptjs";

const courseSchema = new mongoose.Schema({
  title: {
    required: true,
    type: String,
  },
  description: {
    required: true,
    type: String,
    unique: true,
  },
});

export default mongoose.model("Course", courseSchema);
