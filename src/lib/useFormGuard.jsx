"use client";
import { useEffect, useRef, useState } from "react";

// Anti-spam helper for forms: a hidden "website" field humans never see, plus
// how long the form has been open. That is measured with performance.now(), so a
// wrong clock on the visitor's device cannot affect it. Render {field} inside
// the <form>, and pass guard() to postEnquiry(). Pass a changing resetKey (e.g.
// modal isOpen) to restart the timer.
export function useFormGuard(resetKey) {
  const startedAt = useRef(0);
  const [website, setWebsite] = useState("");
  useEffect(() => {
    startedAt.current = performance.now();
  }, [resetKey]);

  const field = (
    <div
      aria-hidden="true"
      style={{ position: "absolute", left: "-9999px", width: 1, height: 1, overflow: "hidden" }}
    >
      <label>
        Website
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </label>
    </div>
  );
  return { field, guard: () => ({ website, age: Math.round(performance.now() - startedAt.current) }) };
}
