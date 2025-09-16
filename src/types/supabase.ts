export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      analytics: {
        Row: {
          engagement_rate: number | null
          growth_rate: number | null
          period: string
          top_communities: string[] | null
          total_comments: number | null
          total_posts: number | null
          total_upvotes: number | null
        }
        Insert: {
          engagement_rate?: number | null
          growth_rate?: number | null
          period: string
          top_communities?: string[] | null
          total_comments?: number | null
          total_posts?: number | null
          total_upvotes?: number | null
        }
        Update: {
          engagement_rate?: number | null
          growth_rate?: number | null
          period?: string
          top_communities?: string[] | null
          total_comments?: number | null
          total_posts?: number | null
          total_upvotes?: number | null
        }
        Relationships: []
      }
      communities: {
        Row: {
          activity_score: number | null
          created_at: string
          description: string
          difficulty: string | null
          id: string
          isActive: boolean | null
          lastActivity: string | null
          members: number | null
          name: string
          subreddit: string
          tags: string[] | null
          updated_at: string
        }
        Insert: {
          activity_score?: number | null
          created_at?: string
          description: string
          difficulty?: string | null
          id?: string
          isActive?: boolean | null
          lastActivity?: string | null
          members?: number | null
          name: string
          subreddit: string
          tags?: string[] | null
          updated_at?: string
        }
        Update: {
          activity_score?: number | null
          created_at?: string
          description?: string
          difficulty?: string | null
          id?: string
          isActive?: boolean | null
          lastActivity?: string | null
          members?: number | null
          name?: string
          subreddit?: string
          tags?: string[] | null
          updated_at?: string
        }
        Relationships: []
      }
      leads: {
        Row: {
          created_at: string
          email: string
          id: string
          name: string
          notes: string | null
          source: string
          status: string | null
          updated_at: string
          value: number | null
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          name: string
          notes?: string | null
          source: string
          status?: string | null
          updated_at?: string
          value?: number | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          name?: string
          notes?: string | null
          source?: string
          status?: string | null
          updated_at?: string
          value?: number | null
        }
        Relationships: []
      }
      posts: {
        Row: {
          author_id: string
          comments: number | null
          community_id: string
          content: string
          created_at: string
          downvotes: number | null
          engagement_rate: number | null
          id: string
          published_at: string | null
          scheduled_for: string | null
          status: string | null
          template_id: string | null
          title: string
          updated_at: string
          upvotes: number | null
        }
        Insert: {
          author_id: string
          comments?: number | null
          community_id: string
          content: string
          created_at?: string
          downvotes?: number | null
          engagement_rate?: number | null
          id?: string
          published_at?: string | null
          scheduled_for?: string | null
          status?: string | null
          template_id?: string | null
          title: string
          updated_at?: string
          upvotes?: number | null
        }
        Update: {
          author_id?: string
          comments?: number | null
          community_id?: string
          content?: string
          created_at?: string
          downvotes?: number | null
          engagement_rate?: number | null
          id?: string
          published_at?: string | null
          scheduled_for?: string | null
          status?: string | null
          template_id?: string | null
          title?: string
          updated_at?: string
          upvotes?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "posts_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "posts_community_id_fkey"
            columns: ["community_id"]
            isOneToOne: false
            referencedRelation: "communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "posts_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "templates"
            referencedColumns: ["id"]
          }
        ]
      }
      templates: {
        Row: {
          author_id: string
          category: string
          content: string
          created_at: string
          downvotes: number | null
          id: string
          tags: string[] | null
          title: string
          updated_at: string
          upvotes: number | null
        }
        Insert: {
          author_id: string
          category: string
          content: string
          created_at?: string
          downvotes?: number | null
          id?: string
          tags?: string[] | null
          title: string
          updated_at?: string
          upvotes?: number | null
        }
        Update: {
          author_id?: string
          category?: string
          content?: string
          created_at?: string
          downvotes?: number | null
          id?: string
          tags?: string[] | null
          title?: string
          updated_at?: string
          upvotes?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "templates_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          }
        ]
      }
      users: {
        Row: {
          avatar_url: string | null
          created_at: string
          email: string
          id: string
          name: string
          password_hash: string
          subscription_tier: string | null
          updated_at: string
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          email: string
          id?: string
          name: string
          password_hash: string
          subscription_tier?: string | null
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          email?: string
          id?: string
          name?: string
          password_hash?: string
          subscription_tier?: string | null
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type PublicSchema = Database[Extract<keyof Database, "public">]

export type Tables<
  PublicTableNameOrOptions extends
    | keyof (PublicSchema["Tables"] & PublicSchema["Views"])
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
        Database[PublicTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
      Database[PublicTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : PublicTableNameOrOptions extends keyof (PublicSchema["Tables"] &
        PublicSchema["Views"])
    ? (PublicSchema["Tables"] &
        PublicSchema["Views"])[PublicTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  PublicTableNameOrOptions extends
    | keyof PublicSchema["Tables"]
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? Database[PublicTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : PublicTableNameOrOptions extends keyof PublicSchema["Tables"]
    ? PublicSchema["Tables"][PublicTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  PublicTableNameOrOptions extends
    | keyof PublicSchema["Tables"]
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? Database[PublicTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : PublicTableNameOrOptions extends keyof PublicSchema["Tables"]
    ? PublicSchema["Tables"][PublicTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  PublicEnumNameOrOptions extends
    | keyof PublicSchema["Enums"]
    | { schema: keyof Database },
  EnumName extends PublicEnumNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = PublicEnumNameOrOptions extends { schema: keyof Database }
  ? Database[PublicEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : PublicEnumNameOrOptions extends keyof PublicSchema["Enums"]
    ? PublicSchema["Enums"][PublicEnumNameOrOptions]
    : never