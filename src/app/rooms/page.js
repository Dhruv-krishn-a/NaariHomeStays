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
                    <div className="room-card-new">
                        <div className="image-frame-standard">
                            <Image src="/images/king-size.jpg" alt="King Size" fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" style={{ objectFit: 'cover' }} />
                        </div>
                        <div className="content">
                            <h3 style={{ fontFamily: 'var(--serif)', fontSize: '2rem', marginBottom: '10px' }}>King 1 Size (AC)</h3>
                            <p style={{ color: '#666', marginBottom: '15px', lineHeight: '1.6' }}>Deluxe Ac Bedroom – A room with King Size Bed May be Occupied one and more Person. Offers best-class amenities to make your stay comfortable.</p>
                            <div style={{ marginBottom: '25px', fontFamily: 'var(--serif)', fontSize: '1.2rem', marginTop: 'auto' }}>
                                <del style={{ color: '#aaa', marginRight: '10px' }}>₹4,500</del> <strong style={{ color: 'var(--gold)', fontSize: '1.4rem' }}>₹3,200/night</strong>
                            </div>
                            <a href="https://bookings.asiatech.in/?page=8596&type=website" target="_blank" rel="noopener noreferrer" className="btn-gold-luxury" style={{ display: 'block', textAlign: 'center' }}>Book This Room</a>
                        </div>
                    </div>
                    {/* Room 2 */}
                    <div className="room-card-new">
                        <div className="image-frame-standard">
                            <Image src="/images/family-suite-interconnected-king-deluxe-bedroom.jpg" alt="Family Suite" fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" style={{ objectFit: 'cover' }} />
                        </div>
                        <div className="content">
                            <h3 style={{ fontFamily: 'var(--serif)', fontSize: '2rem', marginBottom: '10px' }}>Family Suite Room</h3>
                            <p style={{ color: '#666', marginBottom: '15px', lineHeight: '1.6' }}>Family Suite Room with connecting 2 king deluxe rooms. Perfect for families looking for space and <strong>warmth & togetherness</strong> in Mathura.</p>
                            <div style={{ marginBottom: '25px', fontFamily: 'var(--serif)', fontSize: '1.2rem', marginTop: 'auto' }}>
                                <del style={{ color: '#aaa', marginRight: '10px' }}>₹8,000</del> <strong style={{ color: 'var(--gold)', fontSize: '1.4rem' }}>₹6,500/night</strong>
                            </div>
                            <a href="https://bookings.asiatech.in/?page=8596&type=website" target="_blank" rel="noopener noreferrer" className="btn-gold-luxury" style={{ display: 'block', textAlign: 'center' }}>Book This Room</a>
                        </div>
                    </div>
                    {/* Room 3 */}
                    <div className="room-card-new">
                        <div className="image-frame-standard">
                            <Image src="/images/couple-deluxe-bedroom.jpg" alt="Couples Deluxe" fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" style={{ objectFit: 'cover' }} />
                        </div>
                        <div className="content">
                            <h3 style={{ fontFamily: 'var(--serif)', fontSize: '2rem', marginBottom: '10px' }}>Couples Deluxe</h3>
                            <p style={{ color: '#666', marginBottom: '15px', lineHeight: '1.6' }}>A room with Round Big Ring Sized Bed for Couple & 1 more Baby. Designed for a memorable <span style={{ color: 'var(--gold)' }}>romantic getaway</span>.</p>
                            <div style={{ marginBottom: '25px', fontFamily: 'var(--serif)', fontSize: '1.2rem', marginTop: 'auto' }}>
                                <del style={{ color: '#aaa', marginRight: '10px' }}>₹5,000</del> <strong style={{ color: 'var(--gold)', fontSize: '1.4rem' }}>₹3,800/night</strong>
                            </div>
                            <a href="https://bookings.asiatech.in/?page=8596&type=website" target="_blank" rel="noopener noreferrer" className="btn-gold-luxury" style={{ display: 'block', textAlign: 'center' }}>Book This Room</a>
                        </div>
                    </div>
                     {/* Room 4 */}
                     <div className="room-card-new">
                        <div className="image-frame-standard">
                            <Image src="/images/twin-bed.jpg" alt="Twin Bed" fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" style={{ objectFit: 'cover' }} />
                        </div>
                        <div className="content">
                            <h3 style={{ fontFamily: 'var(--serif)', fontSize: '2rem', marginBottom: '10px' }}>Twin Bed Room</h3>
                            <p style={{ color: '#666', marginBottom: '15px', lineHeight: '1.6' }}>Comfortable twin bed accommodation, ideal for spiritual groups and friends seeking a shared spiritual journey.</p>
                            <div style={{ marginBottom: '25px', fontFamily: 'var(--serif)', fontSize: '1.2rem', marginTop: 'auto' }}>
                                <del style={{ color: '#aaa', marginRight: '10px' }}>₹3,500</del> <strong style={{ color: 'var(--gold)', fontSize: '1.4rem' }}>₹2,500/night</strong>
                            </div>
                            <a href="https://bookings.asiatech.in/?page=8596&type=website" target="_blank" rel="noopener noreferrer" className="btn-gold-luxury" style={{ display: 'block', textAlign: 'center' }}>Book This Room</a>
                        </div>
                    </div>
                    {/* Room 5 */}
                    <div className="room-card-new">
                        <div className="image-frame-standard">
                            <Image src="/images/apartment.jpg" alt="Apartment Style Suits" fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" style={{ objectFit: 'cover' }} />
                        </div>
                        <div className="content">
                            <h3 style={{ fontFamily: 'var(--serif)', fontSize: '2rem', marginBottom: '10px' }}>Apartments Style Suits</h3>
                            <p style={{ color: '#666', marginBottom: '15px', lineHeight: '1.6' }}>These rooms target long stays, featuring a full kitchen, laundry, and other amenities to live comfortably with dedicated housekeeping services.</p>
                            <div style={{ marginBottom: '25px', fontFamily: 'var(--serif)', fontSize: '1.2rem', marginTop: 'auto' }}>
                                <strong style={{ color: 'var(--gold)', fontSize: '1.4rem' }}>Pricing on Request</strong>
                            </div>
                            <a href="https://bookings.asiatech.in/?page=8596&type=website" target="_blank" rel="noopener noreferrer" className="btn-gold-luxury" style={{ display: 'block', textAlign: 'center', marginTop: '10px' }}>Check Availability</a>
                        </div>
                    </div>
                    {/* Room 6 */}
                    <div className="room-card-new">
                        <div className="image-frame-standard">
                            <Image src="/images/family-vacation-suite.jpg" alt="Family Vacation Suits" fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" style={{ objectFit: 'cover' }} />
                        </div>
                        <div className="content">
                            <h3 style={{ fontFamily: 'var(--serif)', fontSize: '2rem', marginBottom: '10px' }}>Family Vacation Suits</h3>
                            <p style={{ color: '#666', marginBottom: '15px', lineHeight: '1.6' }}>A suite offering a separate living room connected to one or more bedrooms. Comes with a dedicated kitchen and washing area for ultimate family convenience.</p>
                            <div style={{ marginBottom: '25px', fontFamily: 'var(--serif)', fontSize: '1.2rem', marginTop: 'auto' }}>
                                <strong style={{ color: 'var(--gold)', fontSize: '1.4rem' }}>Pricing on Request</strong>
                            </div>
                            <a href="https://bookings.asiatech.in/?page=8596&type=website" target="_blank" rel="noopener noreferrer" className="btn-gold-luxury" style={{ display: 'block', textAlign: 'center', marginTop: '10px' }}>Check Availability</a>
                        </div>
                    </div>
                </div>

                {/* Global Room Facilities */}
                <div style={{ marginTop: '100px', borderTop: '1px solid #eee', paddingTop: '80px' }}>
                    <div style={{ textAlign: 'center', marginBottom: '50px' }}>
                        <span className="section-label">In-Room</span>
                        <h2 className="display-title-large">Standard <i>Facilities</i></h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
                        <ul style={{ listStyle: 'none', color: '#555', fontSize: '1.05rem', lineHeight: '2.5' }}>
                            <li><i className="fas fa-check-circle" style={{ color: 'var(--gold)', marginRight: '10px' }}></i> Twin, Double Beds</li>
                            <li><i className="fas fa-check-circle" style={{ color: 'var(--gold)', marginRight: '10px' }}></i> En-suite bathrooms</li>
                            <li><i className="fas fa-check-circle" style={{ color: 'var(--gold)', marginRight: '10px' }}></i> Air conditioning Rooms</li>
                        </ul>
                        <ul style={{ listStyle: 'none', color: '#555', fontSize: '1.05rem', lineHeight: '2.5' }}>
                            <li><i className="fas fa-check-circle" style={{ color: 'var(--gold)', marginRight: '10px' }}></i> 24 Hours Room Service</li>
                            <li><i className="fas fa-check-circle" style={{ color: 'var(--gold)', marginRight: '10px' }}></i> Television & Cable Facilities</li>
                            <li><i className="fas fa-check-circle" style={{ color: 'var(--gold)', marginRight: '10px' }}></i> Parking Facilities</li>
                        </ul>
                        <ul style={{ listStyle: 'none', color: '#555', fontSize: '1.05rem', lineHeight: '2.5' }}>
                            <li><i className="fas fa-check-circle" style={{ color: 'var(--gold)', marginRight: '10px' }}></i> Fire Safety</li>
                            <li><i className="fas fa-check-circle" style={{ color: 'var(--gold)', marginRight: '10px' }}></i> WiFI Connectivity</li>
                            <li><i className="fas fa-check-circle" style={{ color: 'var(--gold)', marginRight: '10px' }}></i> Near Main City in Mathura</li>
                        </ul>
                    </div>
                </div>

                {/* House Policies */}
                <div style={{ marginTop: '100px', borderTop: '1px solid #eee', paddingTop: '80px' }}>
                    <div className="grid-2">
                        <div>
                            <span className="section-label">House Rules</span>
                            <h2 style={{ fontFamily: 'var(--serif)', fontSize: '2.5rem', marginBottom: '20px' }}>Stay Policies</h2>
                            <p style={{ color: '#666', marginBottom: '20px' }}>We strive to provide a serene and comfortable environment for all our guests. Please review our standard policies.</p>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', background: '#F9F7F3', padding: '40px', borderRadius: '4px' }}>
                            <div>
                                <h4 style={{ fontFamily: 'var(--serif)', fontSize: '1.5rem', marginBottom: '10px', color: 'var(--gold)' }}>Check-in</h4>
                                <p style={{ fontSize: '1.2rem', fontWeight: 700 }}>12:00 PM</p>
                            </div>
                            <div>
                                <h4 style={{ fontFamily: 'var(--serif)', fontSize: '1.5rem', marginBottom: '10px', color: 'var(--gold)' }}>Check-out</h4>
                                <p style={{ fontSize: '1.2rem', fontWeight: 700 }}>11:00 AM</p>
                            </div>
                            <div style={{ gridColumn: '1 / -1', marginTop: '10px' }}>
                                <ul style={{ listStyle: 'none', color: '#555', fontSize: '0.95rem' }}>
                                    <li style={{ marginBottom: '10px' }}><i className="fas fa-check" style={{ color: 'var(--gold)', marginRight: '10px' }}></i> Valid ID required for all guests upon arrival.</li>
                                    <li><i className="fas fa-check" style={{ color: 'var(--gold)', marginRight: '10px' }}></i> Pure vegetarian premises.</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </RevealWrapper>
        </main>
    );
}
