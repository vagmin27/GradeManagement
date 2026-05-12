import Grade from "../models/Grade.js";

import User from "../models/User.js";

import Subject from "../models/Subject.js";


// ➕ ADD GRADE

export const addGrade =
  async (req, res) => {

    try {

      const {
        student,
        subject,
        internalMarks,
        externalMarks,
      } = req.body;

      // FIND STUDENT USING studentId

      const foundStudent =
        await User.findOne({
          studentId: student,
        });

      if (!foundStudent) {

        return res.status(404).json({
          message:
            "Student not found",
        });
      }

      // FIND SUBJECT USING subjectId

      const foundSubject =
        await Subject.findOne({
          subjectId: subject,
        });

      if (!foundSubject) {

        return res.status(404).json({
          message:
            "Subject not found",
        });
      }

      const totalMarks =
        Number(internalMarks) +
        Number(externalMarks);

      let grade = "F";

      if (totalMarks >= 90)
        grade = "O";

      else if (totalMarks >= 80)
        grade = "A";

      else if (totalMarks >= 70)
        grade = "B";

      else if (totalMarks >= 60)
        grade = "C";

      else if (totalMarks >= 50)
        grade = "D";
      
      else if (totalMarks >= 35)
        grade = "E";

      const newGrade =
        await Grade.create({

          student:
            foundStudent._id,

          subject:
            foundSubject._id,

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


// 📚 GET ALL GRADES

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