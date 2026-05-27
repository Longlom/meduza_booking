import { z } from "zod";

export const BookingSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  phone: z
    .string()
    .trim()
    .max(32, "Phone number is too long.")
    .regex(/^[0-9+()\-.\s]+$/, "Phone contains invalid characters.")
    .refine(
      (v) => v.replaceAll(/\D+/g, "").length >= 8,
      "Phone number must contain at least 8 digits."
    ),
  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format (YYYY-MM-DD)."),
  time: z
    .string()
    .regex(/^\d{2}:\d{2}$/, "Invalid time format (HH:MM)."),
  guests: z
    .number()
    .int()
    .min(1, "Guests must be at least 1.")
    .max(50, "For large groups, please contact the hostess."),
  notes: z.string().trim().max(800, "Notes are too long.").optional().default("")
});

export type BookingInput = z.infer<typeof BookingSchema>;

