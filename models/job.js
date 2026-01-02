import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    title: {
      type: String,
      required: true
    },

    company: {
      type: String,
      required: true
    },

    requirements: {
      type: String,
      required: true
    },

     location: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },
    },
  { timestamps: true }
);

export default mongoose.model("Job", jobSchema);
