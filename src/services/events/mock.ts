import type { EventsService, EventSummary } from './types';

const base = {
  endsAt: null, timeKnown: true, location: null, imageUrl: null,
  priceMin: null, soldOut: false, sessions: 1, concelho: 'Aveiro',
};

const events: EventSummary[] = [
  { ...base, id: '1', title: 'Concerto de exemplo', category: 'Música', venueName: 'Sala de exemplo', startsAt: '2027-01-09T21:00:00Z' },
  { ...base, id: '2', title: 'Feira de exemplo', category: 'Feiras', venueName: null, startsAt: '2027-01-10T10:00:00Z', timeKnown: false },
];

export const mockEvents: EventsService = {
  async search({ text = '' } = {}) {
    return events.filter((e) => e.title.toLowerCase().includes(text.toLowerCase()));
  },
};