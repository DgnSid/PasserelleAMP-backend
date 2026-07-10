import { Transform } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsIn,
  IsOptional,
  IsString,
  IsUrl,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';
import { EDUCATION_LEVELS, type EducationLevel } from '../../common/enums';

export class CreateMentorDto {
  @IsString()
  @MinLength(2)
  @MaxLength(60)
  firstName: string;

  @IsString()
  @MinLength(2)
  @MaxLength(60)
  lastName: string;

  @Transform(({ value }: { value: unknown }): unknown =>
    typeof value === 'string' ? value.replace(/[\s-]/g, '') : value,
  )
  @Matches(/^\+?[0-9]{8,15}$/, {
    message:
      'Le numéro WhatsApp doit être un numéro valide (ex: +237699112233)',
  })
  whatsappNumber: string;

  @IsString()
  @MinLength(2)
  @MaxLength(150)
  university: string;

  @IsIn(EDUCATION_LEVELS)
  educationLevel: EducationLevel;

  @IsString()
  @MinLength(2)
  @MaxLength(150)
  currentWorkplace: string;

  @IsOptional()
  @IsString()
  @MaxLength(150)
  currentPosition?: string;

  @IsOptional()
  @IsUrl({}, { message: 'Le lien LinkedIn doit être une URL valide' })
  linkedinUrl?: string;

  @IsArray()
  @ArrayMinSize(1, { message: 'Sélectionnez au moins un domaine' })
  @IsString({ each: true })
  domainIds: string[];
}
