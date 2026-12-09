"use server";

import { createClient } from "@/lib/supabase/server";
import {
  bookingSchema,
  serviceEnquirySchema,
  testimonialSchema,
} from "@/lib/validations/public";

export interface ActionResult {
  success: boolean;
  message: string;
  referenceCode?: string;
  fieldErrors?: Record<string, string[]>;
}

function generateReferenceCode(): string {
  const year = new Date().getFullYear();
  const randomPart = Math.floor(1000 + Math.random() * 9000);
  return `ROAM-${year}-${randomPart}`;
}

function isUuid(value?: string | null): boolean {
  if (!value) return false;
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
    value
  );
}

export async function submitBookingAction(
  _prevState: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  const raw = {
    booking_type: String(formData.get("booking_type") || "package"),
    package_id: String(formData.get("package_id") || "") || null,
    destination_id: String(formData.get("destination_id") || "") || null,
    client_name: String(formData.get("client_name") || ""),
    client_email: String(formData.get("client_email") || ""),
    client_phone: String(formData.get("client_phone") || ""),
    client_country: String(formData.get("client_country") || ""),
    preferred_start_date: String(formData.get("preferred_start_date") || ""),
    preferred_end_date: String(formData.get("preferred_end_date") || ""),
    adults: formData.get("adults") || "1",
    children: formData.get("children") || "0",
    budget_range: String(formData.get("budget_range") || ""),
    preferred_currency: String(formData.get("preferred_currency") || "KES"),
    special_requests: String(formData.get("special_requests") || ""),
  };

  const parsed = bookingSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      success: false,
      message: "Please check the highlighted fields and try again.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const referenceCode = generateReferenceCode();
  const supabase = await createClient();

  if (!supabase) {
    return {
      success: true,
      referenceCode,
      message:
        "Your booking request has been prepared in preview mode. Connect Supabase in .env.local to store live bookings.",
    };
  }

  const data = parsed.data;
  const { error } = await supabase.from("bookings").insert({
    reference_code: referenceCode,
    booking_type: data.booking_type,
    package_id: isUuid(data.package_id) ? data.package_id : null,
    destination_id: isUuid(data.destination_id) ? data.destination_id : null,
    client_name: data.client_name,
    client_email: data.client_email,
    client_phone: data.client_phone,
    client_country: data.client_country || null,
    preferred_start_date: data.preferred_start_date || null,
    preferred_end_date: data.preferred_end_date || null,
    adults: data.adults,
    children: data.children,
    budget_range: data.budget_range || null,
    preferred_currency: data.preferred_currency,
    special_requests: data.special_requests || null,
    status: "new",
    payment_status: "unpaid",
  });

  if (error) {
    return {
      success: false,
      message:
        "We could not submit your booking right now. Please try again or reach us directly on WhatsApp.",
    };
  }

  return {
    success: true,
    referenceCode,
    message:
      "Thank you. Your booking request has been received and our travel team will follow up shortly.",
  };
}

export async function submitServiceEnquiryAction(
  _prevState: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  const details: Record<string, string> = {};
  for (const [key, value] of formData.entries()) {
    if (key.startsWith("detail_") && typeof value === "string" && value.trim()) {
      details[key.replace("detail_", "")] = value.trim();
    }
  }

  const raw = {
    enquiry_type: String(formData.get("enquiry_type") || "general_contact"),
    client_name: String(formData.get("client_name") || ""),
    client_email: String(formData.get("client_email") || ""),
    client_phone: String(formData.get("client_phone") || ""),
    subject: String(formData.get("subject") || ""),
    message: String(formData.get("message") || ""),
    details,
  };

  const parsed = serviceEnquirySchema.safeParse(raw);
  if (!parsed.success) {
    return {
      success: false,
      message: "Please complete all required fields before submitting.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const supabase = await createClient();
  if (!supabase) {
    return {
      success: true,
      message:
        "Your enquiry was validated in preview mode. Connect Supabase in .env.local to save live enquiries.",
    };
  }

  const data = parsed.data;
  const { error } = await supabase.from("service_enquiries").insert({
    enquiry_type: data.enquiry_type,
    client_name: data.client_name,
    client_email: data.client_email,
    client_phone: data.client_phone || null,
    subject: data.subject || null,
    message: data.message,
    details: data.details || {},
    status: "new",
  });

  if (error) {
    return {
      success: false,
      message:
        "We could not send your enquiry right now. Please try again or contact us on WhatsApp.",
    };
  }

  return {
    success: true,
    message:
      "Thank you for reaching out. Our travel consultants will respond shortly.",
  };
}

export async function submitTestimonialAction(
  _prevState: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  const raw = {
    client_name: String(formData.get("client_name") || ""),
    client_location: String(formData.get("client_location") || ""),
    trip_title: String(formData.get("trip_title") || ""),
    rating: formData.get("rating") || "5",
    review_text: String(formData.get("review_text") || ""),
  };

  const parsed = testimonialSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      success: false,
      message: "Please fill in your name, trip, rating, and review.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const supabase = await createClient();
  if (!supabase) {
    return {
      success: true,
      message:
        "Thank you for sharing your story. Connect Supabase in .env.local to persist submitted reviews for moderation.",
    };
  }

  const data = parsed.data;
  const { error } = await supabase.from("testimonials").insert({
    client_name: data.client_name,
    client_location: data.client_location || null,
    trip_title: data.trip_title,
    rating: data.rating,
    review_text: data.review_text,
    status: "pending",
    is_featured: false,
  });

  if (error) {
    return {
      success: false,
      message: "Could not submit your review right now. Please try again later.",
    };
  }

  return {
    success: true,
    message:
      "Thank you for your review. It has been submitted and will appear once approved by our team.",
  };
}
