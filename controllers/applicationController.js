import Application from "../models/application.js";
import Job from "../models/job.js";
import mongoose from "mongoose";

export const applyForJob = async (req, res) => {
  try {
    const { jobId, coverLetter } = req.body;
    const userId = req.user.id;

    if (!jobId || !coverLetter) {
      return res.status(400).json({ message: "Job ID and cover letter are required" });
    }

    const wordCount = coverLetter.trim().split(/\s+/).length;
    if (wordCount < 150 || wordCount > 500) {
      return res.status(400).json({ message: "Cover letter must be between 150 and 500 words long" });
    }

    const job = await Job.findById(jobId);
    if (!job) return res.status(404).json({ message: "Job not found" });

    const existingApplication = await Application.findOne({ job: jobId, applicant: userId });
    if (existingApplication) return res.status(409).json({ message: "You have already applied for this job" });

    const application = new Application({ job: jobId, applicant: userId, coverLetter });
    await application.save();

    // Call AI ranker to get the match percentage
    const result = await rankCandidate(job.description, coverLetter);

    console.log("AI ranking result:", result);

    // Update application with AI match data
    application.aiMatch = result.matchPercentage;
    application.aiReason = result.reason;
    await application.save();

    res.status(201).json({
      message: "Application submitted successfully",
      application,
      ranking: {
        score: result.matchPercentage,
        reason: result.reason,
      },
    });
  } catch (error) {
    console.error("Apply job error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const evaluateCandidate = async (req, res) => {
  try {
    const { applicationId } = req.params;

    // Validate applicationId
    if (!mongoose.isValidObjectId(applicationId)) {
      return res.status(400).json({ message: "Invalid application ID" });
    }

    // 1. Get the application
    const application = await Application.findById(applicationId);
    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    // 2. Get the job description
    const job = await Job.findById(application.job);
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    // 3. Call AI ranker

    // 4. Save match result in the application
    application.aiMatch = result.matchPercentage; 
    application.aiReason = result.reason;
    await application.save();

    res.json({ applicationId, ...result });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

export const getRankings = async (req, res) => {
  try {
    const { jobId } = req.params;

    if (!mongoose.isValidObjectId(jobId)) {
      return res.status(400).json({ message: "Invalid job ID" });
    }

    const applications = await Application.find({ job: jobId })
      .populate("applicant", "name email")
      .sort({ aiMatch: -1 });

    const rankings = applications.map((app, index) => ({
      id: app._id,
      rank: index + 1,
      name: app.applicant?.name || "Anonymous Candidate",
      email: app.applicant?.email || "",
      score: app.aiMatch,
      matchPercentage: app.aiMatch,
      reason: app.aiReason || "AI evaluation pending",
    }));

    res.json({ rankings });
  } catch (err) {
    console.error("Error fetching rankings:", err);
    res.status(500).json({ message: "Server error" });
  }
};
