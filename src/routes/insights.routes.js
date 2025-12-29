import express from 'express';
import prisma from '../db/prisma.js';
import { findLargestGap } from '../services/insights.service.js';

const router = express.Router();

router.get('/temporal-gaps', async (req, res) => {
  const events = await prisma.historicalEvent.findMany();
  res.json(findLargestGap(events));
});

export default router;
