import { z } from 'zod';

export const BOARD_OPTIONS = [
  'State Board / GSEB',
  'ICSE',
  'CBSE',
  'IB',
] as const;

export const STANDARD_OPTIONS = [
  'Standard 1',
  'Standard 2',
  'Standard 3',
  'Standard 4',
  'Standard 5',
  'Standard 6',
  'Standard 7',
  'Standard 8',
  'Standard 9',
  'Standard 10',
] as const;

export const SERVICE_INTEREST_OPTIONS = [
  'Regular Tuition Classes',
  'Home Tutoring',
  'Both',
  'Not Sure Yet',
] as const;

export const INQUIRY_STATUS_OPTIONS = [
  'new',
  'contacted',
  'demo_scheduled',
  'enrolled',
  'closed',
] as const;

export const ACHIEVEMENT_CATEGORIES = [
  'Board Examination Result',
  'Student Achievement',
  'Certificate',
  'Student Success Story',
  'Academic Photograph',
] as const;

export function normalizeIndianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

export const inquirySchema = z.object({
  studentName: z
    .string()
    .trim()
    .min(2, 'Please enter the student name (at least 2 characters).')
    .max(100, 'Student name must be under 100 characters.'),
  schoolName: z
    .string()
    .trim()
    .min(2, 'Please enter the current school name.')
    .max(140, 'School name must be under 140 characters.'),
  board: z.enum(BOARD_OPTIONS, {
    message: 'Please select an educational board.',
  }),
  standard: z.enum(STANDARD_OPTIONS, {
    message: 'Please select the student standard (1–10).',
  }),
  contactNumber: z
    .string()
    .trim()
    .transform((val) => normalizeIndianPhone(val))
    .refine((val) => /^[6-9]\d{9}$/.test(val), {
      message: 'Please enter a valid 10-digit Indian mobile number.',
    }),
  serviceInterest: z.enum(SERVICE_INTEREST_OPTIONS, {
    message: 'Please select your preferred learning option.',
  }),
  message: z
    .string()
    .trim()
    .max(1000, 'Message must be under 1000 characters.')
    .optional()
    .or(z.literal('')),
  // Honeypot field for bot protection — must remain blank
  website: z.string().max(0).optional().or(z.literal('')),
  // Client render timestamp for basic bot speed check
  formStartedAt: z.number().optional(),
});

export type InquiryFormValues = z.input<typeof inquirySchema>;
export type ValidatedInquiry = z.output<typeof inquirySchema>;

export const achievementSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, 'Title must be at least 3 characters.')
    .max(120, 'Title must be under 120 characters.'),
  category: z.enum(ACHIEVEMENT_CATEGORIES),
  academicYear: z
    .string()
    .trim()
    .min(4, 'Academic year is required (e.g. 2025–26).')
    .max(20),
  description: z
    .string()
    .trim()
    .min(8, 'Please include a short authentic description.')
    .max(600),
  imageDataUrl: z
    .string()
    .trim()
    .refine(
      (val) =>
        val === '' ||
        /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(val),
      'Image must be a valid JPEG, PNG, or WebP upload.',
    )
    .refine((val) => val.length <= 2_200_000, 'Image size must be under 1.5 MB.')
    .optional()
    .or(z.literal('')),
});

export const inquiryStatusUpdateSchema = z.object({
  status: z.enum(INQUIRY_STATUS_OPTIONS),
});
