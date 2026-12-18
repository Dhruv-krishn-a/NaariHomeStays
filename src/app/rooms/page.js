"use client";
import React, { useState, useEffect } from 'react';
import RevealWrapper from '@/components/RevealWrapper';
import RoomCard from '@/components/RoomCard';
import { ROOMS } from '@/data/rooms';

export default function Rooms() {
    const [checkin, setCheckin] = useState('');
    const [checkout, setCheckout] = useState('');
    const [todayStr, setTodayStr] = useState('');

    useEffect(() => {
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        const fmt = (d) => {
            const offset = d.getTimezoneOffset() * 60000;
            return new Date(d.getTime() - offset).toISOString().split('T')[0];
        };
        const t = fmt(today);
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setTodayStr(t);
        setCheckin(t);
        setCheckout(fmt(tomorrow));
    }, []);

    return (
        <main className="secondary-page rooms-page">
            <section className="rooms-page-hero">
                <div className="rooms-page-hero-copy">
                    <span className="section-label">Naari Home Stay • Dampier Nagar</span>
                    <h1><span>Rooms &amp; </span><em>Suites</em></h1>
                    <p>Seven quiet ways to stay in Mathura—shaped by warm light, generous comfort, and the spirit of Braj.</p>
                    <a href="#room-collection" className="btn-gold-luxury">Explore the collection <i className="fas fa-arrow-down" /></a>
                </div>
                <div className="rooms-page-hero-orbit" aria-hidden="true"><span /><span /><span /></div>
            </section>
            <RevealWrapper as="section" className="section-luxury container">
                <div style={{ textAlign: 'center', marginBottom: '48px' }}>
                    <span className="section-label">Accommodations</span>
                    <h1 className="vivanta-display" style={{ marginBottom: '12px' }}>
                        <span style={{ color: 'var(--indigo-soft)' }}>ROOMS &amp; </span>
                        <span style={{ color: 'var(--indigo)' }}>SUITES</span>
                    </h1>
                    <p style={{ maxWidth: '720px', margin: '12px auto 0', color: 'var(--muted)', fontSize: '1.05rem' }}>
                        Explore our 7 thoughtfully appointed rooms and suites in Dampier Nagar, Mathura. Select your travel dates below to check live availability and rates directly on our reservation desk.
                    </p>
                </div>

                {/* Stay Dates Selector synced with Asiatech Booking */}
                <div
                    className="rooms-date-panel"
                    style={{
                        background: 'var(--dark)',
                        color: '#fff',
                        padding: '24px 32px',
                        borderRadius: '6px',
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '24px',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: '48px',
                        border: '1px solid rgba(184,151,88,0.3)',
                    }}
                >
                    <div style={{ flex: '1 1 200px' }}>
                        <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--gold-light)', display: 'block', marginBottom: '4px' }}>
                            Select Your Dates
                        </span>
                        <p style={{ fontSize: '0.9rem', color: '#ccc', margin: 0 }}>
                            Dates chosen here are automatically passed to Asiatech when you click Check Rates & Book.
                        </p>
                    </div>
                    <div className="booking-item" style={{ flex: '1 1 180px' }}>
                        <label htmlFor="rooms-checkin">Check-In</label>
                        <input
                            id="rooms-checkin"
                            type="date"
                            value={checkin}
                            min={todayStr}
                            onChange={(e) => {
                                setCheckin(e.target.value);
                                if (checkout && e.target.value > checkout) setCheckout(e.target.value);
                            }}
                            onClick={(e) => { try { if (e.target.showPicker) e.target.showPicker(); } catch (_) {} }}
                        />
                    </div>
                    <div className="booking-item" style={{ flex: '1 1 180px' }}>
                        <label htmlFor="rooms-checkout">Check-Out</label>
                        <input
                            id="rooms-checkout"
                            type="date"
                            value={checkout}
                            min={checkin || todayStr}
                            onChange={(e) => setCheckout(e.target.value)}
                            onClick={(e) => { try { if (e.target.showPicker) e.target.showPicker(); } catch (_) {} }}
                        />
                    </div>
                </div>

                {/* 7 Rooms Editorial Showcase (Alternating Layout, Click-to-Enlarge) */}
                <div id="room-collection" className="rooms-editorial-stack">
                    {ROOMS.map((room, idx) => (
                        <RoomCard
                            key={room.slug}
                            room={room}
                            index={idx}
                            checkin={checkin}
                            checkout={checkout}
                        />
                    ))}
                </div>

                {/* Global Room Facilities */}
                <div style={{ marginTop: '96px', borderTop: '1px solid var(--border)', paddingTop: '72px' }}>
                    <div style={{ textAlign: 'center', marginBottom: '48px' }}>
                        <span className="section-label">In-Room Comfort</span>
                        <h2 className="display-title-large">Standard <i>Facilities</i></h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
                        <ul style={{ listStyle: 'none', color: '#555', fontSize: '1rem', lineHeight: '2.4' }}>
                            <li><i className="fas fa-check-circle" style={{ color: 'var(--gold)', marginRight: '10px' }}></i> King, Queen & Twin Bed Configurations</li>
                            <li><i className="fas fa-check-circle" style={{ color: 'var(--gold)', marginRight: '10px' }}></i> En-Suite Modern Bathrooms</li>
                            <li><i className="fas fa-check-circle" style={{ color: 'var(--gold)', marginRight: '10px' }}></i> Air-Conditioned Rooms with 24h Backup</li>
                        </ul>
                        <ul style={{ listStyle: 'none', color: '#555', fontSize: '1rem', lineHeight: '2.4' }}>
                            <li><i className="fas fa-check-circle" style={{ color: 'var(--gold)', marginRight: '10px' }}></i> 24-Hour Room Service</li>
                            <li><i className="fas fa-check-circle" style={{ color: 'var(--gold)', marginRight: '10px' }}></i> Flat-Screen Cable & Smart TVs</li>
                            <li><i className="fas fa-check-circle" style={{ color: 'var(--gold)', marginRight: '10px' }}></i> Safe On-Site Car Parking</li>
                        </ul>
                        <ul style={{ listStyle: 'none', color: '#555', fontSize: '1rem', lineHeight: '2.4' }}>
                            <li><i className="fas fa-check-circle" style={{ color: 'var(--gold)', marginRight: '10px' }}></i> Fire Safety & CCTV Security</li>
                            <li><i className="fas fa-check-circle" style={{ color: 'var(--gold)', marginRight: '10px' }}></i> Complimentary High-Speed Wi-Fi</li>
                            <li><i className="fas fa-check-circle" style={{ color: 'var(--gold)', marginRight: '10px' }}></i> Central Mathura Location (2 Min to Station)</li>
                        </ul>
                    </div>
                </div>

                {/* House Policies */}
                <div style={{ marginTop: '88px', borderTop: '1px solid var(--border)', paddingTop: '72px' }}>
                    <div className="grid-2">
                        <div>
                            <span className="section-label">House Guidelines</span>
                            <h2 style={{ fontFamily: 'var(--serif)', fontSize: '2.5rem', marginBottom: '16px' }}>Stay Policies</h2>
                            <p style={{ color: 'var(--muted)', lineHeight: 1.7 }}>
                                We strive to maintain a peaceful, family-friendly, and spiritually serene environment for every guest visiting Mathura.
                            </p>
                        </div>
                        <div className="policy-grid-2col">
                            <div>
                                <h3 style={{ fontFamily: 'var(--serif)', fontSize: '1.4rem', marginBottom: '8px', color: 'var(--gold)' }}>Check-In</h3>
                                <p style={{ fontSize: '1.2rem', fontWeight: 700 }}>12:00 PM</p>
                            </div>
                            <div>
                                <h3 style={{ fontFamily: 'var(--serif)', fontSize: '1.4rem', marginBottom: '8px', color: 'var(--gold)' }}>Check-Out</h3>
                                <p style={{ fontSize: '1.2rem', fontWeight: 700 }}>11:00 AM</p>
                            </div>
                            <div style={{ gridColumn: '1 / -1', marginTop: '8px' }}>
                                <ul style={{ listStyle: 'none', color: '#555', fontSize: '0.95rem' }}>
                                    <li style={{ marginBottom: '10px' }}>
                                        <i className="fas fa-check" style={{ color: 'var(--gold)', marginRight: '10px' }}></i>
                                        Valid government-issued photo ID required for all guests upon arrival.
                                    </li>
                                    <li>
                                        <i className="fas fa-check" style={{ color: 'var(--gold)', marginRight: '10px' }}></i>
                                        100% pure vegetarian premises (Onion &amp; Garlic Free Satvik meals available on prior request).
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </RevealWrapper>
        </main>
    );
}
