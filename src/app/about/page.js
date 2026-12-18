"use client";
import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import RevealWrapper from '@/components/RevealWrapper';
import { ROOMS, ASIATECH_BASE_URL } from '@/data/rooms';
import './about.css';

export default function About() {
    const slides = ROOMS.map((r) => ({
        src: r.images[0],
        title: r.name,
        description: r.description,
    }));

    const [currentIndex, setCurrentIndex] = useState(0);
    const [isHovered, setIsHovered] = useState(false);

    const goToPrevious = useCallback(() => {
        setCurrentIndex((prevIndex) => (prevIndex === 0 ? slides.length - 1 : prevIndex - 1));
    }, [slides.length]);

    const goToNext = useCallback(() => {
        setCurrentIndex((prevIndex) => (prevIndex === slides.length - 1 ? 0 : prevIndex + 1));
    }, [slides.length]);

    useEffect(() => {
        if (!isHovered) {
            const interval = setInterval(goToNext, 4000);
            return () => clearInterval(interval);
        }
    }, [isHovered, goToNext]);

    return (
        <main className="secondary-page about-page" style={{ paddingTop: 0 }}>
            {/* 1. Hero Banner */}
            <RevealWrapper as="section" className="about-hero">
                <Image
                    src="/images/exterior/hotel-drone-full.webp"
                    alt="Mathura Heritage & Naari Home Stay"
                    fill
                    sizes="100vw"
                    style={{ objectFit: 'cover', opacity: 0.55 }}
                    priority
                />
                <div className="about-hero-content">
                    <span style={{ letterSpacing: '5px', textTransform: 'uppercase', fontSize: '0.75rem', fontWeight: 700, color: 'var(--gold-light)' }}>
                        Welcome To Naari Home Stay
                    </span>
                    <h1>Our Story</h1>
                </div>
            </RevealWrapper>

            {/* 2. The Narrative */}
            <RevealWrapper as="section" className="container">
                <div className="grid-2">
                    <div className="story-text-content">
                        <span className="section-label" style={{ color: 'var(--indigo)' }}>Hospitality in Mathura</span>
                        <h2 className="vivanta-display" style={{ margin: '10px 0 22px' }}>
                            <span style={{ color: 'var(--indigo-soft)' }}>TIMELESS GRACE &amp; </span>
                            <span style={{ color: 'var(--indigo)' }}>CONVENIENCE</span>
                        </h2>
                        <p style={{ marginBottom: '16px', color: 'var(--muted)', fontSize: '1.05rem', lineHeight: 1.75 }}>
                            Naari Home Stay is a full-service boutique homestay in Mathura City that blends timeless Indian warmth with modern convenience, making it the preferred sanctuary for families, pilgrims, and discerning travellers.
                        </p>
                        <p style={{ marginBottom: '16px', color: 'var(--muted)', fontSize: '1.05rem', lineHeight: 1.75 }}>
                            Every aspect of our property is guided by our commitment to thoughtful living—articulately designed rooms, attentive 24/7 personal care, high standards of hygiene, and wholesome pure vegetarian dining.
                        </p>
                        <p style={{ color: 'var(--muted)', fontSize: '1.05rem', lineHeight: 1.75 }}>
                            Featuring <strong>7 distinct rooms and suites</strong>—from cozy Deluxe rooms to our signature Grand Royal Suite—every space is well-furnished with comfortable beds, crisp linens, air conditioning, en-suite bathrooms, high-speed Wi-Fi, and flat-screen TVs.
                        </p>
                    </div>
                    <div className="hover-lift luxury-image-hover about-story-image">
                        <Image
                            src="/images/exterior/sanctuary-entrance.webp"
                            alt="The arched entrance of Naari Home Stay in Mathura"
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            style={{ objectFit: 'cover' }}
                        />
                    </div>
                </div>
            </RevealWrapper>

            {/* 3. Core Values Grid */}
            <RevealWrapper as="section" className="container" style={{ padding: '80px 40px' }}>
                <div className="about-features" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px' }}>
                    <div className="feature-box hover-lift" style={{ background: 'var(--ivory)', padding: '40px', borderRadius: '4px', textAlign: 'center', border: '1px solid var(--border)' }}>
                        <i className="fas fa-bed" style={{ fontSize: '2.2rem', color: 'var(--gold)', marginBottom: '18px' }}></i>
                        <h3 style={{ fontFamily: 'var(--serif)', fontSize: '1.75rem', marginBottom: '12px' }}>Unmatched Comfort</h3>
                        <p style={{ color: 'var(--muted)' }}>Plush King and Twin beds, clean linens, air conditioning with 24h backup, and Smart/Cable TVs for restful evenings.</p>
                    </div>
                    <div className="feature-box hover-lift" style={{ background: 'var(--ivory)', padding: '40px', borderRadius: '4px', textAlign: 'center', border: '1px solid var(--border)' }}>
                        <i className="fas fa-train" style={{ fontSize: '2.2rem', color: 'var(--gold)', marginBottom: '18px' }}></i>
                        <h3 style={{ fontFamily: 'var(--serif)', fontSize: '1.75rem', marginBottom: '12px' }}>Seamless Connectivity</h3>
                        <p style={{ color: 'var(--muted)' }}>Strategically located in Dampier Nagar—just a 2-minute drive from Mathura Junction with 24/7 transport at your doorstep.</p>
                    </div>
                    <div className="feature-box hover-lift" style={{ background: 'var(--ivory)', padding: '40px', borderRadius: '4px', textAlign: 'center', border: '1px solid var(--border)' }}>
                        <i className="fas fa-om" style={{ fontSize: '2.2rem', color: 'var(--gold)', marginBottom: '18px' }}></i>
                        <h3 style={{ fontFamily: 'var(--serif)', fontSize: '1.75rem', marginBottom: '12px' }}>Spiritual Serenity</h3>
                        <p style={{ color: 'var(--muted)' }}>Close to Shri Krishna Janmabhoomi, Vishram Ghat, and Vrindavan temples—offering a peaceful retreat after darshan.</p>
                    </div>
                </div>
            </RevealWrapper>

            {/* 4. Location Context */}
            <RevealWrapper as="section" className="container" style={{ paddingBottom: '90px' }}>
                <div className="grid-2">
                    <div className="hover-lift luxury-image-hover" style={{ position: 'relative', aspectRatio: '16 / 10', borderRadius: '6px', overflow: 'hidden', boxShadow: '0 20px 50px rgba(0,0,0,0.1)' }}>
                        <Image
                            src="/images/exterior/balcony-facade-hd.webp"
                            alt="Naari Home Stay Architecture and Balconies in Dampier Nagar Mathura"
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            style={{ objectFit: 'cover' }}
                        />
                    </div>
                    <div className="story-text-content">
                        <span className="section-label">Dampier Nagar, Mathura</span>
                        <h2 className="display-title-large" style={{ marginBottom: '20px' }}>The Heart of the City</h2>
                        <p style={{ marginBottom: '16px', color: 'var(--muted)', fontSize: '1.05rem', lineHeight: 1.75 }}>
                            Experience the charm of Naari Home Stay at <strong>64/598, Chowki Baghbahadur, Dampier Nagar (State Bank Chaurah, Opp. Police Chowki, Mathura - 281001)</strong>. Our centrally located haven offers effortless access to Mathura&apos;s sacred landmarks while preserving the warmth of a private residence.
                        </p>
                        <p style={{ color: 'var(--muted)', fontSize: '1.05rem', lineHeight: 1.75 }}>
                            With <strong>Check-in at 12:00 PM</strong> and <strong>Check-out at 11:00 AM</strong>, 100% pure vegetarian home-style meals (Onion &amp; Garlic Free Satvik on prior request), safe on-site parking, and 24/7 transport connectivity, every stay in Mathura feels seamless.
                        </p>
                    </div>
                </div>
            </RevealWrapper>

            {/* 5. Photo Carousel (All 7 Rooms) */}
            <RevealWrapper as="section" className="container" style={{ paddingBottom: '90px' }}>
                <div style={{ textAlign: 'center', marginBottom: '44px' }}>
                    <span className="section-label">Accommodations</span>
                    <h2 className="display-title-large">7 Rooms & <i>Suites</i></h2>
                </div>
                <div
                    className="slider-container about-slider-frame"
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                >
                    <div style={{ display: 'flex', width: '100%', height: '100%', transition: 'transform 0.7s cubic-bezier(0.25, 1, 0.5, 1)', transform: `translateX(-${currentIndex * 100}%)` }}>
                        {slides.map((slide, index) => (
                            <div key={index} style={{ position: 'relative', minWidth: '100%', height: '100%' }}>
                                <Image
                                    src={slide.src}
                                    alt={slide.title}
                                    fill
                                    sizes="100vw"
                                    style={{ objectFit: 'cover' }}
                                    priority={index === 0}
                                />
                                <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', padding: '44px 20px 22px', background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0) 100%)', color: 'white', pointerEvents: 'none' }}>
                                    <h3 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(1.25rem, 3.2vw, 2.2rem)', marginBottom: '6px' }}>{slide.title}</h3>
                                    <p style={{ fontSize: 'clamp(0.82rem, 1.8vw, 1rem)', color: '#e5e5e5', maxWidth: '640px' }}>{slide.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <button onClick={goToPrevious} aria-label="Previous slide" style={{ position: 'absolute', top: '50%', transform: 'translateY(-50%)', left: '16px', background: 'rgba(0,0,0,0.45)', border: '1px solid rgba(255,255,255,0.25)', color: 'white', width: '46px', height: '46px', borderRadius: '50%', cursor: 'pointer', zIndex: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <i className="fas fa-chevron-left"></i>
                    </button>
                    <button onClick={goToNext} aria-label="Next slide" style={{ position: 'absolute', top: '50%', transform: 'translateY(-50%)', right: '16px', background: 'rgba(0,0,0,0.45)', border: '1px solid rgba(255,255,255,0.25)', color: 'white', width: '46px', height: '46px', borderRadius: '50%', cursor: 'pointer', zIndex: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <i className="fas fa-chevron-right"></i>
                    </button>

                    <div style={{ position: 'absolute', bottom: '18px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '8px', zIndex: 10 }}>
                        {slides.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentIndex(index)}
                                style={{ width: index === currentIndex ? '22px' : '10px', height: '10px', borderRadius: '5px', background: index === currentIndex ? 'var(--gold)' : 'rgba(255,255,255,0.45)', border: 'none', cursor: 'pointer', transition: 'all 0.3s ease' }}
                                aria-label={`Go to slide ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </RevealWrapper>

            {/* 6. Call to Action */}
            <RevealWrapper as="section" className="about-cta" style={{ textAlign: 'center', background: 'var(--indigo-deep)', color: 'white', padding: '84px 24px', borderRadius: '8px', margin: '0 24px 80px' }}>
                <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '16px' }}>Ready to Experience Naari Home Stay?</h2>
                <p style={{ color: '#bbb', marginBottom: '32px', fontSize: '1.05rem', maxWidth: '600px', marginLeft: 'auto', marginRight: 'auto' }}>
                    Reserve your stay directly via our official Asiatech booking desk for live availability and instant confirmation in Mathura.
                </p>
                <a href={ASIATECH_BASE_URL} target="_blank" rel="noopener noreferrer" className="btn-gold-luxury">
                    Reserve Your Suite
                </a>
            </RevealWrapper>
        </main>
    );
}
