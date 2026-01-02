import express from "express";
import { createJob, getMyJobs, getAllJobs } from "../controllers/jobController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createJob); 
router.get("/me", protect, getMyJobs);
router.get("/all", getAllJobs);

export default router;
