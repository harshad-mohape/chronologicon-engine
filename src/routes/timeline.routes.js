import express from 'express';
import { getTimeline } from '../services/timeline.service.js';

const router = express.Router();

router.get('/:id', async (req, res) => {
  res.json(await getTimeline(req.params.id));
});

export default router;
