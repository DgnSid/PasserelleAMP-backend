import { IsOptional, IsString } from 'class-validator';

export class FindMentorsDto {
  @IsOptional()
  @IsString()
  domain?: string;

  @IsOptional()
  @IsString()
  search?: string;
}
