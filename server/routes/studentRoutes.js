import express from "express";

import {
  getStudents,
  deleteStudent,
} from "../controllers/studentController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router =
  express.Router();


// GET STUDENTS

router.get(
  "/",
  authMiddleware,
  getStudents
);


// DELETE STUDENT

router.delete(
  "/:id",
  authMiddleware,
  deleteStudent
);

export default router;