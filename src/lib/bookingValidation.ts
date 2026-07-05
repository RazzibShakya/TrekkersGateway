import { getTrekBySlug, type Trek } from "@/data/treks";
import type { BookingContact, BookingTraveler } from "@/lib/bookingsStore";
import { isNonEmptyString, isRecord, isValidEmail, type ValidationError } from "@/lib/validation";

/** Shape of the (untrusted) POST /api/bookings request body. */
export interface BookingRequestBody {
  trekSlug: string;
  startDate: string;
  groupSize: number;
  travelers: BookingTraveler[];
  contact: BookingContact;
  specialRequests?: string;
}

export interface ValidBookingRequest {
  trek: Trek;
  startDate: string;
  groupSize: number;
  travelers: BookingTraveler[];
  contact: BookingContact;
  specialRequests?: string;
}

export type BookingValidationResult =
  | { ok: true; data: ValidBookingRequest }
  | { ok: false; errors: ValidationError[] };

const DATE_FORMAT = /^\d{4}-\d{2}-\d{2}$/;
// Loosely permissive phone check: leading digit or +, then digits/spaces/-/()/.
const PHONE_FORMAT = /^[+\d][\d\s\-().]{5,19}$/;

function todayDateString(): string {
  return new Date().toISOString().slice(0, 10);
}

/**
 * Validates a "YYYY-MM-DD" string is both well-formed and represents a real
 * calendar date (rejects things like 2026-02-30, which `new Date(...)`
 * would otherwise silently roll over to March).
 */
function isValidCalendarDateString(value: string): boolean {
  if (!DATE_FORMAT.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  if (month < 1 || month > 12) return false;
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

/**
 * Validates and normalizes an untrusted booking request body. Never throws;
 * malformed/missing fields simply accumulate as validation errors.
 */
export function validateBookingRequest(body: unknown): BookingValidationResult {
  const errors: ValidationError[] = [];

  if (!isRecord(body)) {
    return {
      ok: false,
      errors: [{ field: "body", message: "Request body must be a JSON object." }],
    };
  }

  // trekSlug ---------------------------------------------------------------
  const trekSlugRaw = body.trekSlug;
  let trek: Trek | undefined;
  if (!isNonEmptyString(trekSlugRaw)) {
    errors.push({ field: "trekSlug", message: "trekSlug is required." });
  } else {
    trek = getTrekBySlug(trekSlugRaw.trim());
    if (!trek) {
      errors.push({ field: "trekSlug", message: "No trek exists with that slug." });
    }
  }

  // groupSize ----------------------------------------------------------------
  const groupSizeRaw = body.groupSize;
  let groupSize: number | undefined;
  if (typeof groupSizeRaw !== "number" || !Number.isInteger(groupSizeRaw)) {
    errors.push({ field: "groupSize", message: "groupSize must be an integer." });
  } else {
    groupSize = groupSizeRaw;
    if (trek && (groupSize < trek.groupSize.min || groupSize > trek.groupSize.max)) {
      errors.push({
        field: "groupSize",
        message: `groupSize must be between ${trek.groupSize.min} and ${trek.groupSize.max} for this trek.`,
      });
    }
  }

  // travelers ------------------------------------------------------------
  const travelersRaw = body.travelers;
  const travelers: BookingTraveler[] = [];
  if (!Array.isArray(travelersRaw)) {
    errors.push({ field: "travelers", message: "travelers must be an array." });
  } else {
    if (groupSize !== undefined && travelersRaw.length !== groupSize) {
      errors.push({
        field: "travelers",
        message: `travelers must contain exactly ${groupSize} traveler(s) to match groupSize.`,
      });
    }
    travelersRaw.forEach((rawTraveler: unknown, index: number) => {
      if (!isRecord(rawTraveler)) {
        errors.push({ field: `travelers[${index}]`, message: "Each traveler must be an object." });
        return;
      }
      const fullNameRaw = rawTraveler.fullName;
      const ageRaw = rawTraveler.age;
      const fullNameValid = isNonEmptyString(fullNameRaw);
      const ageValid = typeof ageRaw === "number" && Number.isInteger(ageRaw) && ageRaw >= 5 && ageRaw <= 100;

      if (!fullNameValid) {
        errors.push({ field: `travelers[${index}].fullName`, message: "fullName is required." });
      }
      if (!ageValid) {
        errors.push({
          field: `travelers[${index}].age`,
          message: "age must be an integer between 5 and 100.",
        });
      }
      if (isNonEmptyString(fullNameRaw) && typeof ageRaw === "number" && ageValid) {
        travelers.push({ fullName: fullNameRaw.trim(), age: ageRaw });
      }
    });
  }

  // contact ----------------------------------------------------------------
  const contactRaw = body.contact;
  let contact: BookingContact | undefined;
  if (!isRecord(contactRaw)) {
    errors.push({ field: "contact", message: "contact is required." });
  } else {
    const fullNameRaw = contactRaw.fullName;
    const emailRaw = contactRaw.email;
    const phoneRaw = contactRaw.phone;
    const countryRaw = contactRaw.country;

    const fullNameValid = isNonEmptyString(fullNameRaw);
    const emailValid = isNonEmptyString(emailRaw) && isValidEmail(emailRaw);
    const phoneValid = isNonEmptyString(phoneRaw) && PHONE_FORMAT.test(phoneRaw.trim());
    const countryValid = isNonEmptyString(countryRaw);

    if (!fullNameValid) {
      errors.push({ field: "contact.fullName", message: "contact.fullName is required." });
    }
    if (!emailValid) {
      errors.push({ field: "contact.email", message: "contact.email must be a valid email address." });
    }
    if (!phoneValid) {
      errors.push({ field: "contact.phone", message: "contact.phone must be a valid phone number." });
    }
    if (!countryValid) {
      errors.push({ field: "contact.country", message: "contact.country is required." });
    }

    if (
      isNonEmptyString(fullNameRaw) &&
      isNonEmptyString(emailRaw) &&
      emailValid &&
      isNonEmptyString(phoneRaw) &&
      phoneValid &&
      isNonEmptyString(countryRaw)
    ) {
      contact = {
        fullName: fullNameRaw.trim(),
        email: emailRaw.trim().toLowerCase(),
        phone: phoneRaw.trim(),
        country: countryRaw.trim(),
      };
    }
  }

  // startDate ----------------------------------------------------------------
  const startDateRaw = body.startDate;
  let startDate: string | undefined;
  if (!isNonEmptyString(startDateRaw)) {
    errors.push({ field: "startDate", message: "startDate is required." });
  } else {
    const candidate = startDateRaw.trim();
    if (!isValidCalendarDateString(candidate)) {
      errors.push({
        field: "startDate",
        message: "startDate must be a valid calendar date in YYYY-MM-DD format.",
      });
    } else if (candidate < todayDateString()) {
      errors.push({ field: "startDate", message: "startDate cannot be in the past." });
    } else {
      startDate = candidate;
    }
  }

  // specialRequests (optional) ------------------------------------------------
  const specialRequestsRaw = body.specialRequests;
  let specialRequests: string | undefined;
  if (specialRequestsRaw !== undefined) {
    if (typeof specialRequestsRaw !== "string") {
      errors.push({ field: "specialRequests", message: "specialRequests must be a string." });
    } else if (specialRequestsRaw.length > 2000) {
      errors.push({
        field: "specialRequests",
        message: "specialRequests must be 2000 characters or fewer.",
      });
    } else {
      const trimmed = specialRequestsRaw.trim();
      specialRequests = trimmed.length > 0 ? trimmed : undefined;
    }
  }

  if (errors.length > 0 || !trek || groupSize === undefined || !contact || !startDate) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: { trek, startDate, groupSize, travelers, contact, specialRequests },
  };
}
