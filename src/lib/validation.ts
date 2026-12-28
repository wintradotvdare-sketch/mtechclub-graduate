import {
  INQUIRY_TYPES,
  PROGRAM_OPTIONS,
  REGISTRATION_STATUSES,
  STUDENT_LEVELS,
  type InquiryType,
  type ProgramOption,
  type RegistrationStatus,
  type StudentLevel,
} from '../config/site';

// Constants & patterns synced verbatim with firebase-blueprint.json & firestore.rules
export const FIELD_LIMITS = {
  fullName: { min: 2, max: 100 },
  email: { min: 5, max: 150 },
  phone: { min: 7, max: 25 },
  school: { min: 2, max: 150 },
  message: { max: 1500 },
  adminNotes: { max: 1000 },
  referenceCode: { min: 12, max: 20 },
} as const;

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const PHONE_REGEX = /^[0-9+()\-\s]{7,25}$/;
export const REFERENCE_CODE_REGEX = /^MTECH-[A-Z0-9]{6}$/;

export interface RegistrationFormValues {
  fullName: string;
  email: string;
  phone: string;
  school: string;
  studentLevel: StudentLevel;
  preferredProgram: ProgramOption;
  inquiryType: InquiryType;
  message: string;
}

export type RegistrationFieldErrors = Partial<Record<keyof RegistrationFormValues, string>>;

export function sanitizeText(value: string, maxLength: number): string {
  return value.trim().slice(0, maxLength);
}

export function validateRegistrationInput(values: RegistrationFormValues): {
  valid: boolean;
  errors: RegistrationFieldErrors;
  sanitized: RegistrationFormValues;
} {
  const sanitized: RegistrationFormValues = {
    fullName: sanitizeText(values.fullName, FIELD_LIMITS.fullName.max),
    email: sanitizeText(values.email, FIELD_LIMITS.email.max).toLowerCase(),
    phone: sanitizeText(values.phone, FIELD_LIMITS.phone.max),
    school: sanitizeText(values.school, FIELD_LIMITS.school.max),
    studentLevel: values.studentLevel,
    preferredProgram: values.preferredProgram,
    inquiryType: values.inquiryType,
    message: sanitizeText(values.message, FIELD_LIMITS.message.max),
  };

  const errors: RegistrationFieldErrors = {};

  if (sanitized.fullName.length < FIELD_LIMITS.fullName.min) {
    errors.fullName = 'Please enter a full name (at least 2 characters).';
  }
  if (
    sanitized.email.length < FIELD_LIMITS.email.min ||
    !EMAIL_REGEX.test(sanitized.email)
  ) {
    errors.email = 'Please enter a valid email address.';
  }
  if (
    sanitized.phone.length < FIELD_LIMITS.phone.min ||
    !PHONE_REGEX.test(sanitized.phone)
  ) {
    errors.phone = 'Please enter a valid phone number (7–25 digits).';
  }
  if (sanitized.school.length < FIELD_LIMITS.school.min) {
    errors.school = 'Please enter your school or organisation name.';
  }
  if (!(STUDENT_LEVELS as readonly string[]).includes(sanitized.studentLevel)) {
    errors.studentLevel = 'Please select a valid class or level.';
  }
  if (!(PROGRAM_OPTIONS as readonly string[]).includes(sanitized.preferredProgram)) {
    errors.preferredProgram = 'Please select a valid program option.';
  }
  if (!(INQUIRY_TYPES as readonly string[]).includes(sanitized.inquiryType)) {
    errors.inquiryType = 'Please select a valid enquiry category.';
  }
  if (sanitized.message.length > FIELD_LIMITS.message.max) {
    errors.message = `Message must be ${FIELD_LIMITS.message.max} characters or fewer.`;
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized,
  };
}

export function isValidStatusValue(status: string): status is RegistrationStatus {
  return (REGISTRATION_STATUSES as readonly string[]).includes(status);
}

export function generateReferenceCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = new Uint8Array(6);
  crypto.getRandomValues(bytes);
  let suffix = '';
  for (let i = 0; i < 6; i += 1) {
    suffix += chars[bytes[i] % chars.length];
  }
  return `MTECH-${suffix}`;
}

export function generateSafeDocId(): string {
  const bytes = new Uint8Array(12);
  crypto.getRandomValues(bytes);
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  return `reg_${Date.now()}_${hex}`;
}
