import express from 'express';
import {
  getApplications,
  addApplication,
  updateApplicationStatus,
  getJobById,
  getUserById,
  getApplicationByUserJob,
} from '../middleware/store.js';
import { authRequired, requireRole } from '../middleware/jwt.js';
import upload from '../middleware/upload.js';

const router = express.Router();

// Student: apply to a job
router.post('/', authRequired, requireRole('student'), upload.single('resume'), (req, res) => {
  try {
    const { jobId, coverLetter } = req.body;
    if (!jobId) return res.status(400).json({ error: 'jobId is required' });

    const job = getJobById(jobId);
    if (!job) return res.status(404).json({ error: 'Job not found' });

    // Check deadline
    if (job.deadline && new Date(job.deadline) < new Date()) {
      return res.status(400).json({ error: 'Application deadline has passed' });
    }

    // Check duplicate application
    const existing = getApplicationByUserJob(req.user.id, jobId);
    if (existing) return res.status(409).json({ error: 'Already applied to this job' });

    const resumePath = req.file ? `/uploads/resumes/${req.file.filename}` : null;

    const app = addApplication({
      userId: req.user.id,
      jobId,
      resumePath,
      coverLetter: coverLetter || '',
      status: 'applied',
    });

    res.status(201).json(app);
  } catch (err) {
    if (err.message?.includes('Only PDF')) {
      return res.status(400).json({ error: err.message });
    }
    res.status(500).json({ error: 'Server error' });
  }
});

// Student: my applications
router.get('/my', authRequired, requireRole('student'), (req, res) => {
  const apps = getApplications().filter((a) => a.userId === req.user.id);
  const enriched = apps.map((a) => {
    const job = getJobById(a.jobId);
    return { ...a, job };
  });
  res.json(enriched);
});

// Recruiter: applications for a specific job
router.get('/job/:jobId', authRequired, requireRole('recruiter'), (req, res) => {
  const apps = getApplications().filter((a) => a.jobId === req.params.jobId);
  const enriched = apps.map((a) => {
    const user = getUserById(a.userId);
    return { ...a, user };
  });
  res.json(enriched);
});

// Recruiter: update application status
router.patch('/:id/status', authRequired, requireRole('recruiter'), (req, res) => {
  const { status } = req.body;
  const validStatuses = ['applied', 'under_review', 'shortlisted', 'interview_scheduled', 'selected', 'rejected'];
  if (!status || !validStatuses.includes(status)) {
    return res.status(400).json({ error: `Status must be one of: ${validStatuses.join(', ')}` });
  }
  const updated = updateApplicationStatus(req.params.id, status);
  if (!updated) return res.status(404).json({ error: 'Application not found' });
  res.json(updated);
});

export default router;
