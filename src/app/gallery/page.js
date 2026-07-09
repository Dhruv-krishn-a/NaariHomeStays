"use client";
import React from 'react';
import Image from 'next/image';
import RevealWrapper from '@/components/RevealWrapper';

export default function Gallery() {
    const images = [
        'naari-home-stay-1.jpg',
        'naari-home-stay-2.jpg',
        'naari-home-stay-3.jpg',
        'naari-home-stay-4.jpg',
        'naari-home-stay-5.jpg',
        'naari-home-stay-mathura-10.jpg'
    ];

    return (
        <main className="secondary-page">
            <RevealWrapper as="section" className="section-luxury container">
                <div style={{ textAlign: 'center', marginBottom: '80px' }}>
                    <span className="section-label">The Property</span>
                    <h1 className="display-title-large">A Glimpse into <i>perfection</i></h1>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
                    {images.map((img, index) => (
                        <div key={index} className="experience-card group hover-lift image-frame-standard">
                            <Image src={`/images/gallery/${img}`} alt={`Gallery image ${index + 1}`} fill style={{ objectFit: 'cover' }} />
                        </div>
                    ))}
                </div>
            </RevealWrapper>
        </main>
    );
}
