import { IsIn, IsOptional } from 'class-validator';
import { MENTOR_STATUSES, type MentorStatus } from '../../common/enums';

export class FindAdminMentorsDto {
  @IsOptional()
  @IsIn(MENTOR_STATUSES)
  status?: MentorStatus;
}
