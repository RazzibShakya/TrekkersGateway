import { randomUUID } from "crypto";
import { readJsonArray, updateJsonArray } from "@/lib/jsonFileStore";

const BOOKINGS_FILE = "bookings.json";

export interface BookingTraveler {
  fullName: string;
  age: number;
}

export interface BookingContact {
  fullName: string;
  email: string;
  phone: string;
  country: string;
}

export interface Booking {
  id: string;
  /** Human-friendly lookup code, e.g. "TG-8F3K2A". */
  reference: string;
  trekSlug: string;
  trekName: string;
  /** "YYYY-MM-DD" */
  startDate: string;
  groupSize: number;
  travelers: BookingTraveler[];
  contact: BookingContact;
  specialRequests?: string;
  totalPriceUSD: number;
  status: "pending_confirmation";
  /** ISO timestamp */
  createdAt: string;
}

/** Fields required to create a booking; derived fields (id, reference, etc.) are generated. */
export interface NewBookingInput {
  trekSlug: string;
  trekName: string;
  startDate: string;
  groupSize: number;
  travelers: BookingTraveler[];
  contact: BookingContact;
  specialRequests?: string;
  totalPriceUSD: number;
}

const REFERENCE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no ambiguous chars (0/O, 1/I)

function generateReferenceCandidate(): string {
  let suffix = "";
  for (let i = 0; i < 6; i++) {
    suffix += REFERENCE_ALPHABET[Math.floor(Math.random() * REFERENCE_ALPHABET.length)];
  }
  return `TG-${suffix}`;
}

/**
 * Persists a new booking. Reference generation + uniqueness check + append
 * all happen inside the same queued file update, so two concurrent bookings
 * can never be assigned the same reference.
 */
export async function createBooking(input: NewBookingInput): Promise<Booking> {
  return updateJsonArray<Booking, Booking>(BOOKINGS_FILE, (records) => {
    const existingRefs = new Set(records.map((b) => b.reference));
    let reference = generateReferenceCandidate();
    while (existingRefs.has(reference)) {
      reference = generateReferenceCandidate();
    }

    const booking: Booking = {
      id: randomUUID(),
      reference,
      trekSlug: input.trekSlug,
      trekName: input.trekName,
      startDate: input.startDate,
      groupSize: input.groupSize,
      travelers: input.travelers,
      contact: input.contact,
      specialRequests: input.specialRequests,
      totalPriceUSD: input.totalPriceUSD,
      status: "pending_confirmation",
      createdAt: new Date().toISOString(),
    };

    return { records: [...records, booking], result: booking };
  });
}

/** Looks up a booking by its human-friendly reference, case-insensitive. */
export async function getBookingByReference(reference: string): Promise<Booking | undefined> {
  const bookings = await readJsonArray<Booking>(BOOKINGS_FILE);
  const normalized = reference.trim().toUpperCase();
  return bookings.find((b) => b.reference.toUpperCase() === normalized);
}
