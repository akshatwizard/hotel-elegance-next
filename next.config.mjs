
// Standard browser security headers, sent with every page and file.
const SECURITY_HEADERS = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self'" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
];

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
      // Old PHP site URLs still indexed by Google -> new clean URLs.
      { source: "/index.php", destination: "/", permanent: true },
      { source: "/:path*.php", destination: "/:path*", permanent: true },
    ];
  },
};

export default nextConfig;
