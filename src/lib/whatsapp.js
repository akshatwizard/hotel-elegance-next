import { SITE_INFO } from "@/lib/siteInfo";

// WhatsApp link for a room, with the message already written for the guest.
export function roomWhatsappUrl(room) {
  const text = `Hi! I would like to book ${room ? `the ${room}` : "a room"} at Hotel Elegance. Please share availability.`;
  return `https://api.whatsapp.com/send?phone=${SITE_INFO.primaryPhone}&text=${encodeURIComponent(text)}`;
}
