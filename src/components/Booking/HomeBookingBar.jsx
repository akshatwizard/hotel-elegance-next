"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { MAX_ADULTS, useBookingForm } from "@/lib/useBookingForm";
import DateField from "./DateField";

export default function HomeBookingBar() {
    const booking = useBookingForm();
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const problem = Object.values(booking.validate())[0];
        if (problem) {
            toast.error(problem);
            return;
        }
        const result = await booking.submit('home-enquiry');
        if (result.ok) {
            toast.success(result.message || 'Enquiry submitted successfully! We will contact you soon.');
            setIsSubmitted(true);
            setTimeout(() => {
                booking.reset();
                setIsSubmitted(false);
            }, 3000);
        } else {
            toast.error(result.message || 'Failed to submit enquiry. Please try again.');
        }
    };

    return (
        // Above the video loading layer (z-10), below the header (z-14)
        <section id="book-room" className="book-now-widget relative z-[11]!">
            <form id="book-now-form" onSubmit={handleSubmit} noValidate>
                {booking.guardField}
                <div className="container desktop rounded">
                    <div className="row">
                        <div className="book-grid">
                            <DateField
                                id="arrival"
                                placeholder="Arrival Date"
                                value={booking.arrival}
                                onChange={booking.setArrival}
                                disabled={isSubmitted}
                            />
                        </div>

                        <div className="book-grid">
                            <DateField
                                id="departure"
                                placeholder="Departure Date"
                                value={booking.departure}
                                onChange={booking.setDeparture}
                                after={booking.arrival}
                                disabled={!booking.arrival || isSubmitted}
                            />
                        </div>

                        <div className="book-grid">
                            <select
                                className="occupants w-full px-3 py-1.5 border border-input bg-background rounded-md text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                                name="adult"
                                id="guests"
                                aria-label="Number of guests"
                                value={booking.adults}
                                onChange={(e) => booking.setAdults(e.target.value)}
                                required
                                disabled={isSubmitted}
                            >
                                <option value="" disabled>
                                    No. of Persons
                                </option>
                                {Array.from({ length: MAX_ADULTS }, (_, i) => i + 1).map((num) => (
                                    <option key={num} value={num}>
                                        {num} {num === 1 ? 'Adult' : 'Adults'}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="book-grid">
                            <input
                                className="promo-code border px-3 py-2 rounded"
                                type="text"
                                inputMode="tel"
                                autoComplete="tel"
                                id="phone"
                                name="phone_number"
                                aria-label="Contact number"
                                placeholder="Contact No."
                                value={booking.phone}
                                onChange={(e) => booking.setPhone(e.target.value.replace(/\D/g, '').slice(0, 15))}
                                required
                                disabled={isSubmitted}
                            />
                        </div>

                        <div className="book-grid">
                            <div className="text-center mt-1">
                                <Button
                                    variant='default'
                                    type="submit"
                                    className={`w-full rounded font-semibold rounded transition-all duration-300 flex items-center justify-center transform hover:-translate-y-0.5 ${isSubmitted
                                        ? 'bg-gray-300 cursor-not-allowed'
                                        : 'bg-[#410f06] text-white hover:bg-[#310b04] hover:shadow-lg'
                                        }`}
                                    id="check-availability"
                                    disabled={booking.isSubmitting || isSubmitted}
                                >
                                    {booking.isSubmitting ? "Processing..." : isSubmitted ? "Submitted" : "Send Enquiry"}
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </form>
        </section>
    );
}
