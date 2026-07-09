"use client";
import React from 'react';
import Image from 'next/image';
import RevealWrapper from '@/components/RevealWrapper';
import './amenities.css';

export default function Amenities() {
    return (
        <main className="secondary-page" style={{ paddingTop: 0 }}>
            {/* 1. Hero Banner */}
            <RevealWrapper as="section" className="amenities-hero">
                <Image src="/images/header-front.jpg" alt="Luxury Amenities" fill style={{ objectFit: 'cover', opacity: 0.6 }} priority />
                <div className="amenities-hero-content">
                    <span style={{ letterSpacing: '5px', textTransform: 'uppercase', fontSize: '0.75rem', fontWeight: 700, color: 'var(--gold)' }}>The Property</span>
                    <h1>World-Class Facilities</h1>
                </div>
            </RevealWrapper>

            <div className="container">
                {/* 2. Core Premium Features Grid */}
                <RevealWrapper as="div" className="premium-feature-grid">
                    <div className="premium-feature-card hover-lift">
                        <i className="fas fa-snowflake"></i>
                        <h3>Climate Control</h3>
                        <p>Luxury AC Rooms with 24 Hrs Power Backup ensuring <strong>absolute comfort</strong> in any weather.</p>
                    </div>
                    <div className="premium-feature-card hover-lift">
                        <i className="fas fa-wifi"></i>
                        <h3>Connectivity</h3>
                        <p>Complimentary high-speed Wireless Internet (WiFi) access available in all guest rooms.</p>
                    </div>
                    <div className="premium-feature-card hover-lift">
                        <i className="fas fa-tv"></i>
                        <h3>Entertainment</h3>
                        <p>Every room is equipped with comprehensive Satellite TV (Cable TV) for your leisure.</p>
                    </div>
                </RevealWrapper>

                {/* 3. Dining Spotlight */}
                <RevealWrapper as="section" className="spotlight-section">
                    <div className="spotlight-image hover-lift" style={{ borderRadius: '4px' }}>
                        <Image src="/images/naari-home-stay.jpg" alt="Pure Veg Dining" fill style={{ objectFit: 'cover' }} />
                    </div>
                    <div className="spotlight-content">
                        <span className="section-label">Gastronomy</span>
                        <h2>Exquisite Culinary Experiences</h2>
                        <p>We pride ourselves in offering great hospitality and exquisite food. Enjoy the convenience and taste of home with our dedicated dining services.</p>
                        <ul>
                            <li><i className="fas fa-check-circle"></i> Pure Veg. Foods & Patisserie</li>
                            <li><i className="fas fa-check-circle"></i> 24-hour Room Service</li>
                            <li><i className="fas fa-check-circle"></i> Smart Kitchen & Rasoi</li>
                        </ul>
                    </div>
                </RevealWrapper>

                {/* 4. Support & Security Spotlight (Reversed) */}
                <RevealWrapper as="section" className="spotlight-section reverse">
                    <div className="spotlight-image hover-lift" style={{ borderRadius: '4px' }}>
                        <Image src="/images/gallery/naari-home-stay-mathura-10.jpg" alt="Secure & Safe" fill style={{ objectFit: 'cover' }} />
                    </div>
                    <div className="spotlight-content">
                        <span className="section-label">Guest Support</span>
                        <h2>Safety & Seamless Travel</h2>
                        <p>Your peace of mind is our priority. From the moment you arrive until your departure, our comprehensive support systems ensure a flawless stay.</p>
                        <ul>
                            <li><i className="fas fa-check-circle"></i> Travel Desk & Tour Package Booking</li>
                            <li><i className="fas fa-check-circle"></i> CCTV Security & Safe On-site Parking</li>
                            <li><i className="fas fa-check-circle"></i> 24 Hrs. Doctor on Call</li>
                        </ul>
                    </div>
                </RevealWrapper>
            </div>
        </main>
    );
}
