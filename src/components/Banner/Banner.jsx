"use client";
import { useState, useEffect } from 'react';
import HomeBookingBar from "@/components/Booking/HomeBookingBar";
export default function Banner({ initialVideo }) {
    const [videoLoading, setVideoLoading] = useState(true);
    const [videoError, setVideoError] = useState(false);
    useEffect(() => {
        if (initialVideo) {
            setVideoLoading(true);
            const videoElement = document.createElement('video');
            videoElement.src = initialVideo;
            videoElement.onloadeddata = () => setVideoLoading(false);
            videoElement.onerror = () => {
                setVideoLoading(false);
                setVideoError(true);
            };
        } else {
            setVideoLoading(false);
            setVideoError(true);
        }
    }, [initialVideo]);
    return (
        <section className="section-hero margin-b-0 bg-[#eae7e1]">
            <div className="container-fulid">
                <div className="row">
                    <div className="col-12">
                        <div className="youtube-video-container relative">
                            {videoLoading && (
                                <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 animate-pulse z-10 flex items-center justify-center">
                                    <div className="text-center">
                                        <div className="w-16 h-16 border-4 border-gray-400 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                                        <p className="text-gray-600 font-medium">Loading video...</p>
                                    </div>
                                </div>
                            )}
                            {videoError && !videoLoading && (
                                <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200 z-10 flex items-center justify-center">
                                    <div className="text-center p-8">
                                        <div className="w-20 h-20 bg-gray-300 rounded-full flex items-center justify-center mx-auto mb-4">
                                            <svg className="w-10 h-10 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                            </svg>
                                        </div>
                                        <h3 className="text-lg font-semibold text-gray-700 mb-2">Video unavailable</h3>
                                        <p className="text-gray-500">Unable to load the video content</p>
                                    </div>
                                </div>
                            )}
                            <div className="youtube-video-wrapper relative">
                                {initialVideo && !videoError && (
                                    <video
                                        autoPlay
                                        muted
                                        loop
                                        playsInline
                                        preload="metadata"
                                        className={`w-full h-full object-cover transition-opacity duration-500 ${videoLoading ? 'opacity-0' : 'opacity-100'}`}
                                        onLoadedData={() => setVideoLoading(false)}
                                        onError={() => {
                                            setVideoLoading(false);
                                            setVideoError(true);
                                        }}
                                    >
                                        <source
                                            src={initialVideo}
                                            type="video/mp4"
                                        />
                                        Your browser does not support the video tag.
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
