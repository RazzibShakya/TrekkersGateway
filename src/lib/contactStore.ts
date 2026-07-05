import { randomUUID } from "crypto";
import { updateJsonArray } from "@/lib/jsonFileStore";

const CONTACT_MESSAGES_FILE = "contact-messages.json";

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  /** ISO timestamp */
  createdAt: string;
}

export interface NewContactMessageInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export async function createContactMessage(
  input: NewContactMessageInput
): Promise<ContactMessage> {
  return updateJsonArray<ContactMessage, ContactMessage>(CONTACT_MESSAGES_FILE, (records) => {
    const contactMessage: ContactMessage = {
      id: randomUUID(),
      name: input.name,
      email: input.email,
      subject: input.subject,
      message: input.message,
      createdAt: new Date().toISOString(),
    };
    return { records: [...records, contactMessage], result: contactMessage };
  });
}
