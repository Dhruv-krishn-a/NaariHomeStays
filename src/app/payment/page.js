"use client";
import React, { useState } from 'react';
import Image from 'next/image';
import RevealWrapper from '@/components/RevealWrapper';

export default function Payment() {
    const [isZoomed, setIsZoomed] = useState(false);

    // UPI Deep Link (Generic intent to trigger phone UPI apps)
    const upiLink = "upi://pay?pa=naarihomestay@sbi&pn=Naari%20Home%20Stay&cu=INR";

    return (
        <main className="secondary-page">
            <RevealWrapper as="section" className="section-luxury container">
                <div style={{ textAlign: 'center', marginBottom: '80px' }}>
                    <span className="section-label">Reservations</span>
                    <h1 className="display-title-large">Secure your <i>stay</i></h1>
                </div>

                <div className="hover-lift box-padding-luxury" style={{ maxWidth: '600px', margin: '0 auto', background: '#F9F7F3', textAlign: 'center', border: '1px solid #eee', borderRadius: '8px' }}>
                    <h3 style={{ fontFamily: 'var(--serif)', fontSize: '2rem', marginBottom: '30px' }}>Direct Bank Transfer</h3>
                    <p style={{ color: '#666', marginBottom: '40px', lineHeight: '1.6' }}>For direct bookings, please use the following bank details. Once payment is made, kindly share the screenshot on WhatsApp for <strong>instant confirmation</strong>.</p>
                    
                    <div style={{ textAlign: 'left', marginBottom: '40px', borderTop: '1px solid #ddd', paddingTop: '30px' }}>
                        <p style={{ marginBottom: '10px' }}><strong>Account Name:</strong> Naari Home Stay</p>
                        <p style={{ marginBottom: '10px' }}><strong>Bank:</strong> State Bank of India</p>
                        <p style={{ marginBottom: '10px' }}><strong>A/C No:</strong> XXXXXXXXXXXXX</p>
                        <p><strong>IFSC:</strong> SBIN00XXXXX</p>
                    </div>

                    <div style={{ background: 'white', padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', boxShadow: '0 10px 30px rgba(0,0,0,0.05)', borderRadius: '8px' }}>
                        
                        {/* Zoomable QR Image */}
                        <div 
                            style={{ position: 'relative', width: '250px', height: '250px', cursor: 'zoom-in', transition: '0.3s ease', border: '1px solid #eee', borderRadius: '8px', overflow: 'hidden' }}
                            onClick={() => setIsZoomed(true)}
                        >
                            <Image src="/images/NaariHomestays-payment.png" alt="Payment QR" fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" style={{ objectFit: 'contain' }} />
                        </div>
                        
                        <p style={{ fontSize: '0.75rem', marginTop: '15px', color: '#888' }}>(Tap image to zoom)</p>

                        <p style={{ fontSize: '1rem', marginTop: '20px', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--gold)', fontWeight: 700 }}>Scan to Pay via UPI</p>
                        
                        {/* Action Buttons */}
                        <div style={{ display: 'flex', gap: '15px', marginTop: '25px', flexWrap: 'wrap', justifyContent: 'center' }}>
                            <a href={upiLink} className="btn-gold-luxury hover-lift" style={{ padding: '12px 25px', fontSize: '0.9rem' }}>
                                Tap to Pay (Mobile)
                            </a>
                            <a href="/images/NaariHomestays-payment.png" download="NaariHomestay_Payment_QR.png" className="btn-gold-luxury hover-lift" style={{ padding: '12px 25px', fontSize: '0.9rem', background: '#333', color: '#fff' }}>
                                Download QR
                            </a>
                        </div>
                    </div>
                </div>
            </RevealWrapper>

            {/* Zoom Lightbox */}
            {isZoomed && (
                <div 
                    style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.85)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'zoom-out' }}
                    onClick={() => setIsZoomed(false)}
                >
                    <div style={{ position: 'relative', width: '90%', maxWidth: '600px', height: '90%', maxHeight: '600px' }}>
                        <Image src="/images/NaariHomestays-payment.png" alt="Payment QR Zoomed" fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" style={{ objectFit: 'contain' }} />
                    </div>
                    <button 
                        style={{ position: 'absolute', top: '30px', right: '30px', background: 'transparent', border: 'none', color: 'white', fontSize: '2rem', cursor: 'pointer' }}
                        onClick={() => setIsZoomed(false)}
                    >
                        &times;
                    </button>
                </div>
            )}
        </main>
    );
}
