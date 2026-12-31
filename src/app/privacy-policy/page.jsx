import Breadcrumb from "@/components/Breadcrumb/Breadcrumb";
import { SITE_INFO } from "@/lib/siteInfo";
import { buildMetadata } from "@/utils/metadata";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "How The Elegance Hotel in Varanasi collects, uses and protects the details you share through this website, and how to ask us to correct or delete them.",
  path: "/privacy-policy",
});

const LAST_UPDATED = "31 December 2026";

const SECTIONS = [
  {
    title: "What we collect",
    list: [
      "Booking requests: your phone number, arrival and departure dates, number of guests and, if you choose one, the type of room.",
      "Messages from our enquiry forms: your name, email address, subject and message.",
      "With both: your internet (IP) address, the time, and the page you sent the form from.",
      "Website use: the pages you visit, your approximate location, your type of device, how you found us, and whether you clicked our phone, email, WhatsApp or booking links. Google Analytics collects this using cookies.",
    ],
  },
  {
    title: "How we use it",
    list: [
      "To answer your enquiry and arrange your stay or event.",
      "To prevent spam and misuse of our forms.",
      "To understand how the website is used, so that we can improve it.",
    ],
    body: ["We do not sell your details."],
  },
  {
    title: "Who receives it",
    body: [
      "Your enquiry is sent by email to the hotel's management and a copy is kept in our website's database. The companies that host our website and deliver our email process it for us.",
      "Some features come from other companies, which handle your details under their own privacy policies: Google (Analytics and Maps), YouTube (videos), WhatsApp (chat) and Maximojo (the online booking page). Payment details are never collected by the forms on this website.",
      "We may also share details when the law requires it.",
    ],
  },
  {
    title: "Our weekly report tool",
    body: [
      "The hotel uses a private tool called \"Hotel weekly report\". Only the hotel's own Google account can use it, and visitors never need to sign in to it.",
      "With read-only access, it reads our own Google Analytics and Google Search Console figures. It also reads the website enquiry emails and Google review alerts in our own Gmail account, only to count them. It then emails a summary to the hotel's management. The summary contains totals, not guests' names or contact details.",
      "The tool does not store, sell or share this data, or use it for advertising. Its use of information received from Google APIs follows the Google API Services User Data Policy, including the Limited Use requirements.",
    ],
  },
  {
    title: "How long we keep it",
    body: [
      "We keep enquiries for as long as we need them to help you and to maintain our records. You can ask us to delete yours sooner.",
    ],
  },
  {
    title: "Your choices",
    body: [
      "You can ask us what details we hold about you, and ask us to correct or delete them. You can also block cookies in your browser. The website will still work.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <Breadcrumb
        title="Privacy Policy"
        backgroundImage="/assets/dev-img/bread-banner/Rooms.webp"
        mobileBackgroundImage="/assets/dev-img/bread-banner/mobile/Rooms.jpg"
      />
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <p className="text-gray-700 leading-relaxed mb-2">
            This policy explains what The Elegance Hotel, Varanasi, does with the details you
            share through www.theelegance.co.in.
          </p>
          <p className="text-gray-700 mb-6!">Last updated: {LAST_UPDATED}</p>

          {SECTIONS.map((s) => (
            <div key={s.title} className="mb-6">
              <h2 className="text-xl font-semibold text-[#410f06] mb-2">{s.title}</h2>
              {s.list && (
                <ul className="list-disc! pl-5! text-gray-700 space-y-1 mb-2">
                  {s.list.map((item) => (
                    <li key={item} className="list-item! list-disc!">{item}</li>
                  ))}
                </ul>
              )}
              {s.body?.map((p) => (
                <p key={p} className="text-gray-700 leading-relaxed mb-2">{p}</p>
              ))}
            </div>
          ))}

          <h2 className="text-xl font-semibold text-[#410f06] mb-2">Contact us</h2>
          <p className="text-gray-700 leading-relaxed mb-0">
            The Elegance Hotel, {SITE_INFO.streetLine1} {SITE_INFO.streetLine2} {SITE_INFO.city},{" "}
            {SITE_INFO.region} - {SITE_INFO.postalCode}
            <br />
            Email:{" "}
            <a href={`mailto:${SITE_INFO.email}`} className="text-[#9a5e2a]! underline!">
              {SITE_INFO.email}
            </a>
            <br />
            Phone:{" "}
            <a href={`tel:${SITE_INFO.primaryPhone}`} className="text-[#9a5e2a]! underline!">
              +91 88107 19088
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
