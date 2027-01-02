export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.2"
  }
  public: {
    Tables: {
      event_documents: {
        Row: {
          created_at: string
          event_id: string
          file_name: string
          id: string
          kind: string
          mime_type: string
          size_bytes: number
          storage_path: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_id: string
          file_name: string
          id?: string
          kind: string
          mime_type: string
          size_bytes: number
          storage_path: string
        }
        Update: {
          created_at?: string
          event_id?: string
          file_name?: string
          id?: string
          kind?: string
          mime_type?: string
          size_bytes?: number
          storage_path?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_documents_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      events: {
        Row: {
          address: string | null
          category: string | null
          category_key: string | null
          concelho: string | null
          created_at: string
          description_en: string | null
          description_pt: string | null
          distrito: string | null
          ends_at: string | null
          external_id: string | null
          group_key: string | null
          hidden_at: string | null
          id: string
          image_path: string | null
          image_url: string | null
          last_seen_at: string | null
          latitude: number | null
          longitude: number | null
          organizer_id: string | null
          pitch: string | null
          place_norm: string | null
          price_min: number | null
          relevance_score: number | null
          sold_out: boolean
          source: string
          source_url: string | null
          source_venue_id: string | null
          starts_at: string
          status: Database["public"]["Enums"]["event_status"]
          tags: string[]
          time_known: boolean
          title_en: string | null
          title_norm: string | null
          title_pt: string
          updated_at: string
          venue_name: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          category?: string | null
          category_key?: never
          concelho?: string | null
          created_at?: string
          description_en?: string | null
          description_pt?: string | null
          distrito?: string | null
          ends_at?: string | null
          external_id?: string | null
          group_key?: never
          hidden_at?: string | null
          id?: string
          image_path?: string | null
          image_url?: string | null
          last_seen_at?: string | null
          latitude?: number | null
          longitude?: number | null
          organizer_id?: string | null
          pitch?: string | null
          place_norm?: never
          price_min?: number | null
          relevance_score?: number | null
          sold_out?: boolean
          source?: string
          source_url?: string | null
          source_venue_id?: string | null
          starts_at: string
          status?: Database["public"]["Enums"]["event_status"]
          tags?: string[]
          time_known?: boolean
          title_en?: string | null
          title_norm?: never
          title_pt: string
          updated_at?: string
          venue_name?: string | null
        }
        Update: {
          address?: string | null
          category?: string | null
          category_key?: never
          concelho?: string | null
          created_at?: string
          description_en?: string | null
          description_pt?: string | null
          distrito?: string | null
          ends_at?: string | null
          external_id?: string | null
          group_key?: never
          hidden_at?: string | null
          id?: string
          image_path?: string | null
          image_url?: string | null
          last_seen_at?: string | null
          latitude?: number | null
          longitude?: number | null
          organizer_id?: string | null
          pitch?: string | null
          place_norm?: never
          price_min?: number | null
          relevance_score?: number | null
          sold_out?: boolean
          source?: string
          source_url?: string | null
          source_venue_id?: string | null
          starts_at?: string
          status?: Database["public"]["Enums"]["event_status"]
          tags?: string[]
          time_known?: boolean
          title_en?: string | null
          title_norm?: never
          title_pt?: string
          updated_at?: string
          venue_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "events_organizer_id_fkey"
            columns: ["organizer_id"]
            isOneToOne: false
            referencedRelation: "organizers"
            referencedColumns: ["id"]
          },
        ]
      }
      organizers: {
        Row: {
          created_at: string
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id: string
          name: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          display_name: string | null
          id: string
          preferences: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_name?: string | null
          id: string
          preferences?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          created_at?: string
          display_name?: string | null
          id?: string
          preferences?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      f_norm: { Args: { t: string }; Returns: string }
      search_events: {
        Args: {
          p_exclude?: string[]
          p_from?: string
          p_group?: boolean
          p_group_key?: string
          p_include?: string[]
          p_limit?: number
          p_offset?: number
          p_organizer?: string
          p_place?: string
          p_text?: string
          p_title?: string
          p_to?: string
        }
        Returns: {
          address: string
          category: string
          concelho: string
          distrito: string
          ends_at: string
          group_key: string
          id: string
          image_path: string
          image_url: string
          latitude: number
          longitude: number
          organizer_name: string
          price_min: number
          sessions: number
          sold_out: boolean
          source: string
          source_url: string
          starts_at: string
          time_known: boolean
          title_en: string
          title_pt: string
          venue_name: string
          venues: number
        }[]
      }
    }
    Enums: {
      event_status: "draft" | "submitted" | "published" | "rejected"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      event_status: ["draft", "submitted", "published", "rejected"],
    },
  },
} as const
