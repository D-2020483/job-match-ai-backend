import express from 'express';
import { applyForJob, evaluateCandidate, getRankings } from '../controllers/applicationController.js';
import protect from '../middleware/authMiddleware.js';

const router = express.Router();

router.post("/", protect, applyForJob);
router.post("/evaluate/:applicationId", evaluateCandidate);
router.get("/rank/:jobId", protect, getRankings);

export default router;
