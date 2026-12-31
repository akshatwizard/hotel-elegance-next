import { roomWhatsappUrl } from "@/lib/whatsapp";

// Sits beside "Book Now" next to a room price. Same green as the floating button.
export default function WhatsappButton({ room, className = "" }) {
    return (
        <a
            href={roomWhatsappUrl(room)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Ask about ${room ? `the ${room}` : "rooms"} on WhatsApp`}
            className={`inline-flex items-center justify-center gap-2 bg-[#0c7f3f] hover:bg-[#0a6b35] text-white! py-3 px-4 rounded font-semibold transition-all duration-300 shadow-lg ${className}`}
        >
            <i className="ri-whatsapp-line text-xl leading-none" aria-hidden="true" />
            <span>WhatsApp</span>
        </a>
    );
}
