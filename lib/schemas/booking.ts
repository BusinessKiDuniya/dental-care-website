import { z } from "zod";

export const TREATMENTS = [
  { value: "general-checkup", label: "General Checkup & Cleaning" },
  { value: "root-canal", label: "Root Canal Treatment" },
  { value: "dental-implants", label: "Dental Implants" },
  { value: "braces-aligners", label: "Braces & Invisible Aligners" },
  { value: "teeth-whitening", label: "Teeth Whitening" },
  { value: "smile-makeover", label: "Smile Makeover & Veneers" },
  { value: "kids-dentistry", label: "Kids Dentistry" },
  { value: "emergency-care", label: "Tooth Pain / Emergency Care" },
] as const;

export const bookingSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name"),
  email: z
    .string()
    .trim()
    .email("Enter a valid email address")
    .optional()
    .or(z.literal("")),
  phone: z
    .string()
    .trim()
    .regex(/^[+]?[0-9\s-]{8,16}$/, "Enter a valid phone number"),
  treatment: z.string().trim().min(1, "Please select a treatment"),
  date: z.date({ error: "Please pick a date" }),
  timeSlot: z.string({ error: "Please pick a time slot" }).min(1),
  notes: z.string().trim().optional(),
});

export type BookingFormValues = z.infer<typeof bookingSchema>;

export function treatmentLabel(value: string): string {
  return TREATMENTS.find((t) => t.value === value)?.label ?? value;
}
