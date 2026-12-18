"use client";
import React, { useState } from 'react';
import RevealWrapper from '@/components/RevealWrapper';
import { PROPERTY_INFO } from '@/data/rooms';

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '', email: '', phone: '', state: '', city: '', date: '', members: '', message: ''
    });

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = (e) => {
        e.preventDefault();
        const { name, email, phone, state, city, date, members, message } = formData;
        const text = `*New Booking Inquiry - Naari Home Stay*\n\n*Name:* ${name}\n*Email:* ${email}\n*Phone:* ${phone}\n*State:* ${state}\n*City:* ${city}\n*Check-in Date:* ${date}\n*Members:* ${members}\n*Message:* ${message}`;
        window.open(`https://wa.me/919359923689?text=${encodeURIComponent(text)}`, '_blank');
    };

    const inputStyle = {
        width: '100%',
        padding: '14px 0',
        border: 'none',
        borderBottom: '1px solid #ddd',
        background: 'transparent',
        outline: 'none',
        marginBottom: '20px',
        fontFamily: 'var(--sans)',
        fontSize: '0.95rem',
    };

    return (
        <main className="secondary-page">
            <RevealWrapper as="section" className="section-luxury container">
                <div style={{ textAlign: 'center', marginBottom: '64px' }}>
                    <span className="section-label" style={{ color: 'var(--indigo)' }}>Connect With Us</span>
                    <h1 className="vivanta-display">
                        <span style={{ color: 'var(--indigo-soft)' }}>CONTACT </span>
                        <span style={{ color: 'var(--indigo)' }}>NAARI HOME STAY</span>
                    </h1>
                </div>

                <div className="grid-2" style={{ alignItems: 'flex-start' }}>
                    <div>
                        <h2 style={{ fontFamily: 'var(--serif)', fontSize: '2.2rem', marginBottom: '16px' }}>Get In Touch</h2>
                        <p style={{ marginBottom: '36px', lineHeight: '1.7', color: 'var(--muted)' }}>
                            For direct room inquiries, group bookings, or Mathura &amp; Vrindavan tour packages, reach out to our 24/7 hospitality desk.
                        </p>

                        <div style={{ marginBottom: '26px' }}>
                            <h3 style={{ color: 'var(--gold)', textTransform: 'uppercase', fontSize: '0.72rem', letterSpacing: '2px', marginBottom: '6px' }}>Email</h3>
                            <p><a href={`mailto:${PROPERTY_INFO.email}`}>{PROPERTY_INFO.email}</a></p>
                        </div>
                        <div style={{ marginBottom: '26px' }}>
                            <h3 style={{ color: 'var(--gold)', textTransform: 'uppercase', fontSize: '0.72rem', letterSpacing: '2px', marginBottom: '6px' }}>Phone &amp; WhatsApp</h3>
                            <p>
                                <a href={`tel:${PROPERTY_INFO.phonePrimary}`}>{PROPERTY_INFO.phonePrimary}</a>,{' '}
                                <a href={`tel:${PROPERTY_INFO.phoneSecondary}`}>{PROPERTY_INFO.phoneSecondary}</a>
                            </p>
                        </div>
                        <div style={{ marginBottom: '36px' }}>
                            <h3 style={{ color: 'var(--gold)', textTransform: 'uppercase', fontSize: '0.72rem', letterSpacing: '2px', marginBottom: '6px' }}>Address</h3>
                            <p style={{ lineHeight: '1.7' }}>
                                {PROPERTY_INFO.addressLine1},<br />
                                {PROPERTY_INFO.addressLine2},<br />
                                {PROPERTY_INFO.city}, {PROPERTY_INFO.state} - {PROPERTY_INFO.postalCode}
                            </p>
                        </div>
                        <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                            <a
                                href="https://wa.me/919359923689"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-gold-luxury"
                                style={{ background: '#128C7E', borderColor: '#128C7E', color: '#ffffff' }}
                            >
                                <i className="fab fa-whatsapp"></i> Chat on WhatsApp
                            </a>
                            <a
                                href={PROPERTY_INFO.mapsUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-outline-luxury"
                            >
                                Google Maps
                            </a>
                        </div>
                    </div>

                    <div className="box-padding-luxury" style={{ background: '#fff', borderRadius: '8px', border: '1px solid var(--border)', boxShadow: '0 20px 40px rgba(0,0,0,0.05)' }}>
                        <form onSubmit={handleSubmit}>
                            <h3 style={{ fontFamily: 'var(--serif)', fontSize: '1.6rem', marginBottom: '24px' }}>Send an Inquiry</h3>

                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px' }}>
                                <input type="text" name="name" placeholder="Full Name *" required style={inputStyle} onChange={handleChange} />
                                <input type="email" name="email" placeholder="Email Address *" required style={inputStyle} onChange={handleChange} />
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px' }}>
                                <input type="tel" name="phone" placeholder="Phone Number *" required style={inputStyle} onChange={handleChange} />
                                <input type="number" name="members" placeholder="No. of Guests" style={inputStyle} onChange={handleChange} />
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px' }}>
                                <input type="text" name="city" placeholder="City" style={inputStyle} onChange={handleChange} />
                                <input type="text" name="state" placeholder="State" style={inputStyle} onChange={handleChange} />
                            </div>

                            <label htmlFor="contact-date" style={{ fontSize: '0.75rem', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>
                                Preferred Check-in Date
                            </label>
                            <input id="contact-date" type="date" name="date" style={inputStyle} onChange={handleChange} />

                            <textarea name="message" placeholder="How can we assist you? (Room preference, temple tour, pickup) *" required style={{ ...inputStyle, height: '90px', resize: 'none' }} onChange={handleChange}></textarea>

                            <button type="submit" className="btn-gold-luxury" style={{ width: '100%', marginTop: '8px' }}>
                                Send via WhatsApp
                            </button>
                        </form>
                    </div>
                </div>
            </RevealWrapper>
        </main>
    );
}
