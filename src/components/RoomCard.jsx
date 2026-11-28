"use client";
import React, { useState, useRef } from 'react';
import Image from 'next/image';
import { buildAsiatechUrl, buildWhatsAppRoomUrl } from '@/data/rooms';

export default function RoomCard({ room, checkin, checkout }) {
    const [current, setCurrent] = useState(0);
    const touchStartX = useRef(null);
    const total = room.images.length;

    const prev = (e) => {
        e?.stopPropagation();
        setCurrent((c) => (c === 0 ? total - 1 : c - 1));
    };

    const next = (e) => {
        e?.stopPropagation();
        setCurrent((c) => (c === total - 1 ? 0 : c + 1));
    };

    const handleTouchStart = (e) => {
        touchStartX.current = e.touches[0].clientX;
    };

    const handleTouchEnd = (e) => {
        if (touchStartX.current === null) return;
        const diff = touchStartX.current - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 40) {
            if (diff > 0) next();
            else prev();
        }
        touchStartX.current = null;
    };

    const bookingUrl = buildAsiatechUrl(checkin, checkout);
    const whatsappUrl = buildWhatsAppRoomUrl(room.name, checkin, checkout);

    return (
        <article className="room-card-new">
            <div
                className="room-carousel"
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
            >
                <div
                    className="room-carousel-track"
                    style={{ transform: `translateX(-${current * 100}%)` }}
                >
                    {room.images.map((src, idx) => (
                        <div key={src} className="room-carousel-slide">
                            <Image
                                src={src}
                                alt={`${room.name} - Photo ${idx + 1} at Naari Home Stay Mathura`}
                                fill
                                sizes="(max-width: 768px) 100vw, 50vw"
                                style={{ objectFit: 'cover', objectPosition: 'center' }}
                                priority={idx === 0 && room.slug === 'king-deluxe'}
                            />
                        </div>
                    ))}
                </div>

                {total > 1 && (
                    <>
                        <span className="carousel-counter">
                            {current + 1} / {total}
                        </span>
                        <button
                            type="button"
                            className="carousel-arrow prev"
                            onClick={prev}
                            aria-label={`Previous photo of ${room.name}`}
                        >
                            <i className="fas fa-chevron-left" aria-hidden="true"></i>
                        </button>
                        <button
                            type="button"
                            className="carousel-arrow next"
                            onClick={next}
                            aria-label={`Next photo of ${room.name}`}
                        >
                            <i className="fas fa-chevron-right" aria-hidden="true"></i>
                        </button>
                        <div className="carousel-dots">
                            {room.images.map((_, idx) => (
                                <button
                                    key={idx}
                                    type="button"
                                    className={`carousel-dot ${idx === current ? 'active' : ''}`}
                                    onClick={() => setCurrent(idx)}
                                    aria-label={`View photo ${idx + 1} of ${room.name}`}
                                />
                            ))}
                        </div>
                    </>
                )}
            </div>

            <div className="content">
                <span className="section-label" style={{ marginBottom: '6px' }}>
                    {room.subtitle}
                </span>
                <h2 style={{ fontFamily: 'var(--serif)', fontSize: '1.9rem', marginBottom: '12px' }}>
                    {room.name}
                </h2>
                <p style={{ color: 'var(--muted)', fontSize: '0.96rem', lineHeight: 1.65 }}>
                    {room.description}
                </p>

                <div className="room-highlights">
                    {room.highlights.map((tag) => (
                        <span key={tag} className="room-tag">{tag}</span>
                    ))}
                </div>

                <div style={{ marginTop: 'auto', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                    <a
                        href={bookingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-gold-luxury"
                        style={{ flex: '1 1 180px' }}
                    >
                        Check Rates & Book
                    </a>
                    <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline-luxury"
                        style={{ flex: '0 1 auto', padding: '15px 20px' }}
                        aria-label={`Inquire about ${room.name} on WhatsApp`}
                        title="Direct WhatsApp Inquiry"
                    >
                        <i className="fab fa-whatsapp" style={{ fontSize: '1.05rem', color: '#25D366' }}></i>
                        Inquire
                    </a>
                </div>
            </div>
        </article>
    );
}
