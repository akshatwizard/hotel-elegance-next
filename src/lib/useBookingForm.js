"use client";
import { useState } from "react";
import { format } from "date-fns";
import { postEnquiry } from "@/lib/enquiryClient";
import { useFormGuard } from "@/lib/useFormGuard";

export const MAX_ADULTS = 12;

// State, checks and submit shared by the home booking bar and the room
// booking form. resetKey restarts the anti-spam timer (e.g. modal isOpen).
export function useBookingForm(resetKey) {
  const [arrival, setArrivalDate] = useState();
  const [departure, setDeparture] = useState();
  const [adults, setAdults] = useState("");
  const [phone, setPhone] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { field: guardField, guard } = useFormGuard(resetKey);

  const setArrival = (date) => {
    setArrivalDate(date);
    // A departure on or before the new arrival is no longer valid.
    if (date && departure && departure <= date) setDeparture(undefined);
  };

  const validate = () => {
    const errors = {};
    if (!arrival) errors.arrival = "Please select your arrival date";
    if (!departure) errors.departure = "Please select your departure date";
    else if (arrival && departure <= arrival) errors.departure = "Departure date must be after arrival date";
    if (!adults) errors.adult = "Please select the number of guests";
    if (!/^[0-9]{8,15}$/.test(phone)) errors.phone = "Please enter a valid phone number (8-15 digits)";
    return errors;
  };

  const reset = () => {
    setArrivalDate(undefined);
    setDeparture(undefined);
    setAdults("");
    setPhone("");
  };

  // Resolves to { ok, message, errors } and never throws.
  const submit = async (kind, extra = {}) => {
    setIsSubmitting(true);
    try {
      const response = await postEnquiry(
        kind,
        {
          arrival: format(arrival, "yyyy-MM-dd"),
          departure: format(departure, "yyyy-MM-dd"),
          adult: Number(adults),
          phone,
          ...extra,
        },
        guard()
      );
      const data = await response.json();
      const errors = Object.fromEntries(
        Object.entries(data.errors || {}).map(([key, messages]) => [key, [].concat(messages)[0]])
      );
      return {
        ok: response.ok && data.status === true,
        message: Object.values(errors)[0] || data.message,
        errors,
      };
    } catch (error) {
      console.error("Booking enquiry error:", error);
      return { ok: false, message: "Network error. Please check your connection and try again.", errors: {} };
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    arrival, setArrival, departure, setDeparture, adults, setAdults, phone, setPhone,
    isSubmitting, guardField, validate, submit, reset,
  };
}
