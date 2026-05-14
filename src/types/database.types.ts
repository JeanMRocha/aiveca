export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          role: 'client' | 'admin';
          full_name: string;
          cpf: string | null;
          phone: string | null;
          property_name: string | null;
          city: string | null;
          state: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          role?: 'client' | 'admin';
          full_name: string;
          cpf?: string | null;
          phone?: string | null;
          property_name?: string | null;
          city?: string | null;
          state?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          role?: 'client' | 'admin';
          full_name?: string;
          cpf?: string | null;
          phone?: string | null;
          property_name?: string | null;
          city?: string | null;
          state?: string | null;
          created_at?: string;
        };
      };
      services: {
        Row: {
          id: string;
          name: string;
          description: string | null;
          category: string;
          price: number;
          deadline_days: number;
          active: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          description?: string | null;
          category: string;
          price: number;
          deadline_days: number;
          active?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          description?: string | null;
          category?: string;
          price?: number;
          deadline_days?: number;
          active?: boolean;
          created_at?: string;
        };
      };
      tickets: {
        Row: {
          id: string;
          client_id: string;
          service_id: string | null;
          assigned_to: string | null;
          title: string;
          description: string | null;
          status: 'pendente' | 'em_analise' | 'em_andamento' | 'aguardando_documentos' | 'concluido' | 'cancelado';
          priority: 'baixa' | 'normal' | 'alta' | 'urgente';
          price: number | null;
          deadline: string | null;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          client_id: string;
          service_id?: string | null;
          assigned_to?: string | null;
          title: string;
          description?: string | null;
          status?: 'pendente' | 'em_analise' | 'em_andamento' | 'aguardando_documentos' | 'concluido' | 'cancelado';
          priority?: 'baixa' | 'normal' | 'alta' | 'urgente';
          price?: number | null;
          deadline?: string | null;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          client_id?: string;
          service_id?: string | null;
          assigned_to?: string | null;
          title?: string;
          description?: string | null;
          status?: 'pendente' | 'em_analise' | 'em_andamento' | 'aguardando_documentos' | 'concluido' | 'cancelado';
          priority?: 'baixa' | 'normal' | 'alta' | 'urgente';
          price?: number | null;
          deadline?: string | null;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      posts: {
        Row: {
          id: string;
          title: string;
          slug: string;
          content: string | null;
          excerpt: string | null;
          category_id: string | null;
          type: 'blog' | 'educational';
          video_url: string | null;
          cover_image: string | null;
          published: boolean;
          published_at: string | null;
          author_id: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          slug: string;
          content?: string | null;
          excerpt?: string | null;
          category_id?: string | null;
          type?: 'blog' | 'educational';
          video_url?: string | null;
          cover_image?: string | null;
          published?: boolean;
          published_at?: string | null;
          author_id?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          slug?: string;
          content?: string | null;
          excerpt?: string | null;
          category_id?: string | null;
          type?: 'blog' | 'educational';
          video_url?: string | null;
          cover_image?: string | null;
          published?: boolean;
          published_at?: string | null;
          author_id?: string | null;
          created_at?: string;
        };
      };
    };
  };
};
