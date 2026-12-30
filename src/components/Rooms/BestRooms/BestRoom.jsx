"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { imageTosvg } from '@/utils/imageToSvg';
import RoomBookingModal from '@/components/Booking/RoomBookingModal';
export const BestRoom = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [title, setTitle] = useState("");
    useEffect(() => {
        if (typeof window !== 'undefined') {
            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', () => {
                    imageTosvg();
                });
            } else {
                imageTosvg();
            }
        }
    }, []);
    return (
        <>
        <section className="section-room padding-t-50 padding-b-40">
            <div className="container">
                <div className="row mb-minus-24">
                    <div className="col-12">
                        <div className="rx-banner text-center rx-banner-effects">
                            <p>
                                <img
                                    src="/assets/img/banner/left-shape.svg"
                                    alt="" aria-hidden="true"
                                    className="svg-img left-side"
                                />
                                Luxury Suites
                                <img
                                    src="/assets/img/banner/right-shape.svg"
                                    alt="" aria-hidden="true"
                                    className="svg-img right-side"
                                />
                            </p>
                            <h2>
                                Our Best <span>Rooms</span>
                            </h2>
                        </div>
                    </div>
                    <div
                        className="col-lg-4 col-md-6 col-sm-12 col-12 mb-24"
                       
                    >
                        <div className="rx-rooms-box-2">
                            <div className="rx-rooms-img">
                                <img loading="lazy" width={416} height={416} src="/assets/dev-img/room/suite-room.jpg" alt="Suite room at The Elegance Hotel, Varanasi" />
                                <div className="inner-back-side">
                                    <div className="sub-title">
                                        <h5>Suite Room</h5>
                                        <span className="rx-price">Rs. 7500 / N</span>
                                    </div>
                                    <div className="inner-info hover    :text-white">
                                        <ul>
                                            <li>Daily cleaning</li>
                                            <li>Room Service</li>
                                            <li>Housekeeping</li>
                                            <li>Wi-Fi &amp; Parking</li>
                                        </ul>
                                    </div>
                                    <div className="rx-button flex justify-between items-center gap-2 w-full">
                                        <button type="button" className="rx-btn-one cursor-pointer"  
                                        onClick={() => {
                                            setTitle("Suite Room")
                                            setIsModalOpen(true)
                                            }}>
                                            Book Now
                                        </button>
                                        <Link className="rx-btn-one cursor-pointer" href="hotel-rooms-in-varanasi/suite-room">
                                            View Details
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6 col-sm-12 col-12 mb-24">
                        <div className="rx-rooms-box-2">
                            <div className="rx-rooms-img">
                                <img loading="lazy" width={416} height={416} src="/assets/dev-img/room/premium-room.jpg" alt="Premium room at The Elegance Hotel, Varanasi" />
                                <div className="inner-back-side">
                                    <div className="sub-title">
                                        <h5>Premium Rooms</h5>
                                        <span className="rx-price">Rs. 6000 / N</span>
                                    </div>
                                    <div className="inner-info">
                                        <ul>
                                            <li>Daily cleaning</li>
                                            <li>Room Service</li>
                                            <li>Housekeeping</li>
                                            <li>Wi-Fi &amp; Parking</li>
                                        </ul>
                                    </div>
                                    <div className="rx-button flex justify-between items-center gap-2 w-full">
                                        <button type="button" className="rx-btn-one cursor-pointer"  
                                        onClick={() => {
                                            setTitle("Premium Rooms")
                                            setIsModalOpen(true)
                                            }}>
                                            Book Now
                                        </button>
                                        <Link className="rx-btn-one cursor-pointer" href="hotel-rooms-in-varanasi/premium-room">
                                            View Details
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6 col-sm-12 col-12 mb-24">
                        <div className="rx-rooms-box-2">
                            <div className="rx-rooms-img">
                                <img loading="lazy" width={416} height={416} src="/assets/dev-img/room/standard-room.jpg" alt="Standard room at The Elegance Hotel, Varanasi" />
                                <div className="inner-back-side">
                                    <div className="sub-title">
                                        <h5>Standard Rooms</h5>
                                        <span className="rx-price">Rs. 5000 / N</span>
                                    </div>
                                    <div className="inner-info">
                                        <ul>
                                            <li>Daily cleaning</li>
                                            <li>Room Service</li>
                                            <li>Housekeeping</li>
                                            <li>Wi-Fi &amp; Parking</li>
                                        </ul>
                                    </div>
                                    <div className="rx-button flex justify-between items-center gap-2 w-full">
                                        <button type="button"
                                            className="rx-btn-one cursor-pointer"
                                            onClick={() => {
                                                setTitle("Standard Rooms");
                                                setIsModalOpen(true);
                                            }}>
                                            Book Now
                                        </button>
                                        <Link className="rx-btn-one cursor-pointer" href="hotel-rooms-in-varanasi/standard-room">
                                            View Details
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
            <RoomBookingModal
                isOpen={isModalOpen}
                room={title}
                onClose={() => setIsModalOpen(false)} 
            />
        </>
    )
}
