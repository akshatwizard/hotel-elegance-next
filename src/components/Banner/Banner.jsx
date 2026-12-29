"use client";
import { useState, useEffect } from 'react';
import HomeBookingBar from "@/components/Booking/HomeBookingBar";
export default function Banner({ initialVideo }) {
    const [videoLoading, setVideoLoading] = useState(true);
    const [videoError, setVideoError] = useState(false);
    useEffect(() => {
        // Let the still image and page content load first, then fetch the video.
        const start = () => setVideoLoading(false);
        if (document.readyState === "complete") {
            start();
            return;
        }
        window.addEventListener("load", start, { once: true });
        return () => window.removeEventListener("load", start);
    }, []);
    return (
        <section className="section-hero margin-b-0 bg-[#eae7e1]">
            <div className="container-fulid">
                <div className="row">
                    <div className="col-12">
                        <div className="youtube-video-container relative">
                            <div className="youtube-video-wrapper relative">
                                <picture>
                                    <source media="(max-width: 767px)" srcSet={initialVideo.posterMobile} />
                                    <img
                                        src={initialVideo.poster}
                                        alt="The Elegance Hotel, Varanasi, lit up in the evening"
                                        width={1600}
                                        height={685}
                                        fetchPriority="high"
                                        className="absolute inset-0 w-full h-full object-cover"
                                    />
                                </picture>
                                {!videoLoading && !videoError && (
                                    <video
                                        autoPlay
                                        muted
                                        loop
                                        playsInline
                                        className="absolute inset-0"
                                    >
                                        {initialVideo.mobile && (
                                            <source media="(max-width: 767px)" src={initialVideo.mobile} type="video/mp4" />
                                        )}
                                        <source src={initialVideo.desktop} type="video/mp4" onError={() => setVideoError(true)} />
                                    </video>
                                )}
                                <div className="video-overlay" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Shown at once: it must not wait for the video */}
            <HomeBookingBar />
        </section>
    );
}
