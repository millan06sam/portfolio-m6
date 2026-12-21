import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Write at least 2 characters."),
  email: z.email("Write a valid email."),
  message: z
    .string()
    .trim()
    .min(10, "Write at least 10 characters.")
    .max(1000, "Keep it under 1000 characters."),
});

export type ContactInput = z.infer<typeof contactSchema>;

export type ContactMessage = ContactInput & {
  id: number;
  createdAt: string;
};

const store = globalThis as typeof globalThis & { __messages?: ContactMessage[] };
const messages = (store.__messages ??= []);

export async function saveMessage(input: ContactInput): Promise<ContactMessage> {
  const message: ContactMessage = {
    ...input,
    id: messages.length + 1,
    createdAt: new Date().toISOString(),
  };
  messages.push(message);
  return message;
}