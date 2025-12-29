import prisma from '../db/prisma.js';

export async function searchEvents(name) {
  return prisma.historicalEvent.findMany({
    where: name
      ? { event_name: { contains: name, mode: 'insensitive' } }
      : {},
    select: {
      event_id: true,
      event_name: true
    }
  });
}
