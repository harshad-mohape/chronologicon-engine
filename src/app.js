import express from 'express';
import ingestRoutes from './routes/ingest.routes.js';
import timelineRoutes from './routes/timeline.routes.js';
import searchRoutes from './routes/search.routes.js';
import insightsRoutes from './routes/insights.routes.js';

const app = express();
app.use(express.json());

app.use('/api/events', ingestRoutes);
app.use('/api/timeline', timelineRoutes);
app.use('/api/events', searchRoutes);
app.use('/api/insights', insightsRoutes);

export default app;
