"use client";
import React from 'react';
import RevealWrapper from '@/components/RevealWrapper';

export default function Contact() {
    return (
        <main className="secondary-page">
            <RevealWrapper as="section" className="section-luxury container">
                <div style={{ textAlign: 'center', marginBottom: '100px' }}>
                    <span className="section-label">Connect</span>
                    <h1 className="display-title-large">Contact <i>us</i></h1>
                </div>

                <div className="grid-2">
                    <div>
                        <h3 style={{ fontFamily: 'var(--serif)', fontSize: '2rem', marginBottom: '20px' }}>Get In Touch</h3>
                        <p style={{ marginBottom: '40px' }}>For direct inquiries, booking assistance, or spiritual tour packages, please reach out to us. We offer <strong>24/7 dedicated support</strong> to our guests.</p>
                        
                        <div style={{ marginBottom: '30px' }}>
                            <h5 style={{ color: 'var(--gold)', textTransform: 'uppercase', fontSize: '0.7rem', letterSpacing: '2px', marginBottom: '5px' }}>Email</h5>
                            <p>naarihomestay@gmail.com</p>
                        </div>
                        <div style={{ marginBottom: '30px' }}>
                            <h5 style={{ color: 'var(--gold)', textTransform: 'uppercase', fontSize: '0.7rem', letterSpacing: '2px', marginBottom: '5px' }}>Phone</h5>
                            <p>+91-9359923689, 9634613320</p>
                        </div>
                        <div style={{ marginBottom: '40px' }}>
                            <h5 style={{ color: 'var(--gold)', textTransform: 'uppercase', fontSize: '0.7rem', letterSpacing: '2px', marginBottom: '5px' }}>Address</h5>
                            <p>64/598, Chowki Baghbahadur Dampier Nagar, State Bank Chaurah Opp Police Chowki, Mathura, U.P - 281001</p>
                        </div>
                        <a href="https://wa.me/919359923689" target="_blank" rel="noopener noreferrer" className="btn-gold-luxury hover-lift" style={{ background: '#25D366', border: 'none', display: 'inline-block' }}>Chat on WhatsApp</a>
                    </div>
                    
                    <div className="hover-lift box-padding-luxury" style={{ background: '#F9F7F3', borderRadius: '4px' }}>
                         {/* Simple Luxury Form Placeholder */}
                         <div style={{ marginBottom: '25px' }}><input type="text" placeholder="Your Name" style={{ width: '100%', padding: '15px', border: 'none', borderBottom: '1px solid #ddd', background: 'transparent', outline: 'none' }} /></div>
                         <div style={{ marginBottom: '25px' }}><input type="email" placeholder="Email Address" style={{ width: '100%', padding: '15px', border: 'none', borderBottom: '1px solid #ddd', background: 'transparent', outline: 'none' }} /></div>
                         <div style={{ marginBottom: '40px' }}><textarea placeholder="How can we assist you?" style={{ width: '100%', padding: '15px', border: 'none', borderBottom: '1px solid #ddd', background: 'transparent', height: '100px', outline: 'none' }}></textarea></div>
                         <button className="btn-gold-luxury hover-lift" style={{ width: '100%' }}>Send Message</button>
                    </div>
                </div>
            </RevealWrapper>
        </main>
    );
}
