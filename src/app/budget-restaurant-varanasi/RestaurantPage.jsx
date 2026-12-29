"use client";
import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { imageTosvg } from '@/utils/imageToSvg';
import '@fancyapps/ui/dist/fancybox/fancybox.css';
import { Fancybox } from '@fancyapps/ui';
import Breadcrumb from '@/components/Breadcrumb/Breadcrumb';
export default function RestaurantPage() {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
            offset: 100,
        });
        Fancybox.bind("[data-fancybox='restaurant-gallery']", {
            Thumbs: {
                autoStart: true,
            },
            Toolbar: {
                display: {
                    left: ["infobar"],
                    middle: ["zoomIn", "zoomOut", "toggle1to1", "rotateCCW", "rotateCW", "flipX", "flipY"],
                    right: ["slideshow", "download", "thumbs", "close"],
                },
            },
            Images: {
                zoom: true,
                zoomOpacity: "auto",
                click: "close",
                wheel: "slide",
            },
        });
        if (typeof window !== 'undefined') {
            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', () => {
                    imageTosvg();
                });
            } else {
                imageTosvg();
            }
        }
        return () => {
            Fancybox.destroy();
        };
    }, []);
    const galleryImages = [
        {
            id: 1,
            src: "/assets/dev-img/restaurant/restaurant-1.webp",
            alt: "Restaurant Gallery 1",
        },
        {
            id: 2,
            src: "/assets/dev-img/restaurant/restaurant-2.webp",
            alt: "Restaurant Gallery 2",
        },
        {
            id: 3,
            src: "/assets/dev-img/restaurant/restaurant-3.webp",
            alt: "Restaurant Gallery 3",
        },
        {
            id: 4,
            src: "/assets/dev-img/restaurant/restaurant-4.webp",
            alt: "Restaurant Gallery 4",
        }
    ];
    return (
        <>
            {/* Breadcrumb */}
            <Breadcrumb
                title="Restaurant" heading="Budget Family Restaurant in Varanasi"
                backgroundImage="/assets/dev-img/bread-banner/best-restaurant-varanasi-elegance.webp"
                mobileBackgroundImage="/assets/dev-img/bread-banner/mobile/resturant.jpg"
                subtitle=""
            />
            {/* Menu */}
            <section className="section-menu padding-b-50">
                <div className="container">
                    <div className="row">
                        <div className="col-12" data-aos="fade-up" data-aos-duration={1000}>
                            <div className="rx-banner text-center rx-banner-effects">
                                <p>
                                    <img
                                        src="/assets/img/banner/left-shape.svg"
                                        alt="" aria-hidden="true"
                                        className="svg-img left-side"
                                    />
                                    Urban Chaupal
                                    <img
                                        src="/assets/img/banner/right-shape.svg"
                                        alt="" aria-hidden="true"
                                        className="svg-img right-side"
                                    />
                                </p>
                                <h2>
                                    Best Indian Restaurant in Varanasi by  <span>Hotel Elegance</span>
                                </h2>
                            </div>
                        </div>
                        <div
                            className="col-12"
                            data-aos="fade-up"
                            data-aos-duration={1000}
                            data-aos-delay={200}
                        >
                            <div className="tab-content rx-menutab">
                                <div
                                    className="tab-pane fade show active"
                                    id="starters"
                                    role="tabpanel"
                                    aria-labelledby="starters-tab"
                                >
                                    <div className="row mb-minus-24 rx-relative">
                                        <div className="col-md-6 col-12 mb-24">
                                            <div className="rx-menu-tabs-contact">
                                                <div className="inner-menu active-menu">
                                                    <div className="sub-contact">
                                                        <h3>Unmatched Pampering at Elegance</h3>
                                                        <p>
                                                            Experience unparalleled luxury as we strive to pamper you at every step. Our pride lies in the exquisite Urban Chaupal Restaurant, a signature dining experience at Hotel Elegance, promising an unforgettable culinary journey.
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="inner-menu">
                                                    <div className="sub-contact">
                                                        <h3>A Haven for Multi Cuisine Lovers</h3>
                                                        <p>
                                                            Urban Chaupal in Varanasi is a hidden gem, renowned for its unparalleled Multi cuisine. A paradise for food lovers with Vegetarian & Non Vegetarian options, from Indian, Mughlai, Chinese & Continental Cuisines, with captivating interiors, it offers a unique and delightful dining experience.
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="inner-menu">
                                                    <div className="sub-contact">
                                                        <h3>Casual Elegance, Timeless Taste</h3>
                                                        <p>
                                                            Urban Chaupal's casual yet classy ambiance invites repeat visits, showcasing unbeatable cuisine crafted by dedicated chefs. Indulge in a gastronomic adventure with delectable Indian and global dishes.
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="inner-menu">
                                                    <div className="sub-contact">
                                                        <h3>Capture Moments of Delight</h3>
                                                        <p>Indulge in Urban Chaupal's enchanting ambiance, capturing picturesque moments for a visual delight on social media. Come, savor, and create lasting memories with every delectable bite!</p>
                                                    </div>

                                                </div>

                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="row mb-minus-24 rx-side-menu-image">
                                                <div className="col-lg-6 col-12 mb-24">
                                                    <div className="inner-img radius-one">
                                                        <img src="/assets/dev-img/restaurant/Unmatched-Pampering-at-Elegance.webp" alt="Urban Chaupal Restaurant logo" />
                                                    </div>
                                                </div>
                                                <div className="col-lg-6 col-12 mb-24 d-none-991">
                                                    <div className="inner-img radius-two">
                                                        <img src="/assets/dev-img/restaurant/A-Haven-for-Indian-Cuisine-Lovers.webp" alt="Dining hall at Urban Chaupal Restaurant, The Elegance Hotel Varanasi" />
                                                    </div>
                                                </div>
                                                <div className="col-lg-6 col-12 mb-24 d-none-991">
                                                    <div className="inner-img radius-three">
                                                        <img src="/assets/dev-img/restaurant/Casual-Elegance-Timeless-Taste.webp" alt="Cosy booth seating at Urban Chaupal Restaurant" />
                                                    </div>
                                                </div>
                                                <div className="col-lg-6 col-12 mb-24 d-none-991">
                                                    <div className="inner-img radius-four">
                                                        <img src="/assets/dev-img/restaurant/Capture-Moments-of-Delight.webp" alt="Urban Chaupal Restaurant signboard" />
                                                    </div>
                                                </div>
                                            </div>

                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="gallery-budget pb-10">
                <div className="container">
                    <div className="row masonry-grid">
                        {galleryImages.map((image, index) => (
                            <div
                                key={image.id}
                                className="col-xl-3 col-lg-4 col-sm-6 col-12 mb-24 masonry-item"
                                data-aos="flip-left">
                                <div className="rx-gallery-card-two">
                                    <a className="rx-gallery-img block overflow-hidden rounded-lg group relative block"
                                        href={image.src}
                                        data-fancybox="restaurant-gallery"
                                        data-caption="Restaurant Gallery"
                                    >
                                        <img
                                            src={image.src}
                                            alt={image.alt}
                                            loading="lazy"
                                            className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                                            <i className="fas fa-search-plus text-white text-3xl"></i>
                                        </div>
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>

    )
}
