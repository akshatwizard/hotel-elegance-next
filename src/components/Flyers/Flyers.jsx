"use client";
import React from 'react';
import LazyBackground from '../LazyBackground/LazyBackground';
export const Flyers = ({ initialFlyers = [] }) => {
    return (
        <section className="feature-four other-hotel-section">
            <LazyBackground
                className="feature-four__bg jarallax"
                data-jarallax=""
                data-speed="0.1"
                data-imgposition="50% -100%"
                image="/assets/dev-img/feature-bg.webp"
            />            
            <div className="container">                
                <div className="row justify-content-md-center">
                    {initialFlyers?.length > 0 &&
                    initialFlyers.map((flyer, index) => (
                    <div key={flyer.id}
                        className="col-lg-4 pb-3"                       
                    >
                        <div className="other-hotel">
                            <div className="other-hotels-container">
                                <a target="_blank" rel="noopener noreferrer" href={flyer.link || "https://www.instagram.com/theelegancehotel/"}>
                                    <img loading="lazy" width={1080} height={1350} src={flyer.image_url} alt={`Offer flyer ${index + 1} from The Elegance Hotel, Varanasi`}/>
                                </a>
                            </div>
                        </div>
                    </div>
                    ))
                    }                    
                </div>
            </div>
        </section>
    )
}
