export function findLargestGap(events) {
  if (events.length < 2) return null;

  events.sort((a, b) => a.start_date - b.start_date);

  let largest = null;
  let maxGap = 0;

  for (let i = 1; i < events.length; i++) {
    const gap =
      (events[i].start_date - events[i - 1].end_date) / 60000;

    if (gap > maxGap) {
      maxGap = gap;
      largest = {
        startOfGap: events[i - 1].end_date,
        endOfGap: events[i].start_date,
        durationMinutes: gap
      };
    }
  }

  return largest;
}
