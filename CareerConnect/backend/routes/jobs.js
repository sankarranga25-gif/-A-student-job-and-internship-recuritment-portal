import express from 'express';
import { getJobs, addJob, updateJob, deleteJob, getJobById } from '../middleware/store.js';
import { authRequired, requireRole } from '../middleware/jwt.js';

const router = express.Router();

// Public: list jobs with optional filters
router.get('/', (req, res) => {
  let jobs = getJobs().filter((j) => j.active !== false);
  const { type, location, remote, skills, search, sort, page = 1, limit = 12 } = req.query;

  if (type) jobs = jobs.filter((j) => j.type === type);
  if (location) jobs = jobs.filter((j) => j.location.toLowerCase().includes(location.toLowerCase()));
  if (remote === 'true') jobs = jobs.filter((j) => j.remote === true);
  if (skills) {
    const skillList = skills.split(',');
    jobs = jobs.filter((j) => skillList.some((s) => j.skills?.some((sk) => sk.toLowerCase().includes(s.toLowerCase()))));
  }
  if (search) {
    const q = search.toLowerCase();
    jobs = jobs.filter(
      (j) =>
        j.title.toLowerCase().includes(q) ||
        j.company.toLowerCase().includes(q) ||
        j.description.toLowerCase().includes(q)
    );
  }

  if (sort === 'newest') jobs.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  else if (sort === 'salary-asc') jobs.sort((a, b) => (a.salary ?? 0) - (b.salary ?? 0));
  else if (sort === 'salary-desc') jobs.sort((a, b) => (b.salary ?? 0) - (a.salary ?? 0));

  const total = jobs.length;
  const p = parseInt(page);
  const l = parseInt(limit);
  const paginated = jobs.slice((p - 1) * l, p * l);

  res.json({ jobs: paginated, total, page: p, totalPages: Math.ceil(total / l) });
});

// Public: single job details
router.get('/:id', (req, res) => {
  const job = getJobById(req.params.id);
  if (!job) return res.status(404).json({ error: 'Job not found' });
  // Don't expose internal fields
  res.json(job);
});

// Recruiter only: create job
router.post('/', authRequired, requireRole('recruiter'), (req, res) => {
  const { title, company, location, type, description, requirements, skills, salary, deadline, remote } = req.body;
  if (!title || !company || !description) {
    return res.status(400).json({ error: 'Title, company, and description are required' });
  }
  const job = addJob({
    title,
    company,
    location: location || 'Remote',
    type: type || 'job',
    description,
    requirements,
    skills: skills || [],
    salary: salary || null,
    deadline: deadline ? new Date(deadline).toISOString() : null,
    remote: remote || false,
    postedBy: req.user.id,
  });
  res.status(201).json(job);
});

// Recruiter only: update own job
router.put('/:id', authRequired, requireRole('recruiter'), (req, res) => {
  const job = getJobById(req.params.id);
  if (!job) return res.status(404).json({ error: 'Job not found' });
  if (job.postedBy !== req.user.id) {
    return res.status(403).json({ error: 'Not your job' });
  }
  const updated = updateJob(req.params.id, req.body);
  res.json(updated);
});

// Recruiter only: delete own job
router.delete('/:id', authRequired, requireRole('recruiter'), (req, res) => {
  const job = getJobById(req.params.id);
  if (!job) return res.status(404).json({ error: 'Job not found' });
  if (job.postedBy !== req.user.id) {
    return res.status(403).json({ error: 'Not your job' });
  }
  deleteJob(req.params.id);
  res.json({ message: 'Job deleted' });
});

export default router;
