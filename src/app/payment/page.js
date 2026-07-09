"use client";
import React from 'react';
import Image from 'next/image';
import RevealWrapper from '@/components/RevealWrapper';

export default function Payment() {
    return (
        <main className="secondary-page">
            <RevealWrapper as="section" className="section-luxury container">
                <div style={{ textAlign: 'center', marginBottom: '80px' }}>
                    <span className="section-label">Reservations</span>
                    <h1 className="display-title-large">Secure your <i>stay</i></h1>
                </div>

                <div className="hover-lift box-padding-luxury" style={{ maxWidth: '600px', margin: '0 auto', background: '#F9F7F3', textAlign: 'center', border: '1px solid #eee', borderRadius: '4px' }}>
                    <h3 style={{ fontFamily: 'var(--serif)', fontSize: '2rem', marginBottom: '30px' }}>Direct Bank Transfer</h3>
                    <p style={{ color: '#666', marginBottom: '40px' }}>For direct bookings, please use the following bank details. Once payment is made, kindly share the screenshot on WhatsApp for <strong>instant confirmation</strong>.</p>
                    
                    <div style={{ textAlign: 'left', marginBottom: '40px', borderTop: '1px solid #ddd', paddingTop: '30px' }}>
                        <p><strong>Account Name:</strong> Naari Home Stay</p>
                        <p><strong>Bank:</strong> State Bank of India</p>
                        <p><strong>A/C No:</strong> XXXXXXXXXXXXX</p>
                        <p><strong>IFSC:</strong> SBIN00XXXXX</p>
                    </div>

                    <div style={{ background: 'white', padding: '40px', display: 'inline-block', boxShadow: '0 10px 30px rgba(0,0,0,0.05)', borderRadius: '4px' }}>
                        <div style={{ position: 'relative', width: '200px', height: '200px' }}>
                            <Image src="/images/payment.png" alt="Payment QR" fill style={{ objectFit: 'contain' }} />
                        </div>
                        <p style={{ fontSize: '0.7rem', marginTop: '20px', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--gold)', fontWeight: 700 }}>Scan to Pay via UPI</p>
                    </div>
                </div>
            </RevealWrapper>
        </main>
    );
}
