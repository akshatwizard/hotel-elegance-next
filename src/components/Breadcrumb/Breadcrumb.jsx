"use client";
import React from 'react';
import { usePathname } from 'next/navigation';
import JsonLd from '@/components/JsonLd';
import { breadcrumbSchema } from '@/lib/seo';

export default function Breadcrumb({
    title,
    heading,
    backgroundImage = "/assets/img/banner/banner.webp",
    mobileBackgroundImage = "/assets/img/banner/banner.webp",
    subtitle = ""
}) {
    const pathname = usePathname();
    return (
        <section className="section-breadcrumb padding-b-50">
            <JsonLd data={breadcrumbSchema(pathname, title)} />
            <div
                className="rx-breadcrumb-image"
                style={{
                    "--breadcrumb-image": `url('${backgroundImage}')`,
                    "--breadcrumb-image-mobile": `url('${mobileBackgroundImage || backgroundImage}')`,
                }}
            >
                <div className="rx-breadcrumb-overlay" />
                <div className="inner-breadcrumb-contact sub_header_content">
                    <div className="main-breadcrumb-contact">
                        <div className="container">
                            <div className="row">
                                <div className="col-12">
                                    <div className="rx-banner-contact">
                                        <h1>{heading || title}</h1>
                                        {subtitle && <p className="mt-2">{subtitle}</p>}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}