import Subject from "../models/Subject.js";


// ➕ ADD SUBJECT

export const addSubject =
  async (req, res) => {

    try {

      const {
        name,
        code,
        faculty,
      } = req.body;

      const existingSubject =
        await Subject.findOne({
          code,
        });

      if (existingSubject) {

        return res.status(400).json({
          message:
            "Subject already exists",
        });
      }

      const subject =
        await Subject.create({

          name,

          code,

          faculty,
        });

      res.status(201).json(
        subject
      );

    } catch (error) {

      res.status(500).json({
        message:
          error.message,
      });
    }
  };


// 📚 GET ALL SUBJECTS

export const getSubjects =
  async (req, res) => {

    try {

      const subjects =
        await Subject.find();

      res.json(subjects);

    } catch (error) {

      res.status(500).json({
        message:
          error.message,
      });
    }
  };


// ❌ DELETE SUBJECT

export const deleteSubject =
  async (req, res) => {

    try {

      await Subject.findByIdAndDelete(
        req.params.id
      );

      res.json({
        message:
          "Subject deleted",
      });

    } catch (error) {

      res.status(500).json({
        message:
          error.message,
      });
    }
  };


// ✏️ UPDATE SUBJECT

export const updateSubject =
  async (req, res) => {

    try {

      const updatedSubject =
        await Subject.findByIdAndUpdate(

          req.params.id,

          req.body,

          {
            new: true,
          }
        );

      res.json(
        updatedSubject
      );

    } catch (error) {

      res.status(500).json({
        message:
          error.message,
      });
    }
  };