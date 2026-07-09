import React from 'react';
import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="footer-luxury-final">
            <div className="container">
                <div className="footer-grid-final">
                    <div className="footer-col footer-brand">
                        <h4>Naari Home Stay</h4>
                        <p style={{ color: '#aaa', fontSize: '0.95rem', lineHeight: '1.8', marginTop: '20px', maxWidth: '90%' }}>
                            A sanctuary that transcends the ordinary. Combining timeless Indian grace with modern precision for the global traveller.
                        </p>
                        <div style={{ marginTop: '30px' }}>
                            <a href="#" className="social-circle"><i className="fab fa-facebook-f"></i></a>
                            <a href="#" className="social-circle"><i className="fab fa-instagram"></i></a>
                            <a href="#" className="social-circle"><i className="fab fa-whatsapp"></i></a>
                        </div>
                    </div>

                    <div className="footer-col">
                        <h5>The Property</h5>
                        <ul className="footer-links">
                            <li><Link href="/about">Our Story</Link></li>
                            <li><Link href="/rooms">Signature Suites</Link></li>
                            <li><Link href="/amenities">Dining & Rasoi</Link></li>
                            <li><Link href="/gallery">The Gallery</Link></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h5>Useful Links</h5>
                        <ul className="footer-links">
                            <li><a href="#">Guided Tours</a></li>
                            <li><a href="#">Spiritual Walks</a></li>
                            <li><a href="#">Private Dining</a></li>
                            <li><Link href="/contact">Travel Desk</Link></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h5>Location</h5>
                        <p style={{ color: '#666', fontSize: '0.85rem', marginBottom: '20px' }}>
                            64/598, Chowki Baghbahadur<br/>
                            State Bank Chaurah, Mathura<br/>
                            Uttar Pradesh - 281001
                        </p>
                        <a href="tel:+919359923689" style={{ color: 'var(--gold)', fontWeight: '700', fontSize: '0.9rem' }}>+91-9359923689</a>
                    </div>

                    <div className="footer-col map-column">
                        <iframe 
                            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d14157.266749147862!2d77.6788409!3d27.4905249!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39737159d2c558e5%3A0x284c2dbbcf3f3ca8!2sNaari%20home%20Stay!5e0!3m2!1sen!2sin!4v1698307520364!5m2!1sen!2sin" 
                            width="100%" 
                            height="180" 
                            style={{ border: 0, borderRadius: '4px', opacity: 0.8 }} 
                            allowFullScreen="" 
                            loading="lazy" 
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Naari Homestay Location Map"
                        ></iframe>
                    </div>
                </div>

                <div className="footer-bottom-final">
                    <div>&copy; 2024 Naari Home Stay Mathura. Designed for Excellence.</div>
                    <div>
                        <a href="#" style={{ color: 'inherit', marginLeft: '20px' }}>Privacy Policy</a>
                        <a href="#" style={{ color: 'inherit', marginLeft: '20px' }}>Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
