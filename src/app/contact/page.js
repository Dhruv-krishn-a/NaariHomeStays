"use client";
import React, { useState } from 'react';
import RevealWrapper from '@/components/RevealWrapper';

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '', email: '', phone: '', state: '', city: '', date: '', members: '', message: ''
    });

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = (e) => {
        e.preventDefault();
        const { name, email, phone, state, city, date, members, message } = formData;
        const text = `*New Booking Inquiry*\n\n*Name:* ${name}\n*Email:* ${email}\n*Phone:* ${phone}\n*State:* ${state}\n*City:* ${city}\n*Date:* ${date}\n*Members:* ${members}\n*Message:* ${message}`;
        const encodedText = encodeURIComponent(text);
        window.open(`https://wa.me/919359923689?text=${encodedText}`, '_blank');
    };

    const inputStyle = { width: '100%', padding: '15px 0', border: 'none', borderBottom: '1px solid #ddd', background: 'transparent', outline: 'none', marginBottom: '20px', fontFamily: 'var(--sans)', fontSize: '0.9rem' };

    return (
        <main className="secondary-page">
            <RevealWrapper as="section" className="section-luxury container">
                <div style={{ textAlign: 'center', marginBottom: '80px' }}>
                    <span className="section-label">Connect</span>
                    <h1 className="display-title-large">Contact <i>us</i></h1>
                </div>

                <div className="grid-2" style={{ alignItems: 'flex-start' }}>
                    <div>
                        <h3 style={{ fontFamily: 'var(--serif)', fontSize: '2rem', marginBottom: '20px' }}>Get In Touch</h3>
                        <p style={{ marginBottom: '40px', lineHeight: '1.6', color: '#666' }}>For direct inquiries, booking assistance, or spiritual tour packages, please reach out to us. We offer <strong>24/7 dedicated support</strong> to our guests.</p>
                        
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
                            <p style={{ lineHeight: '1.6' }}>64/598, Chowki Baghbahadur Dampier Nagar,<br/>State Bank Chaurah Opp Police Chowki,<br/>Mathura, U.P - 281001</p>
                        </div>
                        <a href="https://wa.me/919359923689" target="_blank" rel="noopener noreferrer" className="btn-gold-luxury hover-lift" style={{ background: '#25D366', border: 'none', display: 'inline-block' }}>Chat on WhatsApp</a>
                    </div>
                    
                    <div className="box-padding-luxury" style={{ background: '#fff', borderRadius: '8px', border: '1px solid #eee', boxShadow: '0 20px 40px rgba(0,0,0,0.05)' }}>
                         <form onSubmit={handleSubmit}>
                             <h4 style={{ fontFamily: 'var(--serif)', fontSize: '1.5rem', marginBottom: '30px' }}>Send an Inquiry</h4>
                             
                             <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                                 <input type="text" name="name" placeholder="Full Name *" required style={inputStyle} onChange={handleChange} />
                                 <input type="email" name="email" placeholder="Email Address *" required style={inputStyle} onChange={handleChange} />
                             </div>
                             
                             <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                                 <input type="tel" name="phone" placeholder="Phone Number *" required style={inputStyle} onChange={handleChange} />
                                 <input type="number" name="members" placeholder="No. of Members" style={inputStyle} onChange={handleChange} />
                             </div>

                             <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                                 <input type="text" name="city" placeholder="City" style={inputStyle} onChange={handleChange} />
                                 <input type="text" name="state" placeholder="State" style={inputStyle} onChange={handleChange} />
                             </div>

                             <input type="date" name="date" style={inputStyle} onChange={handleChange} />
                             
                             <textarea name="message" placeholder="How can we assist you? *" required style={{ ...inputStyle, height: '80px', resize: 'none' }} onChange={handleChange}></textarea>
                             
                             <button type="submit" className="btn-gold-luxury hover-lift" style={{ width: '100%', marginTop: '10px' }}>Send Message</button>
                         </form>
                    </div>
                </div>
            </RevealWrapper>
        </main>
    );
}
