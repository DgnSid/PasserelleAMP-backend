import type { EducationLevel, MentorStatus } from '../common/enums';

export interface Database {
  public: {
    Tables: {
      domains: {
        Row: { id: string; name: string; slug: string };
        Insert: { id?: string; name: string; slug: string };
        Update: { id?: string; name?: string; slug?: string };
        Relationships: [];
      };
      mentors: {
        Row: {
          id: string;
          first_name: string;
          last_name: string;
          whatsapp_number: string;
          university: string;
          education_level: EducationLevel;
          current_workplace: string;
          current_position: string | null;
          linkedin_url: string | null;
          status: MentorStatus;
          created_at: string;
          updated_at: string;
          validated_at: string | null;
        };
        Insert: {
          id?: string;
          first_name: string;
          last_name: string;
          whatsapp_number: string;
          university: string;
          education_level: EducationLevel;
          current_workplace: string;
          current_position?: string | null;
          linkedin_url?: string | null;
          status?: MentorStatus;
          created_at?: string;
          updated_at?: string;
          validated_at?: string | null;
        };
        Update: {
          id?: string;
          first_name?: string;
          last_name?: string;
          whatsapp_number?: string;
          university?: string;
          education_level?: EducationLevel;
          current_workplace?: string;
          current_position?: string | null;
          linkedin_url?: string | null;
          status?: MentorStatus;
          created_at?: string;
          updated_at?: string;
          validated_at?: string | null;
        };
        Relationships: [];
      };
      mentor_domains: {
        Row: { mentor_id: string; domain_id: string };
        Insert: { mentor_id: string; domain_id: string };
        Update: { mentor_id?: string; domain_id?: string };
        Relationships: [
          {
            foreignKeyName: 'mentor_domains_mentor_id_fkey';
            columns: ['mentor_id'];
            isOneToOne: false;
            referencedRelation: 'mentors';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'mentor_domains_domain_id_fkey';
            columns: ['domain_id'];
            isOneToOne: false;
            referencedRelation: 'domains';
            referencedColumns: ['id'];
          },
        ];
      };
      admins: {
        Row: {
          id: string;
          email: string;
          password_hash: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          email: string;
          password_hash: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          password_hash?: string;
          created_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
  };
}
