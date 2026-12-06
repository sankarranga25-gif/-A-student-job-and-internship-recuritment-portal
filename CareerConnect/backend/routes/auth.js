import express from 'express';
import { createUser, authenticateUser, getUserById } from '../middleware/store.js';
import { generateToken } from '../middleware/jwt.js';

const router = express.Router();

router.post('/register', async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password || !role) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    if (!['student', 'recruiter'].includes(role)) {
      return res.status(400).json({ error: 'Role must be student or recruiter' });
    }
    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters' });
    }
    const user = await createUser({ name, email, password, role });
    const token = generateToken(user);
    res.status(201).json({ user, token });
  } catch (err) {
    if (err.message === 'Email already exists') {
      return res.status(409).json({ error: err.message });
    }
    res.status(500).json({ error: 'Server error' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }
    const user = await authenticateUser(email, password);
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    const token = generateToken(user);
    res.json({ user, token });
  } catch {
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/me', async (req, res) => {
  const user = getUserById(req.user.id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json({ user });
});

export default router;
