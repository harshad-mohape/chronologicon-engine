import prisma from '../db/prisma.js';

export async function getTimeline(rootId) {
  const events = await prisma.historicalEvent.findMany();

  const map = {};
  events.forEach(e => {
    map[e.event_id] = { ...e, children: [] };
  });

  events.forEach(e => {
    if (e.parent_event_id && map[e.parent_event_id]) {
      map[e.parent_event_id].children.push(map[e.event_id]);
    }
  });

  return map[rootId];
}
