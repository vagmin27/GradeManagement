import mongoose from "mongoose";

const subjectSchema =
  new mongoose.Schema({

    name: {
      type: String,
      required: true,
    },

    subjectId: {
      type: String,
      required: true,
      unique: true,
    },

    code: {
      type: String,
      required: true,
    },

    faculty: {
      type: String,
    },

    hardness: {
      type: Number,
      required: true,
    },

  });

export default mongoose.model(
  "Subject",
  subjectSchema
);