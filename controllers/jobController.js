import Job from "../models/job.js"

const createJob = async (req, res) => {
  const { title, company, requirements, location, description } = req.body;

  if (!title || !company || !requirements || !location || !description) {
    return res.status(400).json({ message: "All job fields are required" });
  }

  const job = await Job.create({
    user: req.user._id,
    title,
    company,
    requirements,
    location,
    description : description || "",
  });

  await job.populate("user", "name handle");

  res.status(201).json(job);
};

const getMyJobs = async (req, res) => {
  const jobs = await Job.find({ user: req.user._id })
    .populate("user", "name handle")
    .sort({ createdAt: -1 });

  res.json(jobs);
};

// Get all job posts from all users
const getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.find()
      .populate("user", "name handle") 
      .sort({ createdAt: -1 });       

    res.json(jobs);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error fetching jobs" });
  }
};

export { createJob, getMyJobs, getAllJobs };

