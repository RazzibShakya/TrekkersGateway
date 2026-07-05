import type { NextApiRequest, NextApiResponse } from "next";
import { createBooking, type Booking } from "@/lib/bookingsStore";
import { validateBookingRequest } from "@/lib/bookingValidation";
import type { ValidationError } from "@/lib/validation";

type SuccessResponse = { success: true; bookingReference: string; booking: Booking };
type ErrorResponse = { success: false; errors?: ValidationError[]; message?: string };

/** POST /api/bookings — create a new booking. All other methods rejected. */
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<SuccessResponse | ErrorResponse>
) {
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    return res
      .status(405)
      .json({ success: false, message: `Method ${req.method ?? ""} not allowed.` });
  }

  const validation = validateBookingRequest(req.body);
  if (!validation.ok) {
    return res.status(400).json({ success: false, errors: validation.errors });
  }

  const { trek, startDate, groupSize, travelers, contact, specialRequests } = validation.data;

  try {
    const booking = await createBooking({
      trekSlug: trek.slug,
      trekName: trek.name,
      startDate,
      groupSize,
      travelers,
      contact,
      specialRequests,
      totalPriceUSD: groupSize * trek.pricePerPersonUSD,
    });

    return res.status(201).json({
      success: true,
      bookingReference: booking.reference,
      booking,
    });
  } catch (err) {
    console.error("Failed to persist booking:", err);
    return res.status(500).json({
      success: false,
      message: "Something went wrong while saving your booking. Please try again.",
    });
  }
}
