import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service';
import { CreateMentorDto } from './dto/create-mentor.dto';
import { FindMentorsDto } from './dto/find-mentors.dto';
import { FindAdminMentorsDto } from './dto/find-admin-mentors.dto';
import type { EducationLevel, MentorStatus } from '../common/enums';

const MENTOR_SELECT = `
  id, first_name, last_name, whatsapp_number, university, education_level,
  current_workplace, current_position, linkedin_url, status,
  created_at, updated_at, validated_at,
  domains:mentor_domains ( domain:domains ( id, name, slug ) )
`;

interface MentorRow {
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
  domains: { domain: { id: string; name: string; slug: string } }[];
}

function toMentorDto(row: MentorRow) {
  return {
    id: row.id,
    firstName: row.first_name,
    lastName: row.last_name,
    whatsappNumber: row.whatsapp_number,
    university: row.university,
    educationLevel: row.education_level,
    currentWorkplace: row.current_workplace,
    currentPosition: row.current_position,
    linkedinUrl: row.linkedin_url,
    status: row.status,
    domains: row.domains,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    validatedAt: row.validated_at,
  };
}

@Injectable()
export class MentorsService {
  constructor(private readonly supabase: SupabaseService) {}

  private get db() {
    return this.supabase.client;
  }

  async create(dto: CreateMentorDto) {
    const { domainIds, ...rest } = dto;

    const { data: mentor, error } = await this.db
      .from('mentors')
      .insert({
        first_name: rest.firstName,
        last_name: rest.lastName,
        whatsapp_number: rest.whatsappNumber,
        university: rest.university,
        education_level: rest.educationLevel,
        current_workplace: rest.currentWorkplace,
        current_position: rest.currentPosition ?? null,
        linkedin_url: rest.linkedinUrl ?? null,
      })
      .select('id')
      .single<{ id: string }>();

    if (error || !mentor) {
      throw new InternalServerErrorException(
        error?.message ?? 'Création du profil impossible',
      );
    }

    const { error: linkError } = await this.db.from('mentor_domains').insert(
      domainIds.map((domainId) => ({
        mentor_id: mentor.id,
        domain_id: domainId,
      })),
    );

    if (linkError) {
      throw new InternalServerErrorException(linkError.message);
    }

    return this.findOneOrThrow(mentor.id);
  }

  async findPublic({ domain, search }: FindMentorsDto) {
    let mentorIds: string[] | null = null;

    if (domain) {
      const { data: links, error: linksError } = await this.db
        .from('mentor_domains')
        .select('mentor_id, domains!inner(slug)')
        .eq('domains.slug', domain)
        .returns<{ mentor_id: string }[]>();

      if (linksError)
        throw new InternalServerErrorException(linksError.message);

      mentorIds = (links ?? []).map((l) => l.mentor_id);
      if (mentorIds.length === 0) return [];
    }

    let query = this.db
      .from('mentors')
      .select(MENTOR_SELECT)
      .eq('status', 'VALIDATED')
      .order('validated_at', { ascending: false });

    if (mentorIds) query = query.in('id', mentorIds);

    if (search) {
      const term = `%${search}%`;
      query = query.or(
        `first_name.ilike.${term},last_name.ilike.${term},current_workplace.ilike.${term},university.ilike.${term}`,
      );
    }

    const { data, error } = await query;
    if (error) throw new InternalServerErrorException(error.message);
    return ((data ?? []) as unknown as MentorRow[]).map(toMentorDto);
  }

  async findAllForAdmin({ status }: FindAdminMentorsDto) {
    let query = this.db
      .from('mentors')
      .select(MENTOR_SELECT)
      .order('created_at', { ascending: false });

    if (status) query = query.eq('status', status);

    const { data, error } = await query;
    if (error) throw new InternalServerErrorException(error.message);
    return ((data ?? []) as unknown as MentorRow[]).map(toMentorDto);
  }

  async findOneOrThrow(id: string) {
    const { data, error } = await this.db
      .from('mentors')
      .select(MENTOR_SELECT)
      .eq('id', id)
      .maybeSingle();

    if (error) throw new InternalServerErrorException(error.message);
    if (!data) throw new NotFoundException('Profil introuvable');
    return toMentorDto(data);
  }

  async validate(id: string) {
    const { data, error } = await this.db
      .from('mentors')
      .update({
        status: 'VALIDATED',
        validated_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select(MENTOR_SELECT)
      .maybeSingle();

    if (error) throw new InternalServerErrorException(error.message);
    if (!data) throw new NotFoundException('Profil introuvable');
    return toMentorDto(data);
  }

  async reject(id: string) {
    const { data, error } = await this.db
      .from('mentors')
      .update({
        status: 'REJECTED',
        validated_at: null,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select(MENTOR_SELECT)
      .maybeSingle();

    if (error) throw new InternalServerErrorException(error.message);
    if (!data) throw new NotFoundException('Profil introuvable');
    return toMentorDto(data);
  }

  async remove(id: string) {
    const { data, error } = await this.db
      .from('mentors')
      .delete()
      .eq('id', id)
      .select('id')
      .maybeSingle();

    if (error) throw new InternalServerErrorException(error.message);
    if (!data) throw new NotFoundException('Profil introuvable');
    return { success: true };
  }
}
