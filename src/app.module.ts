import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { SupabaseModule } from './supabase/supabase.module';
import { DomainsModule } from './domains/domains.module';
import { MentorsModule } from './mentors/mentors.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    SupabaseModule,
    DomainsModule,
    MentorsModule,
    AuthModule,
  ],
})
export class AppModule {}
