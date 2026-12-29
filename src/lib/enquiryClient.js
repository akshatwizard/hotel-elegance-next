import { trackEvent } from "@/lib/track";

const FORM_TYPE = {
  "home-enquiry": "home_booking_bar",
  "room-booking": "room_booking_form",
};

// Browsers post enquiries to our own /api/enquiry route (spam checks +
// validation), which forwards to the backend. Returns the fetch Response so
// callers keep their existing `response.ok` / `await response.json()` logic.
export async function postEnquiry(kind, payload, guard) {
  const response = await fetch("/api/enquiry", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ kind, ...payload, website: guard.website, _age: guard.age }),
  });
  if (response.ok) {
    // GA4 recommended lead event; mark as a key event in GA4.
    trackEvent("generate_lead", {
      form_type: FORM_TYPE[kind] || "enquiry_form",
      form_title: payload.title || payload.room ? String(payload.title || payload.room).slice(0, 20) : undefined,
    });
  }
  return response;
}
