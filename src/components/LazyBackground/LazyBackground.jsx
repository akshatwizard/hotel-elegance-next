"use client";
import { useEffect, useRef, useState } from "react";

// A div whose background photo is downloaded only when it is about to be seen.
export default function LazyBackground({ image, style, children, ...props }) {
  const ref = useRef(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      setNear(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        observer.disconnect();
      },
      { rootMargin: "800px 0px" }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div {...props} ref={ref} style={near ? { ...style, backgroundImage: `url(${image})` } : style}>
      {children}
    </div>
  );
}
