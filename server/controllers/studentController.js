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


export const deleteStudent =
  async (req, res) => {

    try {

      await User.findByIdAndDelete(
        req.params.id
      );

      res.json({
        message:
          "Student Removed Successfully",
      });

    } catch (error) {

      res.status(500).json({
        message:
          error.message,
      });
    }
  };