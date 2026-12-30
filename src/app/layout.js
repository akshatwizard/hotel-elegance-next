    import "./globals.css";
    import Footer from "@/components/Footer/Footer";
    import { Header } from "@/components/Header/Header";
    import { ToastDisplay } from '@/components/ui/toast';
    import Script from "next/script";
import ConversionTracker from "@/components/Analytics/ConversionTracker";
    import { SITE_URL, SITE_NAME, DEFAULT_OG_IMAGE } from "@/utils/metadata";

    const STYLESHEETS = process.env.NODE_ENV === "development"
      ? ["/assets/css/vendor/bootstrap.min.css", "/assets/css/vendor/remixicon.css", "/assets/css/style.css"]
      : ["/assets/css/site.min.css"];

    export const metadata = {
      metadataBase: new URL(SITE_URL),
      title: {
        default: "Best Hotel in Varanasi near Railway Station | The Elegance",
        template: "%s | The Elegance",
      },
      description: "The Elegance - Best Boutique Hotel in Varanasi near Banaras Railway Station and BHU. Situated close to BLW, the Hotel is the best place for Stay in Varanasi.",
      applicationName: SITE_NAME,
      openGraph: {
        siteName: SITE_NAME,
        locale: "en_IN",
        type: "website",
        images: [DEFAULT_OG_IMAGE],
      },
      twitter: { card: "summary_large_image", images: [DEFAULT_OG_IMAGE.url] },
      verification: { other: { "msvalidate.01": "A304B9ED305ED3E8CFBBF961229DBF5D" } },
    };

    export default function RootLayout({ children }) {
      return (
        <html lang="en">
          <head>
            <meta charSet="UTF-8" />
            <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <link
              rel="icon"
              href="/assets/dev-img/logo/fav.png"
              type="image/png"
            />
            <link rel="preload" href="/assets/fonts/source-sans-pro/SourceSansPro-Regular.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
            <link rel="preload" href="/assets/fonts/superior-title-font/SuperiorTitleTRIAL-Regular-BF642f8c4ba8c96.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
            {/* While editing, the full files; on the live site, one trimmed file made by scripts/build-css.mjs */}
            {STYLESHEETS.map((href) => <link key={href} rel="stylesheet" href={href} />)}
          </head>
          <body>
            <div className="page-wraper">
              <Header />
              <main>{children}</main>
              <ToastDisplay />
              <Footer />
            </div>
            <ConversionTracker />
            <Script
              src="https://www.googletagmanager.com/gtag/js?id=G-ZNW7VCL3YL"
              strategy="afterInteractive"
            />

            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', 'G-ZNW7VCL3YL');
              `}
            </Script>
          </body>
        </html>
      );
    }
