"use client";
import React from 'react';
import Image from 'next/image';
import RevealWrapper from '@/components/RevealWrapper';

export default function Rooms() {
    return (
        <main className="secondary-page">
            <RevealWrapper as="section" className="section-luxury container">
                <div style={{ textAlign: 'center', marginBottom: '100px' }}>
                    <span className="section-label">Accommodations</span>
                    <h1 className="display-title-large">Rooms & <i>Suites</i></h1>
                    <p style={{ maxWidth: '700px', margin: '0 auto', color: '#666' }}>Explore our 6 articulately designed rooms with best-class amenities at affordable prices.</p>
                </div>

                <div className="room-grid-luxury">
                    {/* Room 1 */}
                    <div className="room-card-l hover-lift">
                        <div className="image-frame-standard">
                            <Image src="/images/king-size.jpg" alt="King Size" fill style={{ objectFit: 'cover' }} />
                        </div>
                        <div className="content" style={{ marginTop: '20px' }}>
                            <h3 style={{ fontFamily: 'var(--serif)', fontSize: '2rem', marginBottom: '10px' }}>King 1 Size (AC)</h3>
                            <p style={{ color: '#666', marginBottom: '15px' }}>Deluxe Ac Bedroom – A room with King Size Bed May be Occupied one and more Person. Offers best-class amenities to make your stay comfortable.</p>
                            <div style={{ marginBottom: '20px', fontFamily: 'var(--serif)', fontSize: '1.2rem' }}>
                                <del>₹4,500</del> <strong>₹3,200/night</strong>
                            </div>
                            <a href="https://bookings.asiatech.in/?page=8596&type=website" target="_blank" rel="noopener noreferrer" className="btn-gold-luxury">Book This Room</a>
                        </div>
                    </div>
                    {/* Room 2 */}
                    <div className="room-card-l hover-lift">
                        <div className="image-frame-standard">
                            <Image src="/images/family-suite-interconnected-king-deluxe-bedroom.jpg" alt="Family Suite" fill style={{ objectFit: 'cover' }} />
                        </div>
                        <div className="content" style={{ marginTop: '20px' }}>
                            <h3 style={{ fontFamily: 'var(--serif)', fontSize: '2rem', marginBottom: '10px' }}>Family Suite Room</h3>
                            <p style={{ color: '#666', marginBottom: '15px' }}>Family Suite Room with connecting 2 king deluxe rooms. Perfect for families looking for space and <strong>warmth & togetherness</strong> in Mathura.</p>
                            <div style={{ marginBottom: '20px', fontFamily: 'var(--serif)', fontSize: '1.2rem' }}>
                                <del>₹8,000</del> <strong>₹6,500/night</strong>
                            </div>
                            <a href="https://bookings.asiatech.in/?page=8596&type=website" target="_blank" rel="noopener noreferrer" className="btn-gold-luxury">Book This Room</a>
                        </div>
                    </div>
                    {/* Room 3 */}
                    <div className="room-card-l hover-lift">
                        <div className="image-frame-standard">
                            <Image src="/images/couple-deluxe-bedroom.jpg" alt="Couples Deluxe" fill style={{ objectFit: 'cover' }} />
                        </div>
                        <div className="content" style={{ marginTop: '20px' }}>
                            <h3 style={{ fontFamily: 'var(--serif)', fontSize: '2rem', marginBottom: '10px' }}>Couples Deluxe</h3>
                            <p style={{ color: '#666', marginBottom: '15px' }}>A room with Round Big Ring Sized Bed for Couple & 1 more Baby. Designed for a memorable <strong>romantic getaway</strong>.</p>
                            <div style={{ marginBottom: '20px', fontFamily: 'var(--serif)', fontSize: '1.2rem' }}>
                                <del>₹5,000</del> <strong>₹3,800/night</strong>
                            </div>
                            <a href="https://bookings.asiatech.in/?page=8596&type=website" target="_blank" rel="noopener noreferrer" className="btn-gold-luxury">Book This Room</a>
                        </div>
                    </div>
                     {/* Room 4 */}
                     <div className="room-card-l hover-lift">
                        <div className="image-frame-standard">
                            <Image src="/images/twin-bed.jpg" alt="Twin Bed" fill style={{ objectFit: 'cover' }} />
                        </div>
                        <div className="content" style={{ marginTop: '20px' }}>
                            <h3 style={{ fontFamily: 'var(--serif)', fontSize: '2rem', marginBottom: '10px' }}>Twin Bed Room</h3>
                            <p style={{ color: '#666', marginBottom: '15px' }}>Comfortable twin bed accommodation, ideal for spiritual groups and friends seeking a shared spiritual journey.</p>
                            <div style={{ marginBottom: '20px', fontFamily: 'var(--serif)', fontSize: '1.2rem' }}>
                                <del>₹3,500</del> <strong>₹2,500/night</strong>
                            </div>
                            <a href="https://bookings.asiatech.in/?page=8596&type=website" target="_blank" rel="noopener noreferrer" className="btn-gold-luxury">Book This Room</a>
                        </div>
                    </div>
                </div>
            </RevealWrapper>
        </main>
    );
}
