
// Standard browser security headers, sent with every page and file.
const SECURITY_HEADERS = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self'" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
];

// Pages of the old website that visitors still open -> the page that replaced them.
// Next.js ignores upper and lower case here, so /Khidkiya-ghat and /khidkiya-ghat both work.
const OLD_PAGES = {
  "/varanasi-hotel-low-tarriff": "/tariff",
  "/best-hotel-facilities-varanasi": "/facilities",
  "/khidkiya-ghat": "/near-by-place/khidkiya-ghat",
  "/kaal-bhairav-temple": "/near-by-place/kaal-bhairav-temple",
  "/banaras-hindu-university": "/near-by-place/banaras-hindu-university",
  "/best-wedding-hotel-in-varanasi": "/best-banquet-budget-varanasi",
  "/varanasi-hotel-elegance-contact": "/contact",
  // Unfinished links that two blog posts carried until 29 December 2026.
  "/blog/add-link-to-sankat-mochan-blog": "/blog/sankat-mochan-hanuman-temple-varanasi-timings-history-and-visitor-guide",
  "/blog/add-link-to-boat-ride-page": "/blog/dev-deepawali-boat-booking-2026-price-timing-and-tips",
  "/blog/add-link-to-ghats-page": "/blog/a-complete-guide-to-varanasis-ghats",
  "/blog/add-link-to-ramnagar-fort-blog": "/blog/ramnagar-fort-history-museum-timings-and-visiting-guide",
  "/blog/add-link-to-temple-dress-page": "/blog/kashi-vishwanath-sugam-darshan-2027-online-booking-tickets-entry-gates-and-visitor-tips",
  // Mistyped address with an extra dash at the end.
  "/blog/varanasi-in-december-weather-fog-what-to-pack-and-things-to-do-": "/blog/varanasi-in-december-weather-fog-what-to-pack-and-things-to-do",
};

const nextConfig = {
  htmlLimitedBots: /.*/,
  poweredByHeader: false,
  async headers() {
    return [
      { source: "/:path*", headers: SECURITY_HEADERS },
      // Font files never change under the same name, so browsers may keep them.
      {
        source: "/assets/fonts/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
  images: {
    unoptimized: false,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.inforbit.in",
      },
    ],
  },
  async redirects() {
    return [
      // One canonical host: send non-www to www permanently (308).
      {
        source: "/:path*",
        has: [{ type: "host", value: "theelegance.co.in" }],
        destination: "https://www.theelegance.co.in/:path*",
        permanent: true,
      },
      // Production alias on vercel.app is a duplicate copy of the site.
      {
        source: "/:path*",
        has: [{ type: "host", value: "hotel-elegance-next-phi.vercel.app" }],
        destination: "https://www.theelegance.co.in/:path*",
        permanent: true,
      },
      // Before the general .php rule, so an old .php address moves in one step.
      ...Object.entries(OLD_PAGES).flatMap(([from, destination]) => [
        { source: from, destination, permanent: true },
        { source: `${from}.php`, destination, permanent: true },
      ]),
      // Old PHP site URLs still indexed by Google -> new clean URLs.
      { source: "/index.php", destination: "/", permanent: true },
      { source: "/:path*.php", destination: "/:path*", permanent: true },
    ];
  },
};

export default nextConfig;
