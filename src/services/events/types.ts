// Provisório: substituir pelos tipos de @q-ha-events/qha-contracts
export type EventSummary = {
  id: string;
  title: string;
  category: string | null;
  startsAt: string;
  endsAt: string | null;
  timeKnown: boolean;
  venueName: string | null;
  concelho: string | null;
  location: { latitude: number; longitude: number } | null;
  imageUrl: string | null;
  priceMin: number | null;
  soldOut: boolean;
  sessions: number;
};

export type EventSearch = {
  text?: string;
  categories?: string[];
  from?: string;
  to?: string;
  page?: number;
  language?: 'pt' | 'en';
};

export interface EventsService {
  search(params?: EventSearch): Promise<EventSummary[]>;
}