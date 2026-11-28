"use client";
import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import RevealWrapper from '@/components/RevealWrapper';

const GALLERY_ITEMS = [
    // Exterior & Terrace
    { src: '/images/exterior/facade-entrance.webp', category: 'Exterior', title: 'Main Entrance & Heritage Facade' },
    { src: '/images/exterior/facade-day.webp', category: 'Exterior', title: 'Naari Home Stay Architecture' },
    { src: '/images/exterior/terrace-seating.webp', category: 'Exterior', title: 'Open-Air Terrace Lounge' },
    { src: '/images/exterior/signboard-day.webp', category: 'Exterior', title: 'Property Signage' },
    { src: '/images/exterior/signboard-night.webp', category: 'Exterior', title: 'Illuminated Evening Welcome' },
    // Grand Royal Suite
    { src: '/images/rooms/grand-bedroom/02.webp', category: 'Grand Suite', title: 'Grand Royal Suite — Sculpted Braj Mural' },
    { src: '/images/rooms/grand-bedroom/01.webp', category: 'Grand Suite', title: 'Grand Royal Suite — Lounge & Bedding' },
    { src: '/images/rooms/grand-bedroom/04.webp', category: 'Grand Suite', title: 'Grand Royal Suite — Wide View' },
    { src: '/images/rooms/grand-bedroom/03.webp', category: 'Grand Suite', title: 'Grand Royal Suite — Heritage Seating' },
    // Deluxe & Twin Rooms
    { src: '/images/rooms/king-deluxe/01.webp', category: 'Rooms', title: 'King Deluxe Room' },
    { src: '/images/rooms/king-deluxe/03.webp', category: 'Rooms', title: 'King Deluxe — Evening Lighting' },
    { src: '/images/rooms/couples-deluxe/01.webp', category: 'Rooms', title: 'Couples Deluxe Sanctuary' },
    { src: '/images/rooms/couples-deluxe/03.webp', category: 'Rooms', title: 'Couples Deluxe — Sheer Drapery' },
    { src: '/images/rooms/twin-bedroom/01.webp', category: 'Rooms', title: 'Twin Bed Room' },
    { src: '/images/rooms/twin-bedroom/03.webp', category: 'Rooms', title: 'Twin Bed Room — Curved Curtains' },
    // Suites & Kitchenette
    { src: '/images/rooms/apartment-style/01.webp', category: 'Suites', title: 'Apartment Style Suite' },
    { src: '/images/rooms/apartment-style/03.webp', category: 'Suites', title: 'Apartment Suite — Master Bed' },
    { src: '/images/rooms/family-suite/01.webp', category: 'Suites', title: 'Family Suite — Interconnected Living' },
    { src: '/images/rooms/family-vacation-suite/01.webp', category: 'Suites', title: 'Family Vacation Suite' },
    { src: '/images/rooms/family-vacation-suite/06.webp', category: 'Suites', title: 'Family Vacation Suite — Terrace View' },
    // Kitchenette & Amenities
    { src: '/images/rooms/apartment-style/06.webp', category: 'Amenities', title: 'Suite Kitchenette & Microwave' },
    { src: '/images/rooms/king-deluxe/06.webp', category: 'Amenities', title: 'In-Room Tea & Coffee Station' },
    { src: '/images/rooms/couples-deluxe/07.webp', category: 'Amenities', title: 'Modern En-Suite Bathroom' },
    { src: '/images/rooms/couples-deluxe/08.webp', category: 'Amenities', title: 'Curated Bath Amenities' },
];

const CATEGORIES = ['All', 'Exterior', 'Grand Suite', 'Rooms', 'Suites', 'Amenities'];

const VIDEO_TOURS = [
    { src: '/videos/reel-grand-suite.mp4', title: 'Grand Royal Suite Walkthrough', subtitle: 'Sculpted Mural & Lounge' },
    { src: '/videos/reel-apartment-suite.mp4', title: 'Apartment Style Suite Tour', subtitle: 'Bedroom & Kitchenette' },
    { src: '/videos/reel-night-entrance.mp4', title: 'Evening Arrival & Exterior', subtitle: 'Dampier Nagar, Mathura' },
];

export default function Gallery() {
    const [activeCategory, setActiveCategory] = useState('All');
    const [isOpen, setIsOpen] = useState(false);
    const [isClosing, setIsClosing] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);
    const glowRef = useRef(null);

    const filteredImages = activeCategory === 'All'
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

    useEffect(() => {
        const handleMouseMove = (e) => {
            if (glowRef.current) {
                glowRef.current.style.transform = `translate(${e.clientX - 300}px, ${e.clientY - 300}px)`;
            }
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    const openLightbox = (index) => {
        setCurrentIndex(index);
        setIsOpen(true);
        setIsClosing(false);
    };

    const closeLightbox = () => {
        setIsClosing(true);
        setTimeout(() => {
            setIsOpen(false);
            setIsClosing(false);
        }, 300);
    };

    const goToPrevious = (e) => {
        if (e?.stopPropagation) e.stopPropagation();
        setCurrentIndex((prev) => (prev === 0 ? filteredImages.length - 1 : prev - 1));
    };

    const goToNext = (e) => {
        if (e?.stopPropagation) e.stopPropagation();
        setCurrentIndex((prev) => (prev === filteredImages.length - 1 ? 0 : prev + 1));
    };

    useEffect(() => {
        if (typeof document !== 'undefined') {
            document.body.style.overflow = isOpen ? 'hidden' : 'auto';
        }
        return () => {
            if (typeof document !== 'undefined') document.body.style.overflow = 'auto';
        };
    }, [isOpen]);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (!isOpen) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') goToPrevious(e);
            if (e.key === 'ArrowRight') goToNext(e);
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isOpen, filteredImages.length]);

    return (
        <main className="secondary-page animated-bg" style={{ position: 'relative', overflow: 'hidden' }}>
            <div ref={glowRef} className="ambient-mouse-glow"></div>

            <RevealWrapper as="section" className="section-luxury container">
                <div style={{ textAlign: 'center', marginBottom: '48px' }}>
                    <span className="section-label">The Property</span>
                    <h1 className="display-title-large">A Glimpse into <i>Serenity</i></h1>
                    <p style={{ maxWidth: '640px', margin: '12px auto 0', color: 'var(--muted)' }}>
                        Browse our rooms, suites, terrace lounge, and exterior architecture in Mathura.
                    </p>
                </div>

                {/* Category Filter Pills */}
                <div className="gallery-filters" role="tablist" aria-label="Gallery Categories">
                    {CATEGORIES.map((cat) => (
                        <button
                            key={cat}
                            type="button"
                            className={`filter-pill ${activeCategory === cat ? 'active' : ''}`}
                            onClick={() => setActiveCategory(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Photo Grid */}
                <div className="gallery-grid">
                    {filteredImages.map((item, index) => (
                        <div
                            key={item.src}
                            className="gallery-card"
                            onClick={() => openLightbox(index)}
                        >
                            <Image
                                src={item.src}
                                alt={item.title}
                                fill
                                sizes="(max-width: 768px) 50vw, 25vw"
                                style={{ objectFit: 'cover' }}
                            />
                            <div className="gallery-overlay">
                                <span className="overlay-text">{item.title}</span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Video Walkthroughs */}
                <div style={{ marginTop: '96px', borderTop: '1px solid var(--border)', paddingTop: '72px' }}>
                    <div style={{ textAlign: 'center', marginBottom: '48px' }}>
                        <span className="section-label">Motion Tours</span>
                        <h2 className="display-title-large">Property <i>Walkthroughs</i></h2>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '28px' }}>
                        {VIDEO_TOURS.map((vid) => (
                            <div key={vid.src} style={{ background: '#111', borderRadius: '8px', overflow: 'hidden', border: '1px solid var(--border)' }}>
                                <video
                                    controls
                                    playsInline
                                    preload="metadata"
                                    style={{ width: '100%', height: '420px', objectFit: 'cover', display: 'block' }}
                                >
                                    <source src={vid.src} type="video/mp4" />
                                </video>
                                <div style={{ padding: '18px 20px', color: '#fff' }}>
                                    <h3 style={{ fontFamily: 'var(--serif)', fontSize: '1.35rem', marginBottom: '4px' }}>{vid.title}</h3>
                                    <p style={{ fontSize: '0.82rem', color: 'var(--gold-light)', margin: 0 }}>{vid.subtitle}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </RevealWrapper>

            {isOpen && filteredImages[currentIndex] && (
                <div
                    className={`lightbox-overlay ${isClosing ? 'closing' : ''}`}
                    onClick={closeLightbox}
                >
                    <button className="lightbox-close-btn" onClick={closeLightbox} aria-label="Close lightbox">
                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                    </button>

                    <div className="lightbox-content-wrapper" onClick={(e) => e.stopPropagation()}>
                        <button className="lightbox-nav-btn" onClick={goToPrevious} aria-label="Previous image">
                            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
                        </button>

                        <div className="lightbox-main-image">
                            <Image
                                src={filteredImages[currentIndex].src}
                                alt={filteredImages[currentIndex].title}
                                fill
                                style={{ objectFit: 'contain' }}
                                priority
                            />
                        </div>

                        <button className="lightbox-nav-btn" onClick={goToNext} aria-label="Next image">
                            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
                        </button>
                    </div>

                    <p style={{ color: '#ddd', fontSize: '0.9rem', marginTop: '12px', letterSpacing: '1px' }}>
                        {filteredImages[currentIndex].title} ({currentIndex + 1} / {filteredImages.length})
                    </p>

                    <div className="lightbox-thumbnails">
                        {filteredImages.map((img, index) => (
                            <div
                                key={img.src}
                                onClick={(e) => { e.stopPropagation(); setCurrentIndex(index); }}
                                className={`lightbox-thumb ${index === currentIndex ? 'active' : ''}`}
                            >
                                <Image src={img.src} alt="" fill sizes="80px" style={{ objectFit: 'cover' }} />
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </main>
    );
}
