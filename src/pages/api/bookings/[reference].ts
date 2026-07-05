import type { NextApiRequest, NextApiResponse } from "next";
import { getBookingByReference, type Booking } from "@/lib/bookingsStore";

type SuccessResponse = { success: true; booking: Booking };
type ErrorResponse = { success: false; message: string };

/** GET /api/bookings/[reference] — look up a booking by its reference code. */
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<SuccessResponse | ErrorResponse>
) {
  if (req.method !== "GET") {
    res.setHeader("Allow", ["GET"]);
    return res
      .status(405)
      .json({ success: false, message: `Method ${req.method ?? ""} not allowed.` });
  }

  const { reference } = req.query;
  if (typeof reference !== "string" || reference.trim().length === 0) {
    return res.status(400).json({ success: false, message: "A booking reference is required." });
  }

  try {
    const booking = await getBookingByReference(reference);
    if (!booking) {
      return res.status(404).json({ success: false, message: "Booking not found." });
    }
    return res.status(200).json({ success: true, booking });
  } catch (err) {
    console.error("Failed to look up booking:", err);
    return res.status(500).json({
      success: false,
      message: "Something went wrong while looking up your booking.",
    });
  }
}
