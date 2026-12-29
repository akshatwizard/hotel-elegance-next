"use client"; // server-rendered images here would be preloaded on every page that links to Home
import Link from 'next/link';
import { LeftShapeSVG, RightShapeSVG } from '../SVG/BannerShapes';
const OtherHotelsSection = () => {
    return (
        <section className="py-16 bg-[#eae7e1] pt-0 pb-5 other-hotel-section">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="col-12">
                    <div className="rx-banner text-center rx-banner-effects">
                        <h5 className="other-hotel-head">
                            Other Hotels by The Elegance Group
                        </h5>
                    </div>
                </div>
                <div className="flex flex-col gap-5 py-6 max-w-5xl mx-auto">
                    <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-[1fr_480px] shadow-sm hover:shadow-md transition-shadow">
                        <div className="p-3 flex flex-col gap-2.5 bg-[#9a5e2a] text-white lg:order-1 order-2">
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-medium text-white/80 uppercase tracking-widest">
                                    Varanasi, Uttar Pradesh
                                </span>
                                <span className="text-4xl font-semibold text-white/60 leading-none">
                                    01
                                </span>
                            </div>
                            <h2 className="text-2xl font-semibold text-white">Elegance Inn</h2>
                            <hr className="border-white/20 my-1" />
                            <p className="text-sm text-white leading-relaxed flex-1">
                                Elegance Inn is a comfortable stay in Varanasi, conveniently located in
                                front of PDR Mall, near Kashi Vishwanath Temple and close to
                                Dashashwamedh Ghat — perfect for travelers looking for easy access to
                                the city's top attractions.
                            </p>
                            <a
                                href="https://www.eleganceinnvns.com/"
                                target="_blank" rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-sm font-medium text-white border border-white/40 rounded-lg px-4 py-2 hover:bg-white/10 transition-colors w-fit mt-1"
                            >
                                Explore Hotel <i className="icon-5" />
                            </a>
                        </div>
                        <div className="relative h-64 md:h-auto order-1 lg:order-2">
                            <img
                                src="/assets/dev-img/other-hotel/elegance-inn.webp"
                                alt="Elegance Inn"
                                fetchPriority="high"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                    <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-[1fr_480px] shadow-sm hover:shadow-md transition-shadow">
                        <div className="p-4 flex flex-col gap-2.5 bg-[#9a5e2a] text-white lg:order-1 order-2">
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-medium text-white/80 uppercase tracking-widest">
                                    Varanasi, Uttar Pradesh
                                </span>
                                <span className="text-4xl font-semibold text-white/60 leading-none">
                                    02
                                </span>
                            </div>
                            <h2 className="text-2xl font-semibold text-white">Dev Residency </h2>
                            <span className="text-[15px] font-medium text-white/80 uppercase tracking-widest">
                            (A UNIT OF THE ELEGANCE) 
                            </span>
                            <hr className="border-white/20 my-1" />                           
                            <p className="text-sm text-white leading-relaxed flex-1">
                              Dev Residency – A UNIT OF THE ELEGANCE, is one of the best 3-star budget hotels in Varanasi, conveniently located near Banaras Hindu University, Assi Ghat, and Sankat Mochan Hanuman Temple, offering a peaceful and comfortable stay for families, tourists, and business travelers.
                            </p>
                            <a
                                href="https://www.devtheelegance.com/"
                                target="_blank" rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-sm font-medium text-white border border-white/40 rounded-lg px-4 py-2 hover:bg-white/10 transition-colors w-fit mt-1"
                            >
                                Explore Hotel <i className="icon-5" />
                            </a>
                        </div>
                        <div className="relative h-64 md:h-auto order-1 lg:order-2">
                            <img
                                src="/assets/dev-img/other-hotel/dev-residency.webp"
                                alt="Dev Residency"
                                loading="lazy"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default OtherHotelsSection;