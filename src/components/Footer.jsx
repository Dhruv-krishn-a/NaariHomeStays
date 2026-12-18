import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ASIATECH_BASE_URL, PROPERTY_INFO } from '@/data/rooms';

export default function Footer() {
    return (
        <footer className="footer-luxury-final">
            <div className="container">
                <div className="footer-grid-final">
                    <div className="footer-col footer-brand">
                        <Image
                            src="/images/naari-logo.webp"
                            alt="Naari Home Stay Mathura Logo"
                            width={150}
                            height={100}
                            style={{ height: '68px', width: 'auto', marginBottom: '12px' }}
                        />
                        <h4 style={{ fontFamily: 'var(--serif)', fontSize: '1.8rem' }}>Naari Home Stay</h4>
                        <p>
                            A refined sanctuary in the heart of Mathura—offering 7 thoughtfully appointed rooms and suites where Braj heritage meets contemporary comfort.
                        </p>
                        <div style={{ marginTop: '24px' }}>
                            <a
                                href="https://wa.me/919359923689"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="social-circle"
                                aria-label="WhatsApp Naari Home Stay"
                            >
                                <i className="fab fa-whatsapp"></i>
                            </a>
                            <a
                                href={`tel:${PROPERTY_INFO.phonePrimary}`}
                                className="social-circle"
                                aria-label="Call Naari Home Stay"
                            >
                                <i className="fas fa-phone-alt"></i>
                            </a>
                            <a
                                href={`mailto:${PROPERTY_INFO.email}`}
                                className="social-circle"
                                aria-label="Email Naari Home Stay"
                            >
                                <i className="fas fa-envelope"></i>
                            </a>
                        </div>
                    </div>

                    <div className="footer-col">
                        <h5>The Property</h5>
                        <ul className="footer-links">
                            <li><Link href="/about">Our Story</Link></li>
                            <li><Link href="/rooms">Rooms & Suites</Link></li>
                            <li><Link href="/menu">Kitchen Menu</Link></li>
                            <li><Link href="/places-to-visit">Places to Visit</Link></li>
                            <li><Link href="/amenities">Dining & Facilities</Link></li>
                            <li><Link href="/gallery">Photo & Video Gallery</Link></li>
                            <li><Link href="/reviews">Guest Reviews</Link></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h5>Guest Services</h5>
                        <ul className="footer-links">
                            <li><a href={ASIATECH_BASE_URL} target="_blank" rel="noopener noreferrer">Online Reservations</a></li>
                            <li><Link href="/payment">UPI & Bank Payment</Link></li>
                            <li><Link href="/contact">Travel Desk & Tours</Link></li>
                            <li><a href={PROPERTY_INFO.mapsUrl} target="_blank" rel="noopener noreferrer">Directions</a></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h5>Address & Contact</h5>
                        <p style={{ color: '#aaa', fontSize: '0.86rem', lineHeight: 1.7, marginBottom: '16px' }}>
                            {PROPERTY_INFO.addressLine1}<br />
                            {PROPERTY_INFO.addressLine2}<br />
                            {PROPERTY_INFO.city}, {PROPERTY_INFO.state} - {PROPERTY_INFO.postalCode}
                        </p>
                        <a href={`tel:${PROPERTY_INFO.phonePrimary}`} style={{ color: 'var(--gold)', fontWeight: 600, fontSize: '0.9rem', display: 'block', marginBottom: '6px' }}>
                            {PROPERTY_INFO.phonePrimary}
                        </a>
                        <a href={`tel:${PROPERTY_INFO.phoneSecondary}`} style={{ color: '#aaa', fontSize: '0.88rem', display: 'block', marginBottom: '6px' }}>
                            {PROPERTY_INFO.phoneSecondary}
                        </a>
                        <a href={`mailto:${PROPERTY_INFO.email}`} style={{ color: '#aaa', fontSize: '0.86rem' }}>
                            {PROPERTY_INFO.email}
                        </a>
                    </div>

                    <div className="footer-col map-column" style={{ width: '100%' }}>
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d14157.266749147862!2d77.6788409!3d27.4905249!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39737159d2c558e5%3A0x284c2dbbcf3f3ca8!2sNaari%20home%20Stay!5e0!3m2!1sen!2sin!4v1698307520364!5m2!1sen!2sin"
                            width="100%"
                            height="180"
                            style={{ border: 0, borderRadius: '4px', opacity: 0.85 }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Naari Home Stay Mathura Map"
                        ></iframe>
                    </div>
                </div>

                <div className="footer-bottom-final">
                    <div>&copy; {new Date().getFullYear()} Naari Home Stay, Mathura. All rights reserved.</div>
                    <div>Dampier Nagar, Mathura • Pure Vegetarian Sanctuary</div>
                </div>
            </div>
        </footer>
    );
}
