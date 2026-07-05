import type { NewContactMessageInput } from "@/lib/contactStore";
import { isNonEmptyString, isRecord, isValidEmail, type ValidationError } from "@/lib/validation";

export type ContactValidationResult =
  | { ok: true; data: NewContactMessageInput }
  | { ok: false; errors: ValidationError[] };

const MIN_MESSAGE_LENGTH = 10;
const MAX_MESSAGE_LENGTH = 5000;
const MAX_SHORT_FIELD_LENGTH = 200;

/** Validates and normalizes an untrusted POST /api/contact request body. */
export function validateContactRequest(body: unknown): ContactValidationResult {
  const errors: ValidationError[] = [];

  if (!isRecord(body)) {
    return {
      ok: false,
      errors: [{ field: "body", message: "Request body must be a JSON object." }],
    };
  }

  const nameRaw = body.name;
  const emailRaw = body.email;
  const subjectRaw = body.subject;
  const messageRaw = body.message;

  if (!isNonEmptyString(nameRaw)) {
    errors.push({ field: "name", message: "name is required." });
  } else if (nameRaw.trim().length > MAX_SHORT_FIELD_LENGTH) {
    errors.push({ field: "name", message: `name must be ${MAX_SHORT_FIELD_LENGTH} characters or fewer.` });
  }

  if (!isNonEmptyString(emailRaw) || !isValidEmail(emailRaw)) {
    errors.push({ field: "email", message: "email must be a valid email address." });
  }

  if (!isNonEmptyString(subjectRaw)) {
    errors.push({ field: "subject", message: "subject is required." });
  } else if (subjectRaw.trim().length > MAX_SHORT_FIELD_LENGTH) {
    errors.push({
      field: "subject",
      message: `subject must be ${MAX_SHORT_FIELD_LENGTH} characters or fewer.`,
    });
  }

  if (!isNonEmptyString(messageRaw)) {
    errors.push({ field: "message", message: "message is required." });
  } else if (messageRaw.trim().length < MIN_MESSAGE_LENGTH) {
    errors.push({
      field: "message",
      message: `message must be at least ${MIN_MESSAGE_LENGTH} characters.`,
    });
  } else if (messageRaw.length > MAX_MESSAGE_LENGTH) {
    errors.push({
      field: "message",
      message: `message must be ${MAX_MESSAGE_LENGTH} characters or fewer.`,
    });
  }

  if (
    errors.length > 0 ||
    !isNonEmptyString(nameRaw) ||
    !isNonEmptyString(emailRaw) ||
    !isNonEmptyString(subjectRaw) ||
    !isNonEmptyString(messageRaw)
  ) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: {
      name: nameRaw.trim(),
      email: emailRaw.trim().toLowerCase(),
      subject: subjectRaw.trim(),
      message: messageRaw.trim(),
    },
  };
}
