import express from 'express';
import { getUserById } from '../middleware/store.js';
import { authRequired, requireRole } from '../middleware/jwt.js';

const router = express.Router();

// Get own profile
router.get('/me', authRequired, (req, res) => {
  const user = getUserById(req.user.id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json(user);
});

// Update student profile
router.put('/student', authRequired, requireRole('student'), async (req, res) => {
  try {
    // TODO: implement StudentProfile model updates
    res.json({ message: 'Profile update endpoint ready' });
  } catch {
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;
