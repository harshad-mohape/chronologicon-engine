import express from 'express';
import { createJob, getJob } from '../queue/inMemoryQueue.js';
import { ingestEvents } from '../services/ingest.service.js';

const router = express.Router();

router.post('/ingest', (req, res) => {
  const jobId = createJob();
  ingestEvents(jobId, req.body.filePath);
  res.json({ jobId });
});

router.get('/ingestion-status/:id', (req, res) => {
  res.json(getJob(req.params.id));
});

export default router;
