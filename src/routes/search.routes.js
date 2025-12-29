import express from 'express';
import { searchEvents } from '../services/search.service.js';

const router = express.Router();

router.get('/search', async (req, res) => {
  res.json(await searchEvents(req.query.name));
});

export default router;
