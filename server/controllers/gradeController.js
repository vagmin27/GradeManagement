import Grade from "../models/Grade.js";

export const addGrade =
  async (req, res) => {

    try {

      const {
        student,
        subject,
        internalMarks,
        externalMarks,
      } = req.body;

      const totalMarks =
        Number(internalMarks) +
        Number(externalMarks);

      let grade = "F";

      if (totalMarks >= 90)
        grade = "O";
      else if (totalMarks >= 80)
        grade = "A+";
      else if (totalMarks >= 70)
        grade = "A";
      else if (totalMarks >= 60)
        grade = "B+";
      else if (totalMarks >= 50)
        grade = "B";

      const newGrade =
        await Grade.create({

          student,

          subject,

          internalMarks,

          externalMarks,

          totalMarks,

          grade,
        });

      res.status(201).json(
        newGrade
      );

    } catch (error) {

      res.status(500).json({
        message:
          error.message,
      });
    }
  };


export const getGrades =
  async (req, res) => {

    try {

      const grades =
        await Grade.find()
          .populate("student")
          .populate("subject");

      res.json(grades);

    } catch (error) {

      res.status(500).json({
        message:
          error.message,
      });
    }
  };