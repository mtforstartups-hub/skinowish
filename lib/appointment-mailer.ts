import { buildWhatsAppUrl, CLINIC } from "./clinic";
import type { AppointmentInput } from "./validation";

export interface AppointmentDispatchResult {
  channel: "whatsapp_call" | "smtp";
  whatsappUrl: string;
  referenceId: string;
  messagePreview: string;
}

/**
 * Formats an appointment request for direct WhatsApp handoff and prepares
 * the hook for future SMTP integration.
 *
 * Future direct SMTP integration:
 * 1. Install `nodemailer` (and `@types/nodemailer`).
 * 2. Configure env vars: `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `APPOINTMENT_TO_EMAIL`.
 * 3. Send the email inside this function and fall back gracefully to WhatsApp/Call if unset.
 */
export async function dispatchAppointmentNotification(
  data: AppointmentInput
): Promise<AppointmentDispatchResult> {
  const randomCode = Math.floor(1000 + Math.random() * 9000);
  const referenceId = `SOW-${randomCode}`;

  const lines = [
    `Hello ${CLINIC.name},`,
    `I would like to request a consultation (Ref: ${referenceId}).`,
    "",
    `Name: ${data.fullName}`,
    `Phone: ${data.phone}`,
    ...(data.email ? [`Email: ${data.email}`] : []),
    `Treatment / Concern: ${data.interest}`,
    `Preferred Time: ${data.preferredTimeSlot}`,
    ...(data.preferredDate ? [`Preferred Date: ${data.preferredDate}`] : []),
    ...(data.notes ? [`Notes: ${data.notes}`] : []),
  ];

  const messagePreview = lines.join("\n");
  const whatsappUrl = buildWhatsAppUrl(messagePreview);

  return {
    channel: "whatsapp_call",
    whatsappUrl,
    referenceId,
    messagePreview,
  };
}
