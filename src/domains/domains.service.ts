import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service';

@Injectable()
export class DomainsService {
  constructor(private readonly supabase: SupabaseService) {}

  async findAll() {
    const { data, error } = await this.supabase.client
      .from('domains')
      .select('id, name, slug')
      .order('name');

    if (error) throw new InternalServerErrorException(error.message);
    return data;
  }
}
