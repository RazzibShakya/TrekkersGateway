import type { ValidationError } from "@/lib/validation";

export interface TravelerFormValue {
  fullName: string;
  /** Kept as a string while editing; parsed to a number on submit. */
  age: string;
}

export interface ContactFormValue {
  fullName: string;
  email: string;
  phone: string;
  country: string;
}

export interface BookingFormValue {
  startDate: string;
  groupSize: number;
  travelers: TravelerFormValue[];
  contact: ContactFormValue;
  specialRequests: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+\d][\d\s\-().]{5,19}$/;

function todayDateString(): string {
  return new Date().toISOString().slice(0, 10);
}

/**
 * Client-side mirror of the server's validation rules — good enough to
 * catch obviously-invalid submissions before they round-trip, but the API
 * (`validateBookingRequest`) remains the source of truth; its errors are
 * merged in via `apiErrorsToFieldErrors` after submit.
 */
export function validateBookingForm(
  value: BookingFormValue,
  groupSizeBounds: { min: number; max: number }
): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!value.startDate) {
    errors.startDate = "Please choose a start date.";
  } else if (value.startDate < todayDateString()) {
    errors.startDate = "Start date cannot be in the past.";
  }

  if (
    !Number.isInteger(value.groupSize) ||
    value.groupSize < groupSizeBounds.min ||
    value.groupSize > groupSizeBounds.max
  ) {
    errors.groupSize = `Group size must be between ${groupSizeBounds.min} and ${groupSizeBounds.max}.`;
  }

  value.travelers.forEach((traveler, index) => {
    if (!traveler.fullName.trim()) {
      errors[`travelers[${index}].fullName`] = "Full name is required.";
    }
    const age = Number(traveler.age);
    if (!traveler.age || !Number.isInteger(age) || age < 5 || age > 100) {
      errors[`travelers[${index}].age`] = "Age must be a number between 5 and 100.";
    }
  });

  if (!value.contact.fullName.trim()) {
    errors["contact.fullName"] = "Full name is required.";
  }
  if (!value.contact.email.trim() || !EMAIL_REGEX.test(value.contact.email.trim())) {
    errors["contact.email"] = "Enter a valid email address.";
  }
  if (!value.contact.phone.trim() || !PHONE_REGEX.test(value.contact.phone.trim())) {
    errors["contact.phone"] = "Enter a valid phone number.";
  }
  if (!value.contact.country.trim()) {
    errors["contact.country"] = "Country is required.";
  }

  if (value.specialRequests.length > 2000) {
    errors.specialRequests = "Special requests must be 2000 characters or fewer.";
  }

  return errors;
}

/** Merges the API's `{field, message}[]` shape into the same field-keyed map the form uses locally. */
export function apiErrorsToFieldErrors(errors: ValidationError[]): Record<string, string> {
  const fieldErrors: Record<string, string> = {};
  for (const error of errors) {
    if (!(error.field in fieldErrors)) {
      fieldErrors[error.field] = error.message;
    }
  }
  return fieldErrors;
}
