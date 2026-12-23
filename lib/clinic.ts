export const CLINIC = {
  name: "Skin O' Wish Aesthetic Clinic",
  shortName: "Skin O' Wish",
  tagline: "By Dr. Vanita Panwar",
  practitioner: "Dr. Vanita Panwar",
  siteUrl: "https://skinowish.com",
  address:
    "Skin O' Wish Aesthetic clinic, Sardhana Rd, near St Francis' Convent School, Tulsi Colony, Kanker Khera, Meerut Cantt, Meerut, Uttar Pradesh 250001",
  shortAddress:
    "Sardhana Rd, near St Francis' Convent School, Kanker Khera, Meerut Cantt, Meerut, UP 250001",
  landmark: "Near St Francis' Convent School, Tulsi Colony, Kanker Khera",
  city: "Meerut",
  hours: "Open 10:00 AM – 8:00 PM, All Days",
  hoursShort: "10:00 AM – 8:00 PM daily",
  primaryPhone: "+91-9634947666",
  primaryPhoneDisplay: "+91 96349 47666",
  primaryPhoneHref: "tel:+919634947666",
  whatsappNumber: "919634947666",
  alternatePhone: "+91-7409477078",
  alternatePhoneDisplay: "+91 74094 77078",
  alternatePhoneHref: "tel:+917409477078",
  email: "skinowish@gmail.com",
  emailHref: "mailto:skinowish@gmail.com",
  instagram: "https://instagram.com/skinowish",
  instagramHandle: "@skinowish",
  youtube: "https://www.youtube.com/channel/UC9j98koKQlR6oR-TAVneJnw",
  googleMapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    "Skin O' Wish Aesthetic clinic, Sardhana Rd, near St Francis' Convent School, Tulsi Colony, Kanker Khera, Meerut Cantt, Meerut, Uttar Pradesh 250001"
  )}`,
  googleMapsEmbedUrl: `https://www.google.com/maps?q=${encodeURIComponent(
    "Skin O' Wish Aesthetic clinic, Sardhana Rd, Kanker Khera, Meerut Cantt, Meerut, Uttar Pradesh 250001"
  )}&output=embed`,
} as const;

export const PREFERRED_TIME_SLOTS = [
  "Morning (10:00 AM – 1:00 PM)",
  "Afternoon (1:00 PM – 4:30 PM)",
  "Evening (4:30 PM – 8:00 PM)",
  "Anytime (10:00 AM – 8:00 PM)",
] as const;

export function buildWhatsAppUrl(message?: string): string {
  const defaultMessage =
    "Hello Skin O' Wish Aesthetic Clinic, I would like to book a consultation.";
  const text = encodeURIComponent(message ?? defaultMessage);
  return `https://wa.me/${CLINIC.whatsappNumber}?text=${text}`;
}
