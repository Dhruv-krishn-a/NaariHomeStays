"use client";
import React from 'react';
import Image from 'next/image';
import RevealWrapper from '@/components/RevealWrapper';
import './amenities.css';

export default function Amenities() {
    return (
        <main className="secondary-page">
            {/* 1. Hero Banner */}
            <RevealWrapper as="section" className="amenities-hero">
                <Image src="/images/header-front.jpg" alt="Luxury Amenities" fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" style={{ objectFit: 'cover', opacity: 0.6 }} priority />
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
                        <Image src="/images/banner-brij.jpg" alt="Premium Dining" fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" style={{ objectFit: 'cover' }} />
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
                        <Image src="/images/front-pics-1.jpg" alt="Secure & Safe" fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" style={{ objectFit: 'cover' }} />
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

                {/* 5. Curated Tours */}
                <RevealWrapper as="section" style={{ marginTop: '80px', marginBottom: '100px', borderTop: '1px solid #eee', paddingTop: '80px' }}>
                    <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                        <span className="section-label">Travel Desk</span>
                        <h2 className="display-title-large" style={{ fontSize: '3rem' }}>Curated Spiritual <i>Tours</i></h2>
                        <p style={{ maxWidth: '600px', margin: '0 auto', color: '#666' }}>Our dedicated travel desk organizes seamless, enriching experiences across Braj Bhoomi so you can focus entirely on your spiritual journey.</p>
                    </div>
                    
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px' }}>
                        <div className="hover-lift" style={{ background: '#F9F7F3', padding: '40px', borderRadius: '4px', textAlign: 'center' }}>
                            <i className="fas fa-map-marked-alt" style={{ fontSize: '2.5rem', color: 'var(--gold)', marginBottom: '20px' }}></i>
                            <h3 style={{ fontFamily: 'var(--serif)', fontSize: '1.5rem', marginBottom: '15px' }}>Vrindavan Darshan</h3>
                            <p style={{ color: '#555', fontSize: '0.9rem' }}>Guided visits to Banke Bihari, ISKCON, Prem Mandir, and other prominent temples with arranged transport.</p>
                        </div>
                        <div className="hover-lift" style={{ background: '#F9F7F3', padding: '40px', borderRadius: '4px', textAlign: 'center' }}>
                            <i className="fas fa-mountain" style={{ fontSize: '2.5rem', color: 'var(--gold)', marginBottom: '20px' }}></i>
                            <h3 style={{ fontFamily: 'var(--serif)', fontSize: '1.5rem', marginBottom: '15px' }}>Govardhan Parikrama</h3>
                            <p style={{ color: '#555', fontSize: '0.9rem' }}>Complete assistance and transport arrangements for the sacred 21km Govardhan Hill Parikrama.</p>
                        </div>
                        <div className="hover-lift" style={{ background: '#F9F7F3', padding: '40px', borderRadius: '4px', textAlign: 'center' }}>
                            <i className="fas fa-car" style={{ fontSize: '2.5rem', color: 'var(--gold)', marginBottom: '20px' }}></i>
                            <h3 style={{ fontFamily: 'var(--serif)', fontSize: '1.5rem', marginBottom: '15px' }}>Custom Itineraries</h3>
                            <p style={{ color: '#555', fontSize: '0.9rem' }}>From Gokul to Barsana, our travel desk creates custom taxi itineraries tailored to your schedule.</p>
                        </div>
                    </div>
                </RevealWrapper>

                {/* New: Premium Venues & Lounges */}
                <RevealWrapper as="section" className="premium-venues-section" style={{ marginTop: '0px', marginBottom: '100px', padding: '60px', background: '#111', color: 'white', borderRadius: '4px' }}>
                    <div style={{ textAlign: 'center', marginBottom: '50px' }}>
                        <span className="section-label" style={{ color: 'var(--gold)' }}>Exclusive Spaces</span>
                        <h2 className="display-title-large" style={{ color: 'white' }}>Venues & <i>Lounges</i></h2>
                        <p style={{ maxWidth: '600px', margin: '0 auto', color: '#aaa' }}>Experience luxury in every corner. We offer an exclusive collection of venues designed for relaxation, meetings, and memorable evenings.</p>
                    </div>
                    
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', justifyContent: 'center' }}>
                        {['Naari Patisserie', 'The Writers Bar', 'Long Bar', 'Pool Bar', 'The Trellis Room', 'The Marble Room', 'The Tea Room', 'Belvedere'].map((venue, i) => (
                            <div key={i} className="hover-lift" style={{ background: '#222', border: '1px solid #333', padding: '15px 30px', borderRadius: '30px', color: '#fff', fontSize: '0.9rem', letterSpacing: '1px', textTransform: 'uppercase' }}>
                                {venue}
                            </div>
                        ))}
                    </div>
                </RevealWrapper>
            </div>
        </main>
    );
}
