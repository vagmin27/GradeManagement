import express from "express";

import {
  getStudents,
} from "../controllers/studentController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router =
  express.Router();

router.get(
  "/",
  authMiddleware,
  getStudents
);

export default router;