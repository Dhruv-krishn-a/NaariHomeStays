"use client";
import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { buildAsiatechUrl, buildWhatsAppRoomUrl } from '@/data/rooms';

export default function RoomCard({ room, index = 0, checkin, checkout }) {
    const [current, setCurrent] = useState(0);
    const [isOpen, setIsOpen] = useState(false);
    const [isClosing, setIsClosing] = useState(false);
    const touchStartX = useRef(null);
    const total = room.images.length;
    const isReversed = index % 2 === 1;

    const prev = (e) => {
        e?.stopPropagation();
        setCurrent((c) => (c === 0 ? total - 1 : c - 1));
    };

    const next = (e) => {
        e?.stopPropagation();
        setCurrent((c) => (c === total - 1 ? 0 : c + 1));
    };

    const openLightbox = () => {
        setIsClosing(false);
        setIsOpen(true);
    };

    const closeLightbox = () => {
        setIsClosing(true);
        setTimeout(() => {
            setIsOpen(false);
            setIsClosing(false);
        }, 260);
    };

    useEffect(() => {
        if (typeof document !== 'undefined') {
            document.body.style.overflow = isOpen ? 'hidden' : 'auto';
        }
        return () => {
            if (typeof document !== 'undefined') document.body.style.overflow = 'auto';
        };
    }, [isOpen]);

    useEffect(() => {
        if (!isOpen) return;
        const onKey = (e) => {
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') prev();
            if (e.key === 'ArrowRight') next();
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isOpen, total]);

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
        <>
            <article className={`room-editorial-row ${isReversed ? 'reversed' : ''}`}>
                {/* Media Stage + Filmstrip */}
                <div className="room-editorial-media">
                    <div
                        className="room-editorial-stage"
                        onClick={openLightbox}
                        onTouchStart={handleTouchStart}
                        onTouchEnd={handleTouchEnd}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') openLightbox(); }}
                        aria-label={`Enlarge photos of ${room.name}`}
                    >
                        <div
                            className="room-carousel-track"
                            style={{ transform: `translateX(-${current * 100}%)` }}
                        >
                            {room.images.map((src, idx) => (
                                <div key={src} className="room-carousel-slide">
                                    <Image
                                        src={src}
                                        alt=""
                                        fill
                                        sizes="(max-width: 1024px) 100vw, 55vw"
                                        className="room-image-backdrop"
                                        aria-hidden="true"
                                    />
                                    <Image
                                        src={src}
                                        alt={`${room.name} - Photo ${idx + 1} at Naari Home Stay Mathura`}
                                        fill
                                        sizes="(max-width: 1024px) 100vw, 55vw"
                                        className="room-image-foreground"
                                        style={{ objectFit: 'contain', objectPosition: 'center' }}
                                        priority={index === 0 && idx === 0}
                                        quality={90}
                                    />
                                </div>
                            ))}
                        </div>

                        <span
                            style={{
                                position: 'absolute',
                                bottom: '14px',
                                right: '14px',
                                background: 'rgba(20, 14, 10, 0.78)',
                                color: 'var(--gold-light)',
                                border: '1px solid rgba(229, 154, 26, 0.45)',
                                fontSize: '0.68rem',
                                textTransform: 'uppercase',
                                letterSpacing: '1.5px',
                                padding: '6px 12px',
                                borderRadius: '20px',
                                zIndex: 5,
                                backdropFilter: 'blur(4px)',
                            }}
                        >
                            <i className="fas fa-expand-alt" style={{ marginRight: '6px' }}></i>
                            Enlarge ({current + 1}/{total})
                        </span>

                        {total > 1 && (
                            <>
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
                            </>
                        )}
                    </div>

                    {total > 1 && (
                        <div className="room-filmstrip">
                            {room.images.map((src, idx) => (
                                <div
                                    key={`${room.slug}-thumb-${idx}`}
                                    className={`room-filmstrip-thumb ${idx === current ? 'active' : ''}`}
                                    onClick={() => setCurrent(idx)}
                                    role="button"
                                    tabIndex={0}
                                    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setCurrent(idx); }}
                                    aria-label={`Select photo ${idx + 1} of ${room.name}`}
                                >
                                    <Image src={src} alt="" fill sizes="80px" style={{ objectFit: 'cover' }} quality={90} />
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Editorial Details */}
                <div className="room-editorial-info">
                    <span className="section-label" style={{ marginBottom: '8px' }}>
                        Suite {String(index + 1).padStart(2, '0')} • {room.subtitle}
                    </span>
                    <h2 className="vivanta-display" style={{ fontSize: 'clamp(1.9rem, 3vw, 2.7rem)', marginBottom: '16px', color: 'var(--dark)' }}>
                        {room.name}
                    </h2>
                    <p style={{ color: 'var(--muted)', fontSize: '1.02rem', lineHeight: 1.75, marginBottom: '20px' }}>
                        {room.description}
                    </p>

                    <div className="room-highlights" style={{ margin: '0 0 26px' }}>
                        {room.highlights.map((tag) => (
                            <span key={tag} className="room-tag">{tag}</span>
                        ))}
                    </div>

                    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
                        <a
                            href={bookingUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-gold-luxury"
                        >
                            Check Rates &amp; Book
                        </a>
                        <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-outline-luxury"
                            aria-label={`Inquire about ${room.name} on WhatsApp`}
                        >
                            <i className="fab fa-whatsapp" style={{ fontSize: '1.05rem', color: '#128C7E' }}></i>
                            Inquire
                        </a>
                    </div>
                </div>
            </article>

            {/* Centered Animated Enlarge Modal (Portal to document.body) */}
            {isOpen && typeof document !== 'undefined' && createPortal(
                <div
                    className={`room-modal-backdrop ${isClosing ? 'closing' : ''}`}
                    onClick={closeLightbox}
                >
                    <div
                        className="room-modal-card"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Modal Header */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 20px', borderBottom: '1px solid var(--border)', background: '#fff' }}>
                            <div>
                                <span style={{ fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '1.8px', color: 'var(--gold)', fontWeight: 700, display: 'block' }}>
                                    Photo {current + 1} of {total}
                                </span>
                                <h3 style={{ fontFamily: 'var(--serif)', fontSize: '1.35rem', margin: 0, color: 'var(--dark)' }}>
                                    {room.name}
                                </h3>
                            </div>
                            <button
                                type="button"
                                onClick={closeLightbox}
                                aria-label="Close enlarged room photo"
                                style={{
                                    width: '36px',
                                    height: '36px',
                                    borderRadius: '50%',
                                    border: '1px solid var(--border)',
                                    background: 'var(--ivory)',
                                    color: 'var(--dark)',
                                    fontSize: '1.3rem',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                }}
                            >
                                &times;
                            </button>
                        </div>

                        {/* Enlarged Image Stage */}
                        <div className="room-modal-stage">
                            <Image
                                src={room.images[current]}
                                alt={`${room.name} - Enlarged View ${current + 1}`}
                                fill
                                sizes="840px"
                                style={{ objectFit: 'contain', padding: '12px' }}
                                priority
                                quality={90}
                            />
                            {total > 1 && (
                                <>
                                    <button type="button" className="carousel-arrow prev" onClick={prev} aria-label="Previous photo">
                                        <i className="fas fa-chevron-left"></i>
                                    </button>
                                    <button type="button" className="carousel-arrow next" onClick={next} aria-label="Next photo">
                                        <i className="fas fa-chevron-right"></i>
                                    </button>
                                </>
                            )}
                        </div>

                        {/* Thumbnail Strip */}
                        {total > 1 && (
                            <div style={{ display: 'flex', gap: '8px', padding: '12px 20px', overflowX: 'auto', borderTop: '1px solid var(--border)', background: '#fff' }}>
                                {room.images.map((img, idx) => (
                                    <div
                                        key={`${room.slug}-lb-${idx}`}
                                        onClick={() => setCurrent(idx)}
                                        className={`room-filmstrip-thumb ${idx === current ? 'active' : ''}`}
                                    >
                                        <Image src={img} alt="" fill sizes="80px" style={{ objectFit: 'cover' }} quality={90} />
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>,
                document.body
            )}
        </>
    );
}
