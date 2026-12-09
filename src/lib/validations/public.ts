import { z } from "zod";

export const bookingSchema = z.object({
  booking_type: z.enum(["package", "destination", "custom"]),
  package_id: z.string().optional().nullable(),
  destination_id: z.string().optional().nullable(),
  client_name: z.string().trim().min(2, "Please enter your full name"),
  client_email: z.string().trim().email("Please enter a valid email address"),
  client_phone: z.string().trim().min(7, "Please enter a valid phone or WhatsApp number"),
  client_country: z.string().trim().optional(),
  preferred_start_date: z.string().optional(),
  preferred_end_date: z.string().optional(),
  adults: z.coerce.number().int().min(1, "At least 1 adult is required").max(100),
  children: z.coerce.number().int().min(0).max(50).default(0),
  budget_range: z.string().trim().optional(),
  preferred_currency: z.enum(["KES", "USD"]).default("KES"),
  special_requests: z.string().trim().max(2000).optional(),
});

export const serviceEnquirySchema = z.object({
  enquiry_type: z.enum([
    "flight",
    "accommodation",
    "transfer",
    "holiday_bundle",
    "general_contact",
  ]),
  client_name: z.string().trim().min(2, "Please enter your full name"),
  client_email: z.string().trim().email("Please enter a valid email address"),
  client_phone: z.string().trim().optional(),
  subject: z.string().trim().optional(),
  message: z.string().trim().min(5, "Please share a few details about your request").max(3000),
  details: z.record(z.string(), z.string()).optional(),
});

export const testimonialSchema = z.object({
  client_name: z.string().trim().min(2, "Please enter your name"),
  client_location: z.string().trim().optional(),
  trip_title: z.string().trim().min(2, "Please share which trip or destination you visited"),
  rating: z.coerce.number().int().min(1).max(5),
  review_text: z.string().trim().min(15, "Please write at least a short review").max(1500),
});
