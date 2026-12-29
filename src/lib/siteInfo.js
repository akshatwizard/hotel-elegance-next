// One place for the hotel's contact details (name, address, phone, email).
// Footer, contact page and JSON-LD all read from here so they cannot drift.
// Postal code 221004 confirmed by the site owner (Nov 2026).
export const SITE_INFO = {
  streetLine1: "N 10/60, Kakarmatta, DLW Road,",
  streetLine2: "near Banaras Railway Station,",
  city: "Varanasi",
  region: "Uttar Pradesh",
  postalCode: "221004",
  country: "IN",
  // Map link, embedded map and coordinates all point to the hotel's own
  // Google Business Profile listing, "The Elegance Hotel in Varanasi".
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("The Elegance Hotel in Varanasi") +
    "&query_place_id=ChIJ6TUnQw0zjjkRI01-9xyLSQc",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14430!2d82.9696783!3d25.289273!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398e330d432735e9%3A0x7498b1cf77e4d23!2sThe%20Elegance%20Hotel%20in%20Varanasi!5e0!3m2!1sen!2sin",
  latitude: 25.289273,
  longitude: 82.9696783,
  primaryPhone: "+918810719088",
  email: "theelegance.kashi@gmail.com",
};
