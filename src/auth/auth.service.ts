import {
  Injectable,
  InternalServerErrorException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { SupabaseService } from '../supabase/supabase.service';
import { LoginDto } from './dto/login.dto';
import { verifyPassword } from './password';

interface AdminRow {
  id: string;
  email: string;
  password_hash: string;
}

@Injectable()
export class AuthService {
  constructor(
    private readonly supabase: SupabaseService,
    private readonly jwtService: JwtService,
  ) {}

  async login({ email, password }: LoginDto) {
    const { data: admin, error } = await this.supabase.client
      .from('admins')
      .select('id, email, password_hash')
      .eq('email', email)
      .maybeSingle<AdminRow>();

    if (error) throw new InternalServerErrorException(error.message);
    if (!admin || !verifyPassword(password, admin.password_hash)) {
      throw new UnauthorizedException('Identifiants invalides');
    }

    const accessToken = await this.jwtService.signAsync({
      sub: admin.id,
      email: admin.email,
    });

    return {
      accessToken,
      admin: { id: admin.id, email: admin.email },
    };
  }
}
