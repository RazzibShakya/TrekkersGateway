import type { ValidationError } from "@/lib/validation";

export interface ContactFormValue {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_MESSAGE_LENGTH = 10;
const MAX_MESSAGE_LENGTH = 5000;
const MAX_SHORT_FIELD_LENGTH = 200;

/** Client-side mirror of the server's contact validation — the API stays the source of truth. */
export function validateContactForm(value: ContactFormValue): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!value.name.trim()) {
    errors.name = "Name is required.";
  } else if (value.name.trim().length > MAX_SHORT_FIELD_LENGTH) {
    errors.name = `Name must be ${MAX_SHORT_FIELD_LENGTH} characters or fewer.`;
  }

  if (!value.email.trim() || !EMAIL_REGEX.test(value.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (!value.subject.trim()) {
    errors.subject = "Subject is required.";
  } else if (value.subject.trim().length > MAX_SHORT_FIELD_LENGTH) {
    errors.subject = `Subject must be ${MAX_SHORT_FIELD_LENGTH} characters or fewer.`;
  }

  if (!value.message.trim()) {
    errors.message = "Message is required.";
  } else if (value.message.trim().length < MIN_MESSAGE_LENGTH) {
    errors.message = `Message must be at least ${MIN_MESSAGE_LENGTH} characters.`;
  } else if (value.message.length > MAX_MESSAGE_LENGTH) {
    errors.message = `Message must be ${MAX_MESSAGE_LENGTH} characters or fewer.`;
  }

  return errors;
}

export function apiErrorsToFieldErrors(errors: ValidationError[]): Record<string, string> {
  const fieldErrors: Record<string, string> = {};
  for (const error of errors) {
    if (!(error.field in fieldErrors)) {
      fieldErrors[error.field] = error.message;
    }
  }
  return fieldErrors;
}
