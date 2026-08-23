import mongoose from "mongoose";

const newsSchema = new mongoose.Schema({
  title: String,
  description: String,
  image: String,
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category"
  },
   department: {
    type: String,
    enum: ["cse", "ise", "ece", "mech"],
    required: true
  },
  targetAudience: {
    type: String,
    enum: ["Student", "Teacher", "Both"],
    required: true
  },
  status: {
    type: String,
    enum: ["Published", "Draft"],
    default: "Published"
  },
  date: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model("News", newsSchema);
