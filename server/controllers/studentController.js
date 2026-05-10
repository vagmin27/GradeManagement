import User from "../models/User.js";

export const getStudents =
  async (req, res) => {

    try {

      const students =
        await User.find({
          role: "student",
        });

      res.json(students);

    } catch (error) {

      res.status(500).json({
        message:
          error.message,
      });
    }
  };