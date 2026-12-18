"use client";
import React from 'react';
import Image from 'next/image';
import RevealWrapper from '@/components/RevealWrapper';
import { PROPERTY_MEDIA } from '@/data/propertyMedia';
import './amenities.css';

export default function Amenities() {
    const spaces = [
        'Naari Patisserie',
        'Smart Kitchen & Rasoi',
        'Open-Air Terrace Lounge',
        'Pure Veg Dining',
        'Braj Travel Desk',
        '24/7 Room Service',
    ];

    return (
        <main className="secondary-page">
            {/* 1. Hero Banner */}
            <RevealWrapper as="section" className="amenities-hero">
                <Image
                    src={PROPERTY_MEDIA.images.exterior?.[3]?.src}
                    alt="Naari Home Stay Mathura Amenities"
                    fill
                    sizes="100vw"
                    style={{ objectFit: 'cover', opacity: 0.55 }}
                    priority
                    quality={90}
                />
                <div className="amenities-hero-content">
                    <span style={{ letterSpacing: '5px', textTransform: 'uppercase', fontSize: '0.75rem', fontWeight: 700, color: 'var(--gold-light)' }}>
                        The Property
                    </span>
                    <h1>Facilities &amp; Services</h1>
                </div>
            </RevealWrapper>

            <div className="container">
                {/* 2. Core Premium Features Grid */}
                <RevealWrapper as="div" className="premium-feature-grid">
                    <div className="premium-feature-card hover-lift">
                        <i className="fas fa-snowflake"></i>
                        <h3>Climate Control &amp; Power</h3>
                        <p>Luxury AC rooms with 24-hour power backup and round-the-clock hot &amp; cold water for effortless comfort.</p>
                    </div>
                    <div className="premium-feature-card hover-lift">
                        <i className="fas fa-wifi"></i>
                        <h3>High-Speed Wi-Fi</h3>
                        <p>Complimentary wireless internet access available across all 7 guest rooms, suites, and common lounges.</p>
                    </div>
                    <div className="premium-feature-card hover-lift">
                        <i className="fas fa-tv"></i>
                        <h3>In-Room Entertainment</h3>
                        <p>Flat-screen Cable &amp; Smart TVs (with Netflix in select suites) for relaxed evenings after temple darshan.</p>
                    </div>
                </RevealWrapper>

                {/* 3. Dining Spotlight */}
                <RevealWrapper as="section" className="spotlight-section">
                    <div className="spotlight-image hover-lift" style={{ borderRadius: '6px', overflow: 'hidden' }}>
                        <Image
                            src={PROPERTY_MEDIA.images['apartment-style']?.[5]?.src}
                            alt="Smart Kitchenette & Pure Vegetarian Dining at Naari Home Stay"
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            style={{ objectFit: 'cover' }}
                            quality={90}
                        />
                    </div>
                    <div className="spotlight-content">
                        <span className="section-label">Pure Vegetarian Gastronomy</span>
                        <h2>Wholesome Braj Dining</h2>
                        <p>
                            Reflecting the sacred ethos of Mathura, we serve 100% pure vegetarian home-style meals, refreshing beverages, and patisserie treats—plus dedicated kitchenettes in our Apartment and Family suites. <strong>Onion &amp; Garlic Free (Satvik)</strong> preparation is available on prior request.
                        </p>
                        <ul>
                            <li><i className="fas fa-check-circle"></i> 100% Pure Vegetarian Foods &amp; Naari Patisserie</li>
                            <li><i className="fas fa-check-circle"></i> Onion &amp; Garlic Free (Satvik) Meals on Request</li>
                            <li><i className="fas fa-check-circle"></i> 24-Hour Room Service &amp; In-Suite Kitchenettes</li>
                        </ul>
                        <div style={{ marginTop: '24px' }}>
                            <a href="/menu" className="btn-gold-luxury">
                                View Kitchen Menu
                            </a>
                        </div>
                    </div>
                </RevealWrapper>

                {/* 4. Support & Security Spotlight (Reversed) */}
                <RevealWrapper as="section" className="spotlight-section reverse">
                    <div className="spotlight-image hover-lift" style={{ borderRadius: '6px', overflow: 'hidden' }}>
                        <Image
                            src={PROPERTY_MEDIA.images.exterior?.[1]?.src}
                            alt="Safe & Secure Homestay in Dampier Nagar Mathura"
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            style={{ objectFit: 'cover' }}
                            quality={90}
                        />
                    </div>
                    <div className="spotlight-content">
                        <span className="section-label">Guest Support</span>
                        <h2>Safety &amp; Seamless Travel</h2>
                        <p>
                            Your peace of mind is our priority. From arrival at Mathura Junction to your guided temple tours, our comprehensive support systems ensure a worry-free stay.
                        </p>
                        <ul>
                            <li><i className="fas fa-check-circle"></i> Travel Desk (Rail &amp; Bus Reservations, Taxis &amp; Guides)</li>
                            <li><i className="fas fa-check-circle"></i> 24/7 Security, CCTV Surveillance &amp; Fire Safety</li>
                            <li><i className="fas fa-check-circle"></i> Safe Car Parking, Laundry &amp; 24h Doctor on Call</li>
                        </ul>
                    </div>
                </RevealWrapper>

                {/* 5. Curated Tours */}
                <RevealWrapper as="section" style={{ marginTop: '72px', marginBottom: '88px', borderTop: '1px solid var(--border)', paddingTop: '72px' }}>
                    <div style={{ textAlign: 'center', marginBottom: '52px' }}>
                        <span className="section-label" style={{ color: 'var(--indigo)' }}>Travel Desk</span>
                        <h2 className="vivanta-display">
                            <span style={{ color: 'var(--indigo-soft)' }}>CURATED SPIRITUAL </span>
                            <span style={{ color: 'var(--indigo)' }}>TOURS</span>
                        </h2>
                        <p style={{ maxWidth: '620px', margin: '12px auto 0', color: 'var(--muted)' }}>
                            Our in-house travel desk arranges private taxis, guided darshan itineraries, and rail/bus bookings across Mathura and Braj Bhoomi.
                        </p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '28px' }}>
                        <div className="hover-lift" style={{ background: 'var(--ivory)', padding: '36px', borderRadius: '4px', textAlign: 'center', border: '1px solid var(--border)' }}>
                            <i className="fas fa-gopuram" style={{ fontSize: '2.2rem', color: 'var(--gold)', marginBottom: '18px' }}></i>
                            <h3 style={{ fontFamily: 'var(--serif)', fontSize: '1.5rem', marginBottom: '12px' }}>Mathura &amp; Vrindavan Darshan</h3>
                            <p style={{ color: 'var(--muted)', fontSize: '0.94rem' }}>Guided visits to Shri Krishna Janmabhoomi, Vishram Ghat, Banke Bihari, ISKCON, and Prem Mandir.</p>
                        </div>
                        <div className="hover-lift" style={{ background: 'var(--ivory)', padding: '36px', borderRadius: '4px', textAlign: 'center', border: '1px solid var(--border)' }}>
                            <i className="fas fa-mountain" style={{ fontSize: '2.2rem', color: 'var(--gold)', marginBottom: '18px' }}></i>
                            <h3 style={{ fontFamily: 'var(--serif)', fontSize: '1.5rem', marginBottom: '12px' }}>Govardhan Parikrama</h3>
                            <p style={{ color: 'var(--muted)', fontSize: '0.94rem' }}>Complete transport and guide arrangements for the sacred 21km Govardhan Hill Parikrama.</p>
                        </div>
                        <div className="hover-lift" style={{ background: 'var(--ivory)', padding: '36px', borderRadius: '4px', textAlign: 'center', border: '1px solid var(--border)' }}>
                            <i className="fas fa-car" style={{ fontSize: '2.2rem', color: 'var(--gold)', marginBottom: '18px' }}></i>
                            <h3 style={{ fontFamily: 'var(--serif)', fontSize: '1.5rem', marginBottom: '12px' }}>Braj Circuit Itineraries</h3>
                            <p style={{ color: 'var(--muted)', fontSize: '0.94rem' }}>Custom taxi tours to Gokul, Nandgaon, Barsana, and Agra tailored to your family&apos;s schedule.</p>
                        </div>
                    </div>
                </RevealWrapper>

                {/* 6. Spaces & Services */}
                <RevealWrapper as="section" className="premium-venues-section" style={{ marginBottom: '88px', padding: '56px 32px', background: 'var(--indigo-deep)', color: 'white', borderRadius: '6px' }}>
                    <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                        <span className="section-label" style={{ color: 'var(--gold-light)' }}>At Your Service</span>
                        <h2 className="display-title-large" style={{ color: 'white' }}>Spaces &amp; <i>Hospitality</i></h2>
                        <p style={{ maxWidth: '600px', margin: '10px auto 0', color: '#bbb' }}>
                            Thoughtful spaces and round-the-clock services crafted to make Naari Home Stay feel like your serene home in Mathura.
                        </p>
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', justifyContent: 'center' }}>
                        {spaces.map((venue) => (
                            <div key={venue} className="hover-lift" style={{ background: '#1e1e1e', border: '1px solid #333', padding: '14px 28px', borderRadius: '30px', color: '#fff', fontSize: '0.85rem', letterSpacing: '1.5px', textTransform: 'uppercase' }}>
                                {venue}
                            </div>
                        ))}
                    </div>
                </RevealWrapper>
            </div>
        </main>
    );
}
