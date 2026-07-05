import type { NextApiRequest, NextApiResponse } from "next";
import { createContactMessage } from "@/lib/contactStore";
import { validateContactRequest } from "@/lib/contactValidation";
import type { ValidationError } from "@/lib/validation";

type SuccessResponse = { success: true; message: string };
type ErrorResponse = { success: false; errors?: ValidationError[]; message?: string };

/** POST /api/contact — submit a contact message. All other methods rejected. */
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

  const validation = validateContactRequest(req.body);
  if (!validation.ok) {
    return res.status(400).json({ success: false, errors: validation.errors });
  }

  try {
    await createContactMessage(validation.data);
    return res.status(201).json({ success: true, message: "Message received" });
  } catch (err) {
    console.error("Failed to persist contact message:", err);
    return res.status(500).json({
      success: false,
      message: "Something went wrong while sending your message. Please try again.",
    });
  }
}
