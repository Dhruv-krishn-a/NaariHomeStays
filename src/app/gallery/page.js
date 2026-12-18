"use client";
import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import RevealWrapper from '@/components/RevealWrapper';
import { PROPERTY_MEDIA } from '@/data/propertyMedia';

const image = (slug, index) => PROPERTY_MEDIA.images[slug]?.[index]?.src;

const GALLERY_ITEMS = [
    // Exterior & Terrace
    { src: image('exterior', 0), category: 'Exterior', title: 'Naari Home Stay Exterior' },
    { src: image('exterior', 1), category: 'Exterior', title: 'Naari Home Stay Facade' },
    { src: image('exterior', 2), category: 'Exterior', title: 'Open-Air Property View' },
    { src: image('exterior', 3), category: 'Exterior', title: 'Evening Welcome' },
    { src: image('exterior', 4), category: 'Exterior', title: 'Dampier Nagar Stay' },
    // Grand Royal Suite
    { src: image('grand-bedroom', 0), category: 'Grand Suite', title: 'Grand Royal Suite — Sculpted Braj Mural' },
    { src: image('grand-bedroom', 1), category: 'Grand Suite', title: 'Grand Royal Suite — Lounge & Bedding' },
    { src: image('grand-bedroom', 2), category: 'Grand Suite', title: 'Grand Royal Suite — Wide View' },
    { src: image('grand-bedroom', 3), category: 'Grand Suite', title: 'Grand Royal Suite — Heritage Seating' },
    // Deluxe & Twin Rooms
    { src: image('king-deluxe', 0), category: 'Rooms', title: 'King Deluxe Room' },
    { src: image('king-deluxe', 2), category: 'Rooms', title: 'King Deluxe — Evening Lighting' },
    { src: image('couples-deluxe', 0), category: 'Rooms', title: 'Couples Deluxe Sanctuary' },
    { src: image('couples-deluxe', 2), category: 'Rooms', title: 'Couples Deluxe — Warm Lighting' },
    { src: image('twin-bedroom', 0), category: 'Rooms', title: 'Twin Bed Room' },
    { src: image('twin-bedroom', 2), category: 'Rooms', title: 'Twin Bed Room — Comfort View' },
    // Suites & Kitchenette
    { src: image('apartment-style', 0), category: 'Suites', title: 'Apartment Style Suite' },
    { src: image('apartment-style', 2), category: 'Suites', title: 'Apartment Suite — Master Bed' },
    { src: image('family-suite', 0), category: 'Suites', title: 'Family Suite — Interconnected Living' },
    { src: image('family-vacation-suite', 0), category: 'Suites', title: 'Family Vacation Suite' },
    { src: image('family-vacation-suite', 5), category: 'Suites', title: 'Family Vacation Suite — Terrace View' },
    // Kitchenette & Amenities
    { src: image('apartment-style', 5), category: 'Amenities', title: 'Suite Kitchenette & Microwave' },
    { src: image('king-deluxe', 5), category: 'Amenities', title: 'In-Room Comfort' },
    { src: image('couples-deluxe', 6), category: 'Amenities', title: 'Modern En-Suite Bathroom' },
    { src: image('couples-deluxe', 7), category: 'Amenities', title: 'Curated Bath Amenities' },
];

const CATEGORIES = ['All', 'Exterior', 'Grand Suite', 'Rooms', 'Suites', 'Amenities'];

const VIDEO_TOURS = PROPERTY_MEDIA.reels.slice(0, 3).map((reel, index) => ({
    ...reel,
    title: ['Arrival & Exterior', 'Suite Details', 'Naari Home Stay Moments'][index],
    subtitle: 'Short visual tour from Mathura',
}));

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
                    <span className="section-label" style={{ color: 'var(--indigo)' }}>The Property</span>
                    <h1 className="vivanta-display">
                        <span style={{ color: 'var(--indigo-soft)' }}>A GLIMPSE INTO </span>
                        <span style={{ color: 'var(--indigo)' }}>SERENITY</span>
                    </h1>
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
                                quality={90}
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
                                    <source src={vid.webm} type="video/webm" />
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

            {isOpen && filteredImages[currentIndex] && typeof document !== 'undefined' && createPortal(
                <div
                    className={`lightbox-overlay ${isClosing ? 'closing' : ''}`}
                    style={{ zIndex: 99999 }}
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
                                quality={90}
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
                </div>,
                document.body
            )}
        </main>
    );
}
