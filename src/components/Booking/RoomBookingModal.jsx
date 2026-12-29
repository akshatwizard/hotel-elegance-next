"use client";
import { useEffect, useState } from "react";
import { SITE_INFO } from "@/lib/siteInfo";
import { ROOM_TYPES, matchRoomType } from "@/lib/rooms";
import { MAX_ADULTS, useBookingForm } from "@/lib/useBookingForm";
import DateField from "./DateField";

const LABEL = "block text-white mb-1 text-lg font-medium";
const FIELD =
    "w-full h-12 px-4 bg-white text-gray-900 border border-white/20 rounded-lg! text-base focus:outline-none focus:ring-2 focus:ring-[#aa833f]";

const FieldError = ({ children }) =>
    children ? <div role="alert" className="mt-1 text-sm text-white">{children}</div> : null;

// Booking form behind every "Book Now" button on a room. Same look as
// EnquiryModal, but asks for what the hotel needs to confirm a stay.
export default function RoomBookingModal({ isOpen, onClose, room: roomTitle }) {
    const booking = useBookingForm(isOpen);
    const [room, setRoom] = useState("");
    const [errors, setErrors] = useState({});
    const [serverError, setServerError] = useState("");
    const [isSent, setIsSent] = useState(false);

    useEffect(() => {
        if (!isOpen) return;
        setRoom(matchRoomType(roomTitle));
        setErrors({});
        setServerError("");
        setIsSent(false);
    }, [isOpen, roomTitle]);

    if (!isOpen) return null;

    const clearError = (key) => setErrors((prev) => ({ ...prev, [key]: "" }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        setServerError("");
        const problems = booking.validate();
        if (!room) problems.room = "Please select a room";
        setErrors(problems);
        if (Object.keys(problems).length) return;

        const result = await booking.submit("room-booking", { room });
        if (result.ok) {
            booking.reset();
            setIsSent(true);
        } else {
            setErrors(result.errors);
            setServerError(result.message || "Failed to submit enquiry. Please try again.");
        }
    };

    return (
        <div className="fixed inset-0 z-[60] overflow-y-auto" role="dialog" aria-modal="true" aria-labelledby="room-booking-title">
            <div className="fixed inset-0 bg-black/70" onClick={onClose} aria-hidden="true" />

            <div className="flex min-h-full items-center justify-center p-4">
                <div className="relative bg-gradient-to-tr from-[#410f06] via-[#410f06] to-[#aa833f] rounded-2xl p-4 md:p-6 w-full max-w-2xl mx-auto border border-gray-700/50">
                    <button
                        type="button"
                        onClick={onClose}
                        className="absolute top-4 right-4 text-white hover:text-gray-200 transition-colors z-10"
                        aria-label="Close booking form"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                    <h3 id="room-booking-title" className="text-2xl font-bold text-white text-center mb-5! px-8">
                        Book {room || "a Room"}
                    </h3>

                    {isSent ? (
                        <div role="status" className="p-4 bg-green-500/20 border border-green-500/30 rounded-lg text-white">
                            <p className="font-medium text-white">✓ Booking enquiry sent</p>
                            <p className="mt-1 text-sm text-white">
                                Thank you. We will call you to confirm the room and the rate.
                            </p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} noValidate>
                            {booking.guardField}
                            {serverError && (
                                <div role="alert" className="mb-4 p-3 bg-red-500/20 border border-red-500/30 rounded-lg text-sm text-white">
                                    {serverError}{" "}
                                    <a href={`tel:${SITE_INFO.primaryPhone}`} className="text-white! underline!">Call us</a>
                                </div>
                            )}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="booking-arrival" className={LABEL}>Arrival *</label>
                                    <DateField
                                        id="booking-arrival"
                                        placeholder="Select date"
                                        value={booking.arrival}
                                        onChange={(date) => { booking.setArrival(date); clearError("arrival"); }}
                                        disabled={booking.isSubmitting}
                                        className={FIELD}
                                    />
                                    <FieldError>{errors.arrival}</FieldError>
                                </div>
                                <div>
                                    <label htmlFor="booking-departure" className={LABEL}>Departure *</label>
                                    <DateField
                                        id="booking-departure"
                                        placeholder="Select date"
                                        value={booking.departure}
                                        onChange={(date) => { booking.setDeparture(date); clearError("departure"); }}
                                        after={booking.arrival}
                                        disabled={!booking.arrival || booking.isSubmitting}
                                        className={FIELD}
                                    />
                                    <FieldError>{errors.departure}</FieldError>
                                </div>
                                <div>
                                    <label htmlFor="booking-guests" className={LABEL}>Guests *</label>
                                    <select
                                        id="booking-guests"
                                        value={booking.adults}
                                        onChange={(e) => { booking.setAdults(e.target.value); clearError("adult"); }}
                                        required
                                        disabled={booking.isSubmitting}
                                        className={FIELD}
                                    >
                                        <option value="" disabled>No. of Persons</option>
                                        {Array.from({ length: MAX_ADULTS }, (_, i) => i + 1).map((num) => (
                                            <option key={num} value={num}>{num} {num === 1 ? "Adult" : "Adults"}</option>
                                        ))}
                                    </select>
                                    <FieldError>{errors.adult}</FieldError>
                                </div>
                                <div>
                                    <label htmlFor="booking-room" className={LABEL}>Room *</label>
                                    <select
                                        id="booking-room"
                                        value={room}
                                        onChange={(e) => { setRoom(e.target.value); clearError("room"); }}
                                        required
                                        disabled={booking.isSubmitting}
                                        className={FIELD}
                                    >
                                        <option value="" disabled>Select a room</option>
                                        {ROOM_TYPES.map((type) => <option key={type} value={type}>{type}</option>)}
                                    </select>
                                    <FieldError>{errors.room}</FieldError>
                                </div>
                                <div className="md:col-span-2">
                                    <label htmlFor="booking-phone" className={LABEL}>Phone Number *</label>
                                    <input
                                        id="booking-phone"
                                        type="tel"
                                        autoComplete="tel"
                                        value={booking.phone}
                                        onChange={(e) => {
                                            booking.setPhone(e.target.value.replace(/\D/g, "").slice(0, 15));
                                            clearError("phone");
                                        }}
                                        required
                                        disabled={booking.isSubmitting}
                                        className={FIELD}
                                    />
                                    <FieldError>{errors.phone}</FieldError>
                                </div>
                            </div>
                            <button
                                type="submit"
                                disabled={booking.isSubmitting}
                                className={`w-full mt-6! rounded-lg! px-3 py-3 bg-white text-[#410f06] font-semibold transition-all duration-300 ${booking.isSubmitting
                                    ? "opacity-70 cursor-not-allowed"
                                    : "hover:bg-gray-100 hover:shadow-lg"
                                    }`}
                            >
                                {booking.isSubmitting ? "Sending..." : "Send Booking Enquiry"}
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
}
