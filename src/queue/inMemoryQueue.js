const jobs = {};

export function createJob() {
  const id = 'job-' + Date.now();
  jobs[id] = {
    status: 'PROCESSING',
    processedLines: 0,
    errors: []
  };
  return id;
}

export function getJob(id) {
  return jobs[id];
}

export function updateJob(id, data) {
  Object.assign(jobs[id], data);
}

export function finishJob(id) {
  jobs[id].status = 'COMPLETED';
}
