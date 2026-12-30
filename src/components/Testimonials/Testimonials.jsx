"use client";
import React, { useEffect, useMemo, useState } from 'react';
import { LeftShapeSVG, RightShapeSVG } from '../SVG/BannerShapes';
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
export const Testimonials = ({ initialTestimonials = [] }) => {
    // Derived synchronously (not in an effect) so reviews are in the server HTML.
    const testimonials = useMemo(() => {
        if (!initialTestimonials || initialTestimonials.length === 0) return [];
        {
            const transformedTestimonials = initialTestimonials.map((item, index) => ({
                id: item.id || index + 1,
                hotelName: item.title || "Guest Review",
                guestType: item.guest_type || "Guest",
                dateVisited: item.visit_date || "Recently",
                review: item.review_text || "",
                ratings: {
                    value: item.ratings?.value || 5.0,
                    rooms: item.ratings?.rooms || 5.0,
                    location: item.ratings?.location || 5.0,
                    cleanliness: item.ratings?.cleanliness || 5.0,
                    service: item.ratings?.service || 5.0,
                    sleepQuality: item.ratings?.sleepQuality || 5.0
                }
            }));
            return transformedTestimonials;
        }
    }, [initialTestimonials]);    

    const renderRatingBar = (score) => (
        <div className="rating-bar">
            <div
                className="rating-fill"
                style={{ width: `${(score / 5) * 100}%` }}
            />
        </div>
    );

    const renderRatingItem = (label, score) => (
        <div className="rating-item">
            <span className="rating-label">{label}</span>
            <div className="rating-bar-score">
                {renderRatingBar(score)}
                <span className="rating-score">{score.toFixed(1)}</span>
            </div>
        </div>
    );

    return (
        <section className="section-testimonials padding-tb-50 testimonials-first">
            {/* <div className="overlay-welcome" /> */}
            <div className="container">
                <div className="row justify-content-md-center">
                    <div className="col-12">
                        <div className="rx-banner text-center rx-banner-effects">
                            <p className="testimonials-flex mb-2">
                                <LeftShapeSVG/>
                                <a href="https://www.tripadvisor.in/Hotel_Review-g297685-d23708537-Reviews-The_Elegance_Hotel-Varanasi_Varanasi_District_Uttar_Pradesh.html" target="_blank" rel="noopener noreferrer" aria-label="Tripadvisor Logo">
                                    <img loading="lazy" src="/assets/dev-img/Tripadvisor-Logo.webp" alt="Tripadvisor Logo" />
                                </a>
                                <RightShapeSVG/>
                            </p>
                            <h2
                                className="as-h4 text-white"
                                style={{
                                    WebkitTextFillColor: "unset",
                                    backgroundImage: "none",
                                }}>Our Happy Guests Say
                            </h2>
                        </div>
                    </div>
                    <div
                        className="col-12 col-lg-8">
                        <Carousel
                            className="w-full"
                            aria-label="Guest reviews"
                            opts={{
                                loop: true,
                                align: "center",
                                skipSnaps: false,
                                duration: 30,
                            }}
                            plugins={[
                                Autoplay({
                                    delay: 5000,
                                    stopOnInteraction: false,
                                }),
                            ]}
                        >
                            <CarouselContent>
                                {testimonials.map((testimonial) => (
                                    <CarouselItem key={testimonial.id}>
                                        <div className="row mb-minus-24 justify-content-md-center">
                                            <div className="col-md-10 col-12 mb-24">
                                                <div className="rx-testimonials-contact">
                                                    <div className="rx-inner-banner">
                                                        <h4>{testimonial.hotelName}</h4>
                                                        <span>
                                                            ({testimonial.guestType})
                                                            <span>
                                                                <strong>Date visited :</strong> {testimonial.dateVisited}
                                                            </span>
                                                        </span>
                                                    </div>
                                                    <div className="inner-contact">
                                                        <p style={{ whiteSpace: 'pre-line' }}>
                                                            {testimonial.review}
                                                        </p>
                                                        <div className="tripadvisor-rating">
                                                            <div className="tripadvisor-ratings-grid">
                                                                {renderRatingItem("Value", testimonial.ratings.value)}
                                                                {renderRatingItem("Rooms", testimonial.ratings.rooms)}
                                                                {renderRatingItem("Location", testimonial.ratings.location)}
                                                                {renderRatingItem("Cleanliness", testimonial.ratings.cleanliness)}
                                                                {renderRatingItem("Service", testimonial.ratings.service)}
                                                                {renderRatingItem("Sleep Quality", testimonial.ratings.sleepQuality)}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </CarouselItem>
                                ))}
                            </CarouselContent>
                            {/* <div className="flex justify-center gap-4 mt-6">
                                <CarouselPrevious className="relative static transform-none left-0 right-0 top-0 -translate-y-0 bg-white/20 hover:bg-white/40 text-white border-white/30" />
                                <CarouselNext className="relative static transform-none left-0 right-0 top-0 -translate-y-0 bg-white/20 hover:bg-white/40 text-white border-white/30" />
                            </div> */}
                        </Carousel>
                    </div>
                    <div
                        className="col-md-12 mb-3 mt-2 text-center"
                    >
                        <div className="text-center">
                            <a href="https://www.tripadvisor.in/Hotel_Review-g297685-d23708537-Reviews-The_Elegance_Hotel-Varanasi_Varanasi_District_Uttar_Pradesh.html#REVIEWS" target="_blank" rel="noopener noreferrer" className="btn rx-btn-two rounded">
                                View More Reviews On Trip Advisor
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};