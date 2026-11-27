import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const ContactInput = z.object({
  name: z.string().trim().min(1).max(120),
  hotel: z.string().trim().max(160),
  email: z.string().trim().email().max(160),
  phone: z.string().trim().max(40),
  service: z.string().trim().max(160),
  message: z.string().trim().min(1).max(4000),
  language: z.enum(["fr", "en", "ar"]),
});

// Public intake uses the visitor's permissions. Never expose submitted messages.
export const submitContactRequest = createServerFn({ method: "POST" })
  .validator(ContactInput)
  .handler(async ({ data, context }) => {
    const record = await context.getBase44().entities.ContactMessage.create({
      ...data,
      status: "new",
    });
    if (!record?.id) throw new Error("contact_request_not_saved");
    return { id: record.id };
  });