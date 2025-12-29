import prisma from '../db/prisma.js';
import { readLines } from '../utils/fileReader.js';
import { updateJob, finishJob } from '../queue/inMemoryQueue.js';

export async function ingestEvents(jobId, filePath) {
  const lines = readLines(filePath);

  for (const line of lines) {
    if (!line.trim()) continue;

    try {
      const [
        event_id,
        event_name,
        start,
        end,
        parent,
        description
      ] = line.split('|');

      const startDate = new Date(start);
      const endDate = new Date(end);

      const duration =
        Math.floor((endDate - startDate) / 60000);

      await prisma.historicalEvent.create({
        data: {
          event_id,
          event_name,
          description,
          start_date: startDate,
          end_date: endDate,
          duration_minutes: duration,
          parent_event_id: parent === 'NULL' ? null : parent
        }
      });

      updateJob(jobId, {
        processedLines: jobs?.processedLines + 1
      });
    } catch (err) {
      updateJob(jobId, {
        errors: [...jobs[jobId].errors, err.message]
      });
    }
  }

  finishJob(jobId);
}
