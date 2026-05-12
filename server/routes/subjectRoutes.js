import express from "express";

import {
  addSubject,
  getSubjects,
  deleteSubject,
  updateSubject,
} from "../controllers/subjectController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router =
  express.Router();


// ➕ ADD SUBJECT

router.post(
  "/",
  authMiddleware,
  addSubject
);


// 📚 GET SUBJECTS

router.get(
  "/",
  authMiddleware,
  getSubjects
);


// ❌ DELETE SUBJECT

router.delete(
  "/:id",
  authMiddleware,
  deleteSubject
);


// ✏️ UPDATE SUBJECT

router.put(
  "/:id",
  authMiddleware,
  updateSubject
);

router.delete(
  "/:id",
  deleteSubject
);

export default router;