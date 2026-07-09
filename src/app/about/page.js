"use client";
import React from 'react';
import Image from 'next/image';
import RevealWrapper from '@/components/RevealWrapper';
import './about.css';

export default function About() {
    return (
        <main className="secondary-page about-page" style={{ paddingTop: 0 }}>
            {/* 1. Hero Banner */}
            <RevealWrapper as="section" className="about-hero">
                <Image src="/images/banner-brij.jpg" alt="Mathura Heritage" fill style={{ objectFit: 'cover', opacity: 0.6 }} priority />
                <div className="about-hero-content">
                    <span style={{ letterSpacing: '5px', textTransform: 'uppercase', fontSize: '0.75rem', fontWeight: 700, color: 'var(--gold)' }}>Welcome To Our Hotel</span>
                    <h1>Our Story</h1>
                </div>
            </RevealWrapper>

            {/* 2. The Narrative */}
            <RevealWrapper as="section" className="container">
                <div className="grid-2">
                    <div className="story-text-content">
                        <span className="section-label">A New Name in Hospitality</span>
                        <h2 className="display-title-large" style={{ fontSize: '3rem', margin: '15px 0' }}>Timeless Grace & New-Age Convenience</h2>
                        <p style={{ marginBottom: '15px', color: '#555', fontSize: '1.1rem' }}>Ours is a full-service premium <strong>Home Stay Service in Mathura City</strong> that combines timeless grace and new-age convenience, making it the choicest Home Stay for modern travellers.</p>
                        <p style={{ marginBottom: '15px', color: '#555', fontSize: '1.1rem' }}>Our goal of providing the best Home Staying experience to our guests is what drives every aspect of our property, including articulately designed rooms, dedicated services, the highest standards of hygiene and sanitation, and <strong>exquisite food</strong>.</p>
                        <p style={{ color: '#555', fontSize: '1.1rem' }}>A new name in hospitality, Naari Home Stay offers 6 rooms in a class of its own luxury. We pride ourselves in offering great hospitality where all rooms are well-furnished and equipped with everything you need for a memorable stay.</p>
                    </div>
                    <div className="reveal-frame hover-lift image-frame-tall">
                        <Image src="/images/family-vacation-suite.jpg" alt="Luxury Hospitality" fill style={{ objectFit: 'cover' }} />
                    </div>
                </div>
            </RevealWrapper>

            {/* 3. Core Values Grid */}
            <RevealWrapper as="section" className="container" style={{ padding: '80px 40px' }}>
                <div className="about-features" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '40px' }}>
                    <div className="feature-box hover-lift" style={{ background: '#f9f9f9', padding: '40px', borderRadius: '4px', textAlign: 'center' }}>
                        <i className="fas fa-bed" style={{ fontSize: '2.5rem', color: 'var(--gold)', marginBottom: '20px' }}></i>
                        <h3 style={{ fontFamily: 'var(--serif)', fontSize: '1.8rem', marginBottom: '15px' }}>Unmatched Comfort</h3>
                        <p style={{ color: '#666' }}>Equipped with comfortable beds, clean linens, air conditioning, and flat-screen televisions to ensure you relax in absolute comfort after a long day.</p>
                    </div>
                    <div className="feature-box hover-lift" style={{ background: '#f9f9f9', padding: '40px', borderRadius: '4px', textAlign: 'center' }}>
                        <i className="fas fa-train" style={{ fontSize: '2.5rem', color: 'var(--gold)', marginBottom: '20px' }}></i>
                        <h3 style={{ fontFamily: 'var(--serif)', fontSize: '1.8rem', marginBottom: '15px' }}>Seamless Transitions</h3>
                        <p style={{ color: '#666' }}>Strategically located near the railway station with 24/7 access to public transport right at your doorstep for a hassle-free travel experience.</p>
                    </div>
                    <div className="feature-box hover-lift" style={{ background: '#f9f9f9', padding: '40px', borderRadius: '4px', textAlign: 'center' }}>
                        <i className="fas fa-om" style={{ fontSize: '2.5rem', color: 'var(--gold)', marginBottom: '20px' }}></i>
                        <h3 style={{ fontFamily: 'var(--serif)', fontSize: '1.8rem', marginBottom: '15px' }}>Spiritual Serenity</h3>
                        <p style={{ color: '#666' }}>Situated in close proximity to the divine allure of the mandir. Immerse yourself in the spiritual ambiance and retreat to the tranquility of our welcoming abode.</p>
                    </div>
                </div>
            </RevealWrapper>

            {/* 4. Location Context */}
            <RevealWrapper as="section" className="container" style={{ paddingBottom: '100px' }}>
                <div className="grid-2">
                    <div className="reveal-frame hover-lift image-frame-standard">
                        <Image src="/images/mathura.jpg" alt="Mathura City" fill style={{ objectFit: 'cover' }} />
                    </div>
                    <div className="story-text-content">
                        <h2 className="display-title-large" style={{ fontSize: '2.5rem', marginBottom: '25px' }}>The Heart of the City</h2>
                        <p style={{ marginBottom: '15px', color: '#555', fontSize: '1.1rem' }}>Experience the charm of Naari Home Stay, ideally nestled in the heart of Mathura city. Our centrally located haven offers convenient access to key attractions, ensuring you make the most of your stay while enjoying the warmth of a home away from home.</p>
                        <p style={{ color: '#555', fontSize: '1.1rem' }}>Explore the city with ease and return to the comfort of Naari, where hospitality meets <strong>absolute convenience</strong>.</p>
                    </div>
                </div>
            </RevealWrapper>

            {/* 6. Call to Action */}
            <RevealWrapper as="section" className="about-cta" style={{ textAlign: 'center', background: '#111', color: 'white', padding: '100px 20px', borderRadius: '8px', margin: '0 40px 100px' }}>
                <h2 style={{ fontFamily: 'var(--serif)', fontSize: '3rem', marginBottom: '20px' }}>Ready to experience Naari?</h2>
                <p style={{ color: '#aaa', marginBottom: '40px', fontSize: '1.1rem', maxWidth: '600px', marginLeft: 'auto', marginRight: 'auto' }}>Book your stay directly with us to ensure the best rates and a flawless spiritual retreat in Mathura.</p>
                <a href="https://bookings.asiatech.in/?page=8596&type=website" target="_blank" rel="noopener noreferrer" className="btn-gold-luxury" style={{ border: 'none' }}>Reserve Your Suite</a>
            </RevealWrapper>
        </main>
    );
}
