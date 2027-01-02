import { getSupabase } from '../supabase/client';
import type { Database } from '../supabase/database.types';
import type { EventsService, EventSummary } from './types';

type Row = Database['public']['Functions']['search_events']['Returns'][number];

const PAGE_SIZE = 20;

// Os tipos gerados não marcam os nulos, mas os dados têm-nos
function toEvent(row: Row, language: 'pt' | 'en'): EventSummary {
  return {
    id: row.id,
    title: (language === 'en' && row.title_en) || row.title_pt,
    category: row.category ?? null,
    startsAt: row.starts_at,
    endsAt: row.ends_at ?? null,
    timeKnown: row.time_known,
    venueName: row.venue_name ?? null,
    concelho: row.concelho ?? null,
    location:
      row.latitude != null && row.longitude != null
        ? { latitude: row.latitude, longitude: row.longitude }
        : null,
    imageUrl: row.image_url ?? null,
    priceMin: row.price_min ?? null,
    soldOut: row.sold_out ?? false,
    sessions: row.sessions ?? 1,
  };
}

export const supabaseEvents: EventsService = {
  async search({ text, categories, from, to, page = 0, language = 'pt' } = {}) {
    const { data, error } = await getSupabase().rpc('search_events', {
      p_text: text,
      p_include: categories,
      p_from: from,
      p_to: to,
      p_limit: PAGE_SIZE,
      p_offset: page * PAGE_SIZE,
    });
    if (error) throw new Error(`Erro ao pesquisar eventos: ${error.message}`);
    return (data ?? []).map((row) => toEvent(row, language));
  },
};