"use client";
import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import RevealWrapper from '@/components/RevealWrapper';
import { GOOGLE_REVIEW_URL, PLATFORM_RATINGS, VERIFIED_REVIEWS } from '@/data/reviews';

const PAGE_SIZE = 12;

export default function ReviewsPage() {
    const [reviews, setReviews] = useState(VERIFIED_REVIEWS);
    const [overallRating, setOverallRating] = useState(4.8);
    const [totalReviews, setTotalReviews] = useState(800);
    const [sourceType, setSourceType] = useState('verified_curated');
    const [filter, setFilter] = useState('All');
    const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

    // Media modal state
    const [activeMedia, setActiveMedia] = useState(null);
    const [mediaClosing, setMediaClosing] = useState(false);

    // Feedback form state
    const [name, setName] = useState('');
    const [stayType, setStayType] = useState('King Deluxe Room');
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [feedbackStatus, setFeedbackStatus] = useState(null);

    useEffect(() => {
        fetch('/api/reviews')
            .then((r) => r.json())
            .then((data) => {
                if (data && Array.isArray(data.reviews)) {
                    setReviews(data.reviews);
                    if (data.rating) setOverallRating(data.rating);
                    if (data.totalReviews) setTotalReviews(data.totalReviews);
                    if (data.source) setSourceType(data.source);
                }
            })
            .catch(() => {});
    }, []);

    const closeMediaModal = () => {
        setMediaClosing(true);
        setTimeout(() => {
            setActiveMedia(null);
            setMediaClosing(false);
        }, 240);
    };

    const filteredReviews = reviews.filter((r) => {
        if (filter === '5 Stars') return r.rating === 5;
        if (filter === 'With Photos & Videos') return (r.photos?.length > 0) || (r.videos?.length > 0);
        if (filter === 'Google') return r.source === 'Google';
        if (filter === 'Direct Guests') return r.source === 'Direct Guest';
        return true;
    });

    const displayedReviews = filteredReviews.slice(0, visibleCount);
    const hasMore = visibleCount < filteredReviews.length;

    const handleFilterChange = (tab) => {
        setFilter(tab);
        setVisibleCount(PAGE_SIZE);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setFeedbackStatus(null);
        try {
            const res = await fetch('/api/reviews', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, rating, stayType, comment }),
            });
            const data = await res.json();
            if (!res.ok) {
                setFeedbackStatus({ type: 'error', text: data.error || 'Could not submit review.' });
            } else {
                setReviews((prev) => [data.review, ...prev]);
                setTotalReviews((c) => c + 1);
                setName('');
                setComment('');
                setRating(5);
                setFeedbackStatus({
                    type: 'success',
                    text: 'Thank you! Your feedback has been published below. You can also share it on Google Maps.',
                });
            }
        } catch {
            setFeedbackStatus({ type: 'error', text: 'Network error. Please try again.' });
        } finally {
            setSubmitting(false);
        }
    };

    const inputStyle = {
        width: '100%',
        padding: '12px 14px',
        border: '1px solid var(--border)',
        borderRadius: '4px',
        background: '#fff',
        fontFamily: 'var(--sans)',
        fontSize: '0.95rem',
        outline: 'none',
    };

    return (
        <main className="secondary-page">
            <RevealWrapper as="section" className="section-luxury container">
                <div style={{ textAlign: 'center', marginBottom: '48px' }}>
                    <span className="section-label" style={{ color: 'var(--indigo)' }}>Guest Voices</span>
                    <h1 className="vivanta-display">
                        <span style={{ color: 'var(--indigo-soft)' }}>REVIEWS &amp; </span>
                        <span style={{ color: 'var(--indigo)' }}>FEEDBACK</span>
                    </h1>
                    <p style={{ maxWidth: '680px', margin: '12px auto 0', color: 'var(--muted)', fontSize: '1.05rem' }}>
                        Read what pilgrims, families, and travellers say about their stay at Naari Home Stay in Dampier Nagar, Mathura.
                    </p>
                </div>

                {/* Rating Summary Banner */}
                <div
                    style={{
                        background: 'var(--dark)',
                        color: '#fff',
                        padding: '36px 32px',
                        borderRadius: '8px',
                        marginBottom: '44px',
                        border: '1px solid rgba(229,154,26,0.35)',
                    }}
                >
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '28px', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '6px' }}>
                                <span style={{ fontFamily: 'var(--serif)', fontSize: '3.2rem', lineHeight: 1, color: 'var(--gold-light)' }}>
                                    {overallRating}
                                </span>
                                <div>
                                    <div style={{ color: 'var(--gold)', fontSize: '1rem', marginBottom: '4px' }}>
                                        <i className="fas fa-star"></i> <i className="fas fa-star"></i> <i className="fas fa-star"></i> <i className="fas fa-star"></i> <i className="fas fa-star"></i>
                                    </div>
                                    <span style={{ fontSize: '0.82rem', color: '#e0d9ce', letterSpacing: '1px' }}>
                                        Based on {totalReviews}+ verified guest ratings {sourceType === 'google_live' || sourceType === 'google_imported' ? '• Google Synced' : ''}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                            {PLATFORM_RATINGS.map((p) => (
                                <div
                                    key={p.platform}
                                    style={{
                                        background: 'rgba(255,255,255,0.06)',
                                        border: '1px solid rgba(255,255,255,0.14)',
                                        padding: '12px 16px',
                                        borderRadius: '6px',
                                        minWidth: '140px',
                                    }}
                                >
                                    <div style={{ fontSize: '0.7rem', color: 'var(--gold-light)', textTransform: 'uppercase', letterSpacing: '1px' }}>
                                        <i className={p.icon} style={{ marginRight: '6px' }}></i>
                                        {p.platform}
                                    </div>
                                    <div style={{ fontFamily: 'var(--serif)', fontSize: '1.3rem', marginTop: '2px' }}>{p.score}</div>
                                    <div style={{ fontSize: '0.72rem', color: '#bbb' }}>{p.badge}</div>
                                </div>
                            ))}
                        </div>

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                            <a
                                href={GOOGLE_REVIEW_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-gold-luxury"
                                style={{ padding: '14px 22px' }}
                            >
                                <i className="fab fa-google"></i> View All {totalReviews}+ on Google
                            </a>
                            <a
                                href={GOOGLE_REVIEW_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-outline-luxury"
                                style={{ padding: '13px 20px', borderColor: 'var(--gold-light)', color: '#fff' }}
                            >
                                Write a Review
                            </a>
                        </div>
                    </div>
                </div>

                {/* Filter Pills */}
                <div className="gallery-filters" role="tablist" aria-label="Filter Reviews">
                    {[
                        'All',
                        '5 Stars',
                        ...(reviews.some((r) => (r.photos?.length > 0) || (r.videos?.length > 0))
                            ? ['With Photos & Videos']
                            : []),
                        'Google',
                        'Direct Guests',
                    ].map((tab) => (
                        <button
                            key={tab}
                            type="button"
                            className={`filter-pill ${filter === tab ? 'active' : ''}`}
                            onClick={() => handleFilterChange(tab)}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Reviews Grid */}
                {displayedReviews.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '56px 20px', background: 'var(--ivory)', borderRadius: '8px', border: '1px solid var(--border)', marginBottom: '64px' }}>
                        <p style={{ color: 'var(--muted)', marginBottom: '18px' }}>
                            No reviews in this filter yet. Browse all {totalReviews}+ guest reviews, photos, and videos directly on Google Maps.
                        </p>
                        <a
                            href={GOOGLE_REVIEW_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-gold-luxury"
                        >
                            <i className="fab fa-google"></i> View All {totalReviews}+ Reviews on Google
                        </a>
                    </div>
                ) : (
                    <>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '28px', marginBottom: '40px' }}>
                            {displayedReviews.map((rev) => (
                                <article
                                    key={rev.id}
                                    className="hover-lift"
                                    style={{
                                        background: '#fff',
                                        border: '1px solid var(--border)',
                                        borderRadius: '8px',
                                        padding: '28px',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        justifyContent: 'space-between',
                                    }}
                                >
                                    <div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                                            <div style={{ color: 'var(--gold)', fontSize: '0.9rem' }}>
                                                {Array.from({ length: rev.rating }).map((_, i) => (
                                                    <i key={i} className="fas fa-star" style={{ marginRight: '3px' }}></i>
                                                ))}
                                            </div>
                                            <span style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--muted)', background: 'var(--ivory)', padding: '4px 10px', borderRadius: '20px' }}>
                                                {rev.source}
                                            </span>
                                        </div>
                                        {rev.text && (
                                            <p style={{ color: '#333', lineHeight: 1.7, fontSize: '0.95rem', fontStyle: 'italic', marginBottom: '16px' }}>
                                                &ldquo;{rev.text}&rdquo;
                                            </p>
                                        )}

                                        {/* Guest Photo & Video Thumbnails */}
                                        {((rev.photos && rev.photos.length > 0) || (rev.videos && rev.videos.length > 0)) && (
                                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '18px' }}>
                                                {(rev.photos || []).slice(0, 4).map((pUrl, idx) => (
                                                    <button
                                                        key={idx}
                                                        type="button"
                                                        onClick={() => setActiveMedia({ type: 'image', url: pUrl, author: rev.author })}
                                                        style={{
                                                            width: '64px',
                                                            height: '64px',
                                                            borderRadius: '6px',
                                                            overflow: 'hidden',
                                                            border: '1px solid var(--border)',
                                                            padding: 0,
                                                            cursor: 'zoom-in',
                                                            background: '#111',
                                                        }}
                                                        aria-label={`View photo by ${rev.author}`}
                                                    >
                                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                                        <img src={pUrl} alt={`Guest photo by ${rev.author}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                                    </button>
                                                ))}
                                                {(rev.videos || []).slice(0, 2).map((vUrl, idx) => (
                                                    <button
                                                        key={`vid-${idx}`}
                                                        type="button"
                                                        onClick={() => setActiveMedia({ type: 'video', url: vUrl, author: rev.author })}
                                                        style={{
                                                            width: '64px',
                                                            height: '64px',
                                                            borderRadius: '6px',
                                                            border: '1px solid var(--gold)',
                                                            background: 'var(--dark)',
                                                            color: 'var(--gold-light)',
                                                            cursor: 'pointer',
                                                            display: 'flex',
                                                            flexDirection: 'column',
                                                            alignItems: 'center',
                                                            justifyContent: 'center',
                                                            fontSize: '0.68rem',
                                                            gap: '4px',
                                                        }}
                                                        aria-label={`Play video by ${rev.author}`}
                                                    >
                                                        <i className="fas fa-play" style={{ fontSize: '0.95rem' }}></i>
                                                        <span>Video</span>
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                    <div style={{ borderTop: '1px solid var(--border)', paddingTop: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <div>
                                            <h3 style={{ fontFamily: 'var(--serif)', fontSize: '1.2rem', margin: 0 }}>{rev.author}</h3>
                                            <span style={{ fontSize: '0.78rem', color: 'var(--gold)' }}>{rev.stayType}</span>
                                        </div>
                                        <span style={{ fontSize: '0.76rem', color: '#666' }}>{rev.relativeTime}</span>
                                    </div>
                                </article>
                            ))}
                        </div>

                        <div style={{ textAlign: 'center', marginBottom: '72px', display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
                            {hasMore && (
                                <button
                                    type="button"
                                    onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                                    className="btn-outline-luxury"
                                >
                                    Load More Reviews ({filteredReviews.length - visibleCount} remaining)
                                </button>
                            )}
                            <a
                                href={GOOGLE_REVIEW_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-gold-luxury"
                            >
                                <i className="fab fa-google"></i> Read All {totalReviews}+ Reviews on Google
                            </a>
                        </div>
                    </>
                )}

                {/* Guest Feedback Submission Form */}
                <div
                    className="form-card-luxury"
                    style={{
                        maxWidth: '760px',
                        margin: '0 auto',
                        borderRadius: '8px',
                    }}
                >
                    <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                        <span className="section-label">Share Your Experience</span>
                        <h2 style={{ fontFamily: 'var(--serif)', fontSize: '2.2rem', marginBottom: '8px' }}>Leave Guest Feedback</h2>
                        <p style={{ color: 'var(--muted)', fontSize: '0.95rem' }}>
                            Stayed with us recently? We would love to hear about your experience in Mathura.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '18px' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
                            <div>
                                <label htmlFor="rev-name" style={{ display: 'block', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '6px', color: 'var(--muted)' }}>
                                    Your Name *
                                </label>
                                <input
                                    id="rev-name"
                                    type="text"
                                    required
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="e.g., Rohit Sharma"
                                    style={inputStyle}
                                />
                            </div>
                            <div>
                                <label htmlFor="rev-room" style={{ display: 'block', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '6px', color: 'var(--muted)' }}>
                                    Room / Suite Stayed In
                                </label>
                                <select
                                    id="rev-room"
                                    value={stayType}
                                    onChange={(e) => setStayType(e.target.value)}
                                    style={inputStyle}
                                >
                                    <option value="King Deluxe Room">King Deluxe Room</option>
                                    <option value="Family Suite">Family Suite (2 Interconnected)</option>
                                    <option value="Couples Deluxe Room">Couples Deluxe Room</option>
                                    <option value="Twin Bed Room">Twin Bed Room</option>
                                    <option value="Apartment Style Suite">Apartment Style Suite</option>
                                    <option value="Family Vacation Suite">Family Vacation Suite</option>
                                    <option value="Grand Royal Suite">Grand Royal Suite</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <span style={{ display: 'block', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px', color: 'var(--muted)' }}>
                                Your Rating
                            </span>
                            <div style={{ display: 'flex', gap: '8px' }}>
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <button
                                        key={star}
                                        type="button"
                                        onClick={() => setRating(star)}
                                        aria-label={`Rate ${star} stars`}
                                        style={{
                                            background: 'transparent',
                                            border: 'none',
                                            cursor: 'pointer',
                                            fontSize: '1.5rem',
                                            color: star <= rating ? 'var(--gold)' : '#ccc',
                                            transition: 'transform 0.15s ease',
                                        }}
                                    >
                                        <i className="fas fa-star"></i>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div>
                            <label htmlFor="rev-comment" style={{ display: 'block', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '6px', color: 'var(--muted)' }}>
                                Your Review *
                            </label>
                            <textarea
                                id="rev-comment"
                                required
                                rows={4}
                                value={comment}
                                onChange={(e) => setComment(e.target.value)}
                                placeholder="Tell us about the rooms, hospitality, pure vegetarian food, or location..."
                                style={{ ...inputStyle, resize: 'vertical' }}
                            />
                        </div>

                        {feedbackStatus && (
                            <div
                                style={{
                                    padding: '12px 16px',
                                    borderRadius: '4px',
                                    background: feedbackStatus.type === 'success' ? '#edf7ed' : '#fdecea',
                                    color: feedbackStatus.type === 'success' ? '#1e4620' : '#611a15',
                                    fontSize: '0.9rem',
                                }}
                            >
                                {feedbackStatus.text}
                            </div>
                        )}

                        <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', alignItems: 'center' }}>
                            <button type="submit" disabled={submitting} className="btn-gold-luxury">
                                {submitting ? 'Submitting...' : 'Submit Feedback'}
                            </button>
                            <a
                                href={GOOGLE_REVIEW_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-outline-luxury"
                            >
                                <i className="fab fa-google"></i> Post on Google Maps
                            </a>
                        </div>
                    </form>
                </div>
            </RevealWrapper>

            {/* Centered Media Modal for Review Photos & Videos */}
            {activeMedia && typeof document !== 'undefined' && createPortal(
                <div
                    className={`room-modal-backdrop ${mediaClosing ? 'closing' : ''}`}
                    onClick={closeMediaModal}
                >
                    <div className="room-modal-card" onClick={(e) => e.stopPropagation()}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 20px', borderBottom: '1px solid var(--border)', background: '#fff' }}>
                            <div>
                                <span style={{ fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '1.5px', color: 'var(--gold)', fontWeight: 700, display: 'block' }}>
                                    Guest Media
                                </span>
                                <h3 style={{ fontFamily: 'var(--serif)', fontSize: '1.25rem', margin: 0 }}>{activeMedia.author}</h3>
                            </div>
                            <button
                                type="button"
                                onClick={closeMediaModal}
                                aria-label="Close media"
                                style={{ width: '36px', height: '36px', borderRadius: '50%', border: '1px solid var(--border)', background: 'var(--ivory)', color: 'var(--dark)', fontSize: '1.3rem', cursor: 'pointer' }}
                            >
                                &times;
                            </button>
                        </div>
                        <div className="room-modal-stage" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#111' }}>
                            {activeMedia.type === 'video' ? (
                                <video src={activeMedia.url} controls autoPlay playsInline style={{ maxWidth: '100%', maxHeight: '100%' }} />
                            ) : (
                                /* eslint-disable-next-line @next/next/no-img-element */
                                <img src={activeMedia.url} alt={`Review media by ${activeMedia.author}`} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
                            )}
                        </div>
                    </div>
                </div>,
                document.body
            )}
        </main>
    );
}
