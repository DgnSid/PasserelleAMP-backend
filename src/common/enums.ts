export const EDUCATION_LEVELS = [
  'BAC_2',
  'BAC_3_LICENCE',
  'BAC_5_MASTER',
  'DOCTORAT',
  'AUTRE',
] as const;
export type EducationLevel = (typeof EDUCATION_LEVELS)[number];

export const MENTOR_STATUSES = ['PENDING', 'VALIDATED', 'REJECTED'] as const;
export type MentorStatus = (typeof MENTOR_STATUSES)[number];
