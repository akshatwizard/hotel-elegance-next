"use client";
import { useEffect, useState } from "react";

// Pages are saved as ready-made HTML, so the year is refreshed in the browser:
// it stays right after New Year without publishing the site again.
export default function CurrentYear({ initial }) {
  const [year, setYear] = useState(initial);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return year;
}
