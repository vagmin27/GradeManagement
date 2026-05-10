import express from "express";

import {
  addGrade,
  getGrades,
} from "../controllers/gradeController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router =
  express.Router();

router.post(
  "/",
  authMiddleware,
  addGrade
);

router.get(
  "/",
  authMiddleware,
  getGrades
);

export default router;