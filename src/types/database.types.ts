export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          role: ''client'' | ''admin'';
          full_name: string;
          cpf: string | null;
          phone: string | null;
          property_name: string | null;
          city: string | null;
          state: string | null;
          created_at: string;
        };
        Insert: Omit<Database[''public''][''Tables''][''profiles''][''Row''], ''created_at''>;
        Update: Partial<Database[''public''][''Tables''][''profiles''][''Row'']>;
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
        Insert: Omit<Database[''public''][''Tables''][''services''][''Row''], ''id'' | ''created_at''>;
        Update: Partial<Database[''public''][''Tables''][''services''][''Row'']>;
      };
      tickets: {
        Row: {
          id: string;
          client_id: string;
          service_id: string | null;
          assigned_to: string | null;
          title: string;
          description: string | null;
          status: ''pendente'' | ''em_analise'' | ''em_andamento'' | ''aguardando_documentos'' | ''concluido'' | ''cancelado'';
          priority: ''baixa'' | ''normal'' | ''alta'' | ''urgente'';
          price: number | null;
          deadline: string | null;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database[''public''][''Tables''][''tickets''][''Row''], ''id'' | ''created_at'' | ''updated_at''>;
        Update: Partial<Database[''public''][''Tables''][''tickets''][''Row'']>;
      };
      posts: {
        Row: {
          id: string;
          title: string;
          slug: string;
          content: string | null;
          excerpt: string | null;
          category_id: string | null;
          type: ''blog'' | ''educational'';
          video_url: string | null;
          cover_image: string | null;
          published: boolean;
          published_at: string | null;
          author_id: string | null;
          created_at: string;
        };
        Insert: Omit<Database[''public''][''Tables''][''posts''][''Row''], ''id'' | ''created_at''>;
        Update: Partial<Database[''public''][''Tables''][''posts''][''Row'']>;
      };
    };
  };
};
