import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import studentRoutes from "./routes/studentRoutes.js";
import subjectRoutes from "./routes/subjectRoutes.js";
import gradeRoutes from "./routes/gradeRoutes.js";


dotenv.config();

connectDB();

const app = express();

app.use(cors());

app.use(express.json());


// ROUTES

app.use(
  "/api/auth",
  authRoutes
);

app.use(
  "/api/students",
  studentRoutes
);

app.use(
  "/api/grades",
  gradeRoutes
);

app.use(
  "/api/subjects",
  subjectRoutes
);

app.get("/", (req, res) => {
  res.send(
    "Server Running"
  );
});


const PORT =
  process.env.PORT || 5000;

app.listen(PORT, () => {

  console.log(
    `Server running on port ${PORT}`
  );
});