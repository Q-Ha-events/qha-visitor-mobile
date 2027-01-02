import { mockEvents } from './mock';
import { supabaseEvents } from './supabase';

export const eventsService =
  process.env.EXPO_PUBLIC_API_MODE === 'supabase' ? supabaseEvents : mockEvents;

export type * from './types';