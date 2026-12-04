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
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      duels: {
        Row: {
          created_at: string
          guest_hp: number
          guest_id: string
          guest_kills: number
          guest_last_shot: string | null
          guest_respawn: string | null
          host_hp: number
          host_id: string
          host_kills: number
          host_last_shot: string | null
          host_respawn: string | null
          id: string
          map: string
          status: string
          winner_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          guest_hp?: number
          guest_id: string
          guest_kills?: number
          guest_last_shot?: string | null
          guest_respawn?: string | null
          host_hp?: number
          host_id: string
          host_kills?: number
          host_last_shot?: string | null
          host_respawn?: string | null
          id?: string
          map?: string
          status?: string
          winner_id?: string | null
        }
        Update: {
          created_at?: string
          guest_hp?: number
          guest_id?: string
          guest_kills?: number
          guest_last_shot?: string | null
          guest_respawn?: string | null
          host_hp?: number
          host_id?: string
          host_kills?: number
          host_last_shot?: string | null
          host_respawn?: string | null
          id?: string
          map?: string
          status?: string
          winner_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "duels_guest_id_fkey"
            columns: ["guest_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "duels_host_id_fkey"
            columns: ["host_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      game_chat: {
        Row: {
          created_at: string
          id: number
          nickname: string
          text: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: never
          nickname: string
          text: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: never
          nickname?: string
          text?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "game_chat_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      online_players: {
        Row: {
          nickname: string
          room: string
          state: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          nickname: string
          room?: string
          state?: NonNullable<Json>
          updated_at?: string
          user_id: string
        }
        Update: {
          nickname?: string
          room?: string
          state?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "online_players_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      player_saves: {
        Row: {
          points: number
          snapshot: NonNullable<Json>
          updated_at: string
          user_id: string
          xp: number
        }
        ComputedFields: never
        Insert: {
          points?: number
          snapshot?: NonNullable<Json>
          updated_at?: string
          user_id: string
          xp?: number
        }
        Update: {
          points?: number
          snapshot?: NonNullable<Json>
          updated_at?: string
          user_id?: string
          xp?: number
        }
        Relationships: [
          {
            foreignKeyName: "player_saves_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          appearance: NonNullable<Json>
          created_at: string
          id: string
          nickname: string
          username: string
        }
        ComputedFields: never
        Insert: {
          appearance?: NonNullable<Json>
          created_at?: string
          id: string
          nickname: string
          username: string
        }
        Update: {
          appearance?: NonNullable<Json>
          created_at?: string
          id?: string
          nickname?: string
          username?: string
        }
        Relationships: []
      }
      question_overrides: {
        Row: {
          active: boolean
          answer: number
          created_at: string
          day: number
          discipline: string
          explanation: string
          id: string
          options: NonNullable<Json>
          position: number
          prompt: string
          topic: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          answer: number
          created_at?: string
          day: number
          discipline: string
          explanation: string
          id: string
          options: NonNullable<Json>
          position: number
          prompt: string
          topic: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          answer?: number
          created_at?: string
          day?: number
          discipline?: string
          explanation?: string
          id?: string
          options?: NonNullable<Json>
          position?: number
          prompt?: string
          topic?: string
          updated_at?: string
        }
        Relationships: []
      }
      registration_limits: {
        Row: {
          attempts: number
          key: string
          window_start: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          key: string
          window_start?: string
        }
        Update: {
          attempts?: number
          key?: string
          window_start?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      admin_user_ids: { Args: Record<PropertyKey, never>; Returns: string[] }
      consume_signup_attempt: { Args: { _key: string }; Returns: boolean }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      loyola_duel_cancel: {
        Args: { _id: string }
        Returns: {
          created_at: string
          guest_hp: number
          guest_id: string
          guest_kills: number
          guest_last_shot: string | null
          guest_respawn: string | null
          host_hp: number
          host_id: string
          host_kills: number
          host_last_shot: string | null
          host_respawn: string | null
          id: string
          map: string
          status: string
          winner_id: string | null
        }
        SetofOptions: {
          from: "*"
          to: "duels"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      loyola_duel_hit: {
        Args: { _heavy?: boolean; _id: string; _weapon: string; _zone: string }
        Returns: {
          created_at: string
          guest_hp: number
          guest_id: string
          guest_kills: number
          guest_last_shot: string | null
          guest_respawn: string | null
          host_hp: number
          host_id: string
          host_kills: number
          host_last_shot: string | null
          host_respawn: string | null
          id: string
          map: string
          status: string
          winner_id: string | null
        }
        SetofOptions: {
          from: "*"
          to: "duels"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      loyola_duel_invite: {
        Args: { _guest: string }
        Returns: {
          created_at: string
          guest_hp: number
          guest_id: string
          guest_kills: number
          guest_last_shot: string | null
          guest_respawn: string | null
          host_hp: number
          host_id: string
          host_kills: number
          host_last_shot: string | null
          host_respawn: string | null
          id: string
          map: string
          status: string
          winner_id: string | null
        }
        SetofOptions: {
          from: "*"
          to: "duels"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      loyola_duel_respond: {
        Args: { _accept: boolean; _id: string }
        Returns: {
          created_at: string
          guest_hp: number
          guest_id: string
          guest_kills: number
          guest_last_shot: string | null
          guest_respawn: string | null
          host_hp: number
          host_id: string
          host_kills: number
          host_last_shot: string | null
          host_respawn: string | null
          id: string
          map: string
          status: string
          winner_id: string | null
        }
        SetofOptions: {
          from: "*"
          to: "duels"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      loyola_duel_start: {
        Args: { _id: string; _map: string }
        Returns: {
          created_at: string
          guest_hp: number
          guest_id: string
          guest_kills: number
          guest_last_shot: string | null
          guest_respawn: string | null
          host_hp: number
          host_id: string
          host_kills: number
          host_last_shot: string | null
          host_respawn: string | null
          id: string
          map: string
          status: string
          winner_id: string | null
        }
        SetofOptions: {
          from: "*"
          to: "duels"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      loyola_duel_sync: {
        Args: { _id: string }
        Returns: {
          created_at: string
          guest_hp: number
          guest_id: string
          guest_kills: number
          guest_last_shot: string | null
          guest_respawn: string | null
          host_hp: number
          host_id: string
          host_kills: number
          host_last_shot: string | null
          host_respawn: string | null
          id: string
          map: string
          status: string
          winner_id: string | null
        }
        SetofOptions: {
          from: "*"
          to: "duels"
          isOneToOne: true
          isSetofReturn: false
        }
      }
    }
    Enums: {
      app_role: "admin" | "user"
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
      app_role: ["admin", "user"],
    },
  },
} as const
