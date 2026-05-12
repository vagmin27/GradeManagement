import mongoose from "mongoose";

const userSchema =
  new mongoose.Schema({

    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      enum: [
        "admin",
        "faculty",
        "student",
      ],
      default: "student",
    },

    branch: String,

    semester: Number,

    rollNumber: String,

    studentId: {
      type: String,
      unique: true,
    },

    cgpa: {
      type: Number,
      default: 0,
    },
  });

export default mongoose.model(
  "User",
  userSchema
);