import { z } from "zod";

/** Shared by the client form and the /api/lead route. */
export const leadSchema = z.object({
  intent: z.enum(["demo", "partner"], {
    errorMap: () => ({ message: "Pick one to continue." }),
  }),
  name: z
    .string()
    .trim()
    .min(2, "Tell us what to call you (at least 2 characters).")
    .max(80, "That's a long name. Could you shorten it?"),
  email: z
    .string()
    .trim()
    .min(1, "We need an email to reply to.")
    .email("That email doesn't look right. Mind checking it?"),
  message: z
    .string()
    .trim()
    .min(10, "A sentence or two helps us prepare (at least 10 characters).")
    .max(1500, "Please keep it under 1,500 characters."),
  consent: z.boolean().refine((v) => v === true, { message: "Please tick the box so we can reply." }),
  /** Honeypot. Real people never fill this in. */
  website: z.string().max(0).optional(),
});

export type LeadValues = z.infer<typeof leadSchema>;

export const leadPayloadSchema = leadSchema.extend({
  turnstileToken: z.string().optional(),
});
