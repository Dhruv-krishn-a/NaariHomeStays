"use client";
import React, { useState } from 'react';
import Image from 'next/image';
import RevealWrapper from '@/components/RevealWrapper';

export default function Payment() {
    const [isZoomed, setIsZoomed] = useState(false);
    const upiLink = "upi://pay?pa=naarihomestay@sbi&pn=Naari%20Home%20Stay&cu=INR";

    return (
        <main className="secondary-page">
            <RevealWrapper as="section" className="section-luxury container">
                <div style={{ textAlign: 'center', marginBottom: '56px' }}>
                    <span className="section-label" style={{ color: 'var(--indigo)' }}>Reservations</span>
                    <h1 className="vivanta-display">
                        <span style={{ color: 'var(--indigo-soft)' }}>SECURE YOUR </span>
                        <span style={{ color: 'var(--indigo)' }}>STAY</span>
                    </h1>
                </div>

                <div className="hover-lift box-padding-luxury" style={{ maxWidth: '620px', margin: '0 auto', background: 'var(--ivory)', textAlign: 'center', border: '1px solid var(--border)', borderRadius: '8px' }}>
                    <h2 style={{ fontFamily: 'var(--serif)', fontSize: '2rem', marginBottom: '20px' }}>UPI &amp; Direct Payment</h2>
                    <p style={{ color: 'var(--muted)', marginBottom: '32px', lineHeight: '1.7' }}>
                        For direct bookings confirmed with our desk, please scan the official UPI QR code below and share your payment screenshot on WhatsApp (+91-9359923689) for instant confirmation.
                    </p>

                    <div style={{ background: 'white', padding: '28px 16px', display: 'flex', flexDirection: 'column', alignItems: 'center', boxShadow: '0 10px 30px rgba(0,0,0,0.05)', borderRadius: '8px' }}>
                        <div
                            style={{ position: 'relative', width: '100%', maxWidth: '250px', aspectRatio: '1 / 1', cursor: 'zoom-in', border: '1px solid var(--border)', borderRadius: '8px', overflow: 'hidden' }}
                            onClick={() => setIsZoomed(true)}
                        >
                            <Image src="/images/NaariHomestays-payment.png" alt="Naari Home Stay Payment QR Code" fill sizes="250px" style={{ objectFit: 'contain' }} />
                        </div>

                        <p style={{ fontSize: '0.78rem', marginTop: '12px', color: '#888' }}>(Tap QR code to enlarge)</p>

                        <p style={{ fontSize: '0.95rem', marginTop: '18px', textTransform: 'uppercase', letterSpacing: '1.5px', color: 'var(--gold)', fontWeight: 700 }}>
                            Scan to Pay via UPI
                        </p>

                        <div style={{ display: 'flex', gap: '14px', marginTop: '24px', flexWrap: 'wrap', justifyContent: 'center' }}>
                            <a href={upiLink} className="btn-gold-luxury" style={{ padding: '14px 26px' }}>
                                Tap to Pay (Mobile UPI)
                            </a>
                            <a href="/images/NaariHomestays-payment.png" download="NaariHomestay_Payment_QR.png" className="btn-outline-luxury" style={{ padding: '14px 26px' }}>
                                Download QR
                            </a>
                        </div>
                    </div>
                </div>
            </RevealWrapper>

            {isZoomed && (
                <div
                    style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.88)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'zoom-out' }}
                    onClick={() => setIsZoomed(false)}
                >
                    <div style={{ position: 'relative', width: '90%', maxWidth: '520px', height: '80%', maxHeight: '520px' }}>
                        <Image src="/images/NaariHomestays-payment.png" alt="Payment QR Zoomed" fill sizes="520px" style={{ objectFit: 'contain' }} />
                    </div>
                    <button
                        aria-label="Close zoomed QR"
                        style={{ position: 'absolute', top: '24px', right: '28px', background: 'transparent', border: 'none', color: 'white', fontSize: '2.2rem', cursor: 'pointer' }}
                        onClick={() => setIsZoomed(false)}
                    >
                        &times;
                    </button>
                </div>
            )}
        </main>
    );
}
