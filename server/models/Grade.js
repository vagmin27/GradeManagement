import mongoose from "mongoose";

const gradeSchema =
  new mongoose.Schema({

    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    subject: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Subject",
    },

    internalMarks: Number,

    externalMarks: Number,

    totalMarks: Number,

    grade: String,
  });

export default mongoose.model(
  "Grade",
  gradeSchema
);