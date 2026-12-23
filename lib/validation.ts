import { PREFERRED_TIME_SLOTS } from "./clinic";

export interface AppointmentInput {
  fullName: string;
  phone: string;
  email?: string;
  interest: string;
  preferredDate?: string;
  preferredTimeSlot: string;
  notes?: string;
}

export type AppointmentErrors = Partial<Record<keyof AppointmentInput, string>>;

export interface ValidationResult {
  valid: boolean;
  data?: AppointmentInput;
  errors: AppointmentErrors;
}

export function validateAppointment(raw: unknown): ValidationResult {
  const errors: AppointmentErrors = {};

  if (!raw || typeof raw !== "object") {
    return {
      valid: false,
      errors: { fullName: "Please enter your booking details." },
    };
  }

  const input = raw as Record<string, unknown>;
  const fullName =
    typeof input.fullName === "string" ? input.fullName.trim() : "";
  const phone = typeof input.phone === "string" ? input.phone.trim() : "";
  const email = typeof input.email === "string" ? input.email.trim() : "";
  const interest =
    typeof input.interest === "string" ? input.interest.trim() : "";
  const preferredDate =
    typeof input.preferredDate === "string" ? input.preferredDate.trim() : "";
  const preferredTimeSlot =
    typeof input.preferredTimeSlot === "string"
      ? input.preferredTimeSlot.trim()
      : "";
  const notes = typeof input.notes === "string" ? input.notes.trim() : "";

  if (fullName.length < 2) {
    errors.fullName = "Please enter your full name (at least 2 characters).";
  } else if (fullName.length > 100) {
    errors.fullName = "Name must be 100 characters or fewer.";
  }

  const digitsOnly = phone.replace(/\D/g, "");
  if (!phone) {
    errors.phone = "Please enter a phone or WhatsApp number.";
  } else if (digitsOnly.length < 10 || digitsOnly.length > 15) {
    errors.phone = "Please enter a valid 10-digit phone number.";
  }

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Please enter a valid email address or leave this blank.";
  }

  if (!interest) {
    errors.interest = "Please select a treatment or concern.";
  }

  if (
    !preferredTimeSlot ||
    !(PREFERRED_TIME_SLOTS as readonly string[]).includes(preferredTimeSlot)
  ) {
    errors.preferredTimeSlot = "Please choose a preferred time window.";
  }

  if (preferredDate && !/^\d{4}-\d{2}-\d{2}$/.test(preferredDate)) {
    errors.preferredDate = "Please choose a valid preferred date.";
  }

  if (notes.length > 800) {
    errors.notes = "Notes must be 800 characters or fewer.";
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    data: {
      fullName,
      phone,
      email: email || undefined,
      interest,
      preferredDate: preferredDate || undefined,
      preferredTimeSlot,
      notes: notes || undefined,
    },
  };
}
