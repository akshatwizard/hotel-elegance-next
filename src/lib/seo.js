import { SITE_INFO } from "@/lib/siteInfo";
import { SITE_URL, SITE_NAME, DEFAULT_OG_IMAGE } from "@/utils/metadata";
import { blogLastModified, toDate } from "@/lib/dates";

// Names shown in breadcrumbs for top-level sections.
const SECTION_NAMES = {
  "hotel-rooms-in-varanasi": "Rooms",
  "budget-restaurant-varanasi": "Restaurant",
  "best-banquet-budget-varanasi": "Banquets",
  "best-lounge-varansasi-tafri-elegance": "Lounge",
  facilities: "Facilities",
  gallery: "Gallery",
  tariff: "Tariff",
  blog: "Blog",
  "near-by-place": "Nearby Places",
  contact: "Contact",
};

export const HOTEL_ID = `${SITE_URL}/#hotel`;

// Details are taken from the site's own footer/contact page. Do not add
// ratings, star class, coordinates or price range here until they are
// confirmed against the Google Business Profile.
const POSTAL_ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: `${SITE_INFO.streetLine1} ${SITE_INFO.streetLine2}`.replace(/,\s*$/, ""),
  addressLocality: SITE_INFO.city,
  addressRegion: SITE_INFO.region,
  postalCode: SITE_INFO.postalCode,
  addressCountry: SITE_INFO.country,
};

// All of these are listed on the Facilities page.
const AMENITIES = [
  "Free Wi-Fi",
  "Air conditioning",
  "Breakfast included",
  "Restaurant",
  "Parking",
  "Lift",
  "24-hour power backup",
  "Pickup and drop service",
  "Laundry",
  "Doctor on call",
  "Smart TV",
  "Safety locker",
];

export function hotelSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Hotel",
    "@id": HOTEL_ID,
    name: SITE_NAME,
    url: SITE_URL,
    image: [`${SITE_URL}${DEFAULT_OG_IMAGE.url}`],
    description:
      "3-star boutique hotel in Varanasi near Banaras Railway Station and BHU, close to BLW, with rooms, a restaurant, banquet halls and a lounge.",
    starRating: { "@type": "Rating", ratingValue: "3" },
    telephone: SITE_INFO.primaryPhone,
    email: SITE_INFO.email,
    address: POSTAL_ADDRESS,
    hasMap: SITE_INFO.mapUrl,
    checkinTime: "12:00",
    checkoutTime: "11:00",
    numberOfRooms: 27,
    amenityFeature: AMENITIES.map((name) => ({
      "@type": "LocationFeatureSpecification",
      name,
      value: true,
    })),
    sameAs: [
      "https://www.facebook.com/theelegancehotel/",
      "https://www.instagram.com/theelegancehotel/",
      "https://www.tripadvisor.in/Hotel_Review-g297685-d23708537-Reviews-The_Elegance_Hotel-Varanasi_Varanasi_District_Uttar_Pradesh.html",
    ],
  };
}

// A venue inside the hotel (restaurant, lounge, banquet hall).
function venueSchema({ type, path, name, image, description, ...rest }) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${SITE_URL}${path}#${name.toLowerCase().replace(/[^a-z]+/g, "-")}`,
    name,
    description,
    url: `${SITE_URL}${path}`,
    image: `${SITE_URL}${image}`,
    telephone: SITE_INFO.primaryPhone,
    address: POSTAL_ADDRESS,
    hasMap: SITE_INFO.mapUrl,
    containedInPlace: { "@type": "Hotel", "@id": HOTEL_ID, name: SITE_NAME, url: SITE_URL },
    ...rest,
  };
}

// Opening hours and price range are left out until the hotel confirms them.
export function restaurantSchema() {
  return venueSchema({
    type: "Restaurant",
    path: "/budget-restaurant-varanasi",
    name: "Urban Chaupal",
    image: "/assets/dev-img/restaurant/A-Haven-for-Indian-Cuisine-Lovers.webp",
    description: "Multi-cuisine family restaurant at The Elegance Hotel, Varanasi.",
    servesCuisine: ["Indian", "Mughlai", "Chinese", "Continental"],
  });
}

// No alcohol is served, so this is never marked up as a bar.
export function loungeSchema() {
  return venueSchema({
    type: "FoodEstablishment",
    path: "/best-lounge-varansasi-tafri-elegance",
    name: "Tafri Lounge",
    image: "/assets/dev-img/bread-banner/Taffri.webp",
    description: "Lounge at The Elegance Hotel, Varanasi, serving mocktails and non-alcoholic drinks.",
  });
}

export function banquetSchemas() {
  return ["Onex Banquet", "Sapphire Banquet"].map((name) =>
    venueSchema({
      type: "EventVenue",
      path: "/best-banquet-budget-varanasi",
      name,
      image: "/assets/dev-img/bread-banner/Banquet.webp",
      description: `${name} is an indoor, air-conditioned banquet hall at The Elegance Hotel, Varanasi.`,
    })
  );
}

export function breadcrumbSchema(pathname, title) {
  const segments = (pathname || "/").split("/").filter(Boolean);
  const items = [{ name: "Home", url: SITE_URL }];
  let acc = "";
  segments.forEach((seg, i) => {
    acc += `/${seg}`;
    const last = i === segments.length - 1;
    items.push({
      name: last ? title : SECTION_NAMES[seg] || title,
      url: `${SITE_URL}${acc}`,
    });
  });
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: it.url,
    })),
  };
}

export function roomSchema(room, slug) {
  const url = `${SITE_URL}/hotel-rooms-in-varanasi/${slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "HotelRoom",
    name: room.title,
    description: room.description,
    url,
    image: room.gallery?.length
      ? room.gallery.slice(0, 6).map((p) => `${SITE_URL}${p}`)
      : [`${SITE_URL}${room.image}`],
    bed: { "@type": "BedDetails", typeOfBed: room.bedType },
    occupancy: { "@type": "QuantitativeValue", value: parseInt(room.occupancy) || undefined },
    containedInPlace: { "@id": HOTEL_ID },
    offers: {
      "@type": "Offer",
      price: room.price,
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      url,
    },
  };
}

export function blogPostSchema(blog, slug) {
  const url = `${SITE_URL}/blog/${slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    description: blog.meta_description || blog.short_desc,
    image: blog.featured_image ? [blog.featured_image] : undefined,
    mainEntityOfPage: url,
    datePublished: toDate(blog.created_at)?.toISOString(),
    dateModified: blogLastModified(blog)?.toISOString(),
    author: { "@type": "Organization", name: SITE_NAME },
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  };
}

export function faqSchema(faqs) {
  if (!faqs || !faqs.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
