"use client";
import React, { useState, useMemo, useRef } from 'react';
import Image from 'next/image';
import { PLACES, NAARI_COORDS, haversineKm } from '@/data/places';

const CHAPTER_META = [
    {
        region: "Mathura",
        roman: "I",
        subtitle: "The Sacred Birthplace",
        intro: "Walk the ancient lanes along the Yamuna where Shri Krishna appeared—from the revered Garbha Griha to the evening lamps of Vishram Ghat.",
    },
    {
        region: "Vrindavan",
        roman: "II",
        subtitle: "Groves of Eternal Devotion",
        intro: "Five thousand temples echoing with timeless kirtan—from 16th-century Goswami shrines and mystical Nidhivan to illuminated Prem Mandir.",
    },
    {
        region: "Govardhan",
        roman: "III",
        subtitle: "The Sacred Hill & Kunds",
        intro: "Encircle the sacred Giriraj Hill, tranquil sandstone chhatris of Kusum Sarovar, and the twin waters of Radha Kund and Shyam Kund.",
    },
    {
        region: "Barsana",
        roman: "IV",
        subtitle: "Royal Abode of Shri Radha",
        intro: "Ascend Brahmagiri Hill to Ladli Ji Temple and admire the serene marble artistry of Kirti Mandir.",
    },
    {
        region: "Gokul",
        roman: "V",
        subtitle: "Childhood Pastimes by the Yamuna",
        intro: "Step onto the soft sands of Raman Reti, the 84 carved pillars of Nanda Bhavan, and the quiet riverbank of Brahmand Ghat.",
    },
];

const BRAJ_ITINERARY = [
    {
        day: 'Day 01',
        title: 'Mathura & Gokul',
        kicker: 'Start from Gokul in the morning',
        route: 'Gokul → Mathura',
        chapter: 'chapter-mathura',
        image: '/images/places/raman-reti/1.webp',
        alt: 'Raman Reti in Gokul',
        stops: [
            ['08:00 AM', 'Nanda Bhavan'],
            ['08:45 AM', 'Raman Reti'],
            ['11:00 AM', 'Shri Krishna Janmabhoomi'],
            ['12:00 PM', 'Dwarkadhish Mandir'],
            ['01:00 PM', 'Vishram Ghat'],
        ],
    },
    {
        day: 'Day 02',
        title: 'Vrindavan',
        kicker: 'Start from Banke Bihari Temple',
        route: 'Temple lanes → Prem Mandir',
        chapter: 'chapter-vrindavan',
        image: '/images/places/banke-bihari/1.webp',
        alt: 'Banke Bihari Temple in Vrindavan',
        stops: [
            ['08:00 AM', 'Bankey Bihari Mandir'],
            ['08:45 AM', 'Radha Vallabh Mandir'],
            ['09:30 AM', 'Radha Raman Mandir'],
            ['10:30 AM', 'Radha Damodar Mandir'],
            ['11:30 AM', 'Nidhivan'],
            ['01:00 PM', 'Rangji Temple'],
            ['02:00 PM', 'Char Dham'],
            ['04:00 PM', 'Prem Mandir'],
            ['05:00 PM', 'ISKCON Mandir'],
        ],
    },
    {
        day: 'Day 03',
        title: 'Govardhan & Barsana',
        kicker: 'End at Nandgaon for a sunset drive',
        route: 'Govardhan → Barsana → Nandgaon',
        chapter: 'chapter-govardhan',
        image: '/images/places/kusum-sarovar/1.webp',
        alt: 'Kusum Sarovar in Govardhan',
        stops: [
            ['08:00 AM', 'Dan Ghati'],
            ['09:00 AM', 'Puchhri ka Lotha'],
            ['10:00 AM', 'Shreenath Ji Mandir'],
            ['11:00 AM', 'Jatipura'],
            ['12:00 PM', 'Mukharbind'],
            ['01:00 PM', 'Radha Kund'],
            ['02:00 PM', 'Shyam Kund'],
            ['03:00 PM', 'Mansi Ganga'],
            ['04:00 PM', 'Radha Rani Temple, Barsana'],
            ['05:00 PM', 'Kirti Mandir'],
            ['06:00 PM', 'Nandgaon'],
        ],
    },
];

function ChapterShowcase({ chapter, places, reversed, referenceCoords, onSelectGlobal }) {
    const [selectedSlug, setSelectedSlug] = useState(places[0]?.slug);
    const [photoIndex, setPhotoIndex] = useState(0);
    const touchStartX = useRef(null);

    const activePlace = places.find((p) => p.slug === selectedSlug) || places[0];
    if (!activePlace) return null;

    const totalPhotos = activePlace.images.length;
    const distanceKm = haversineKm(referenceCoords.lat, referenceCoords.lng, activePlace.lat, activePlace.lng);

    const handleSelectPlace = (slug) => {
        setSelectedSlug(slug);
        setPhotoIndex(0);
        if (onSelectGlobal) onSelectGlobal(slug);
    };

    const prevPhoto = () => setPhotoIndex((i) => (i === 0 ? totalPhotos - 1 : i - 1));
    const nextPhoto = () => setPhotoIndex((i) => (i === totalPhotos - 1 ? 0 : i + 1));

    const mapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${activePlace.lat},${activePlace.lng}`;
    const tourWhatsappUrl = `https://wa.me/919359923689?text=${encodeURIComponent(
        `Namaste! I am staying at Naari Home Stay and would like to arrange a taxi / guided visit to *${activePlace.name}* (${activePlace.region}).`
    )}`;

    return (
        <section id={`chapter-${chapter.region.toLowerCase()}`} className="chapter-section">
            <div className="container">
                {/* Chapter Header */}
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '20px', marginBottom: '44px' }}>
                    <div style={{ maxWidth: '680px' }}>
                        <span className="section-label" style={{ color: 'var(--indigo)' }}>
                            Chapter {chapter.roman} • {chapter.subtitle}
                        </span>
                        <h2 className="vivanta-display" style={{ margin: 0 }}>
                            <span style={{ color: 'var(--indigo-soft)' }}>SACRED </span>
                            <span style={{ color: 'var(--indigo)' }}>{chapter.region}</span>
                        </h2>
                        <p style={{ color: 'var(--muted)', marginTop: '12px', fontSize: '1rem', lineHeight: 1.7 }}>
                            {chapter.intro}
                        </p>
                    </div>
                    <div style={{ fontFamily: 'var(--serif)', fontSize: '1.1rem', color: 'var(--gold)', fontStyle: 'italic' }}>
                        {places.length} Sacred Landmarks
                    </div>
                </div>

                {/* Asymmetric Split Stage (Zero Cards) */}
                <div className={`chapter-grid ${reversed ? 'reversed' : ''}`}>
                    {/* Visual & Story Stage */}
                    <div className="chapter-stage">
                        <div
                            className="chapter-stage-media"
                            onTouchStart={(e) => { touchStartX.current = e.touches[0].clientX; }}
                            onTouchEnd={(e) => {
                                if (touchStartX.current === null) return;
                                const diff = touchStartX.current - e.changedTouches[0].clientX;
                                if (Math.abs(diff) > 40) {
                                    if (diff > 0) nextPhoto();
                                    else prevPhoto();
                                }
                                touchStartX.current = null;
                            }}
                        >
                            <Image
                                key={activePlace.images[photoIndex]}
                                src={activePlace.images[photoIndex]}
                                alt={`${activePlace.name} in ${activePlace.region}`}
                                fill
                                sizes="(max-width: 1024px) 100vw, 55vw"
                                style={{ objectFit: 'cover', transition: 'opacity 0.4s ease' }}
                            />
                            <div
                                style={{
                                    position: 'absolute',
                                    inset: 0,
                                    background: 'linear-gradient(to top, rgba(0,0,0,0.72) 0%, transparent 45%)',
                                    pointerEvents: 'none',
                                }}
                            />
                            <div style={{ position: 'absolute', bottom: '20px', left: '24px', right: '24px', color: '#fff', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '12px', zIndex: 3 }}>
                                <div>
                                    <span style={{ fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--gold-light)', display: 'block', marginBottom: '4px' }}>
                                        {distanceKm.toFixed(1)} km away • {activePlace.region}
                                    </span>
                                    <h3 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(1.5rem, 2.5vw, 2.1rem)', margin: 0 }}>
                                        {activePlace.name}
                                    </h3>
                                </div>
                                {totalPhotos > 1 && (
                                    <div style={{ display: 'flex', gap: '8px' }}>
                                        <button
                                            type="button"
                                            onClick={prevPhoto}
                                            aria-label="Previous photo"
                                            style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'rgba(17,17,17,0.7)', border: '1px solid rgba(255,255,255,0.3)', color: '#fff', cursor: 'pointer' }}
                                        >
                                            <i className="fas fa-chevron-left"></i>
                                        </button>
                                        <button
                                            type="button"
                                            onClick={nextPhoto}
                                            aria-label="Next photo"
                                            style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'rgba(17,17,17,0.7)', border: '1px solid rgba(255,255,255,0.3)', color: '#fff', cursor: 'pointer' }}
                                        >
                                            <i className="fas fa-chevron-right"></i>
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Filmstrip Thumbnails */}
                        {totalPhotos > 1 && (
                            <div className="chapter-filmstrip">
                                {activePlace.images.map((src, idx) => (
                                    <div
                                        key={`${activePlace.slug}-thumb-${idx}`}
                                        className={`chapter-thumb ${idx === photoIndex ? 'active' : ''}`}
                                        onClick={() => setPhotoIndex(idx)}
                                    >
                                        <Image src={src} alt="" fill sizes="160px" style={{ objectFit: 'cover' }} />
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Editorial Story & Actions (No Box/Card) */}
                        <div style={{ marginTop: '28px' }}>
                            <p style={{ fontSize: '0.82rem', color: 'var(--gold)', fontWeight: 600, letterSpacing: '0.5px', marginBottom: '10px' }}>
                                <i className="far fa-clock" style={{ marginRight: '8px' }}></i>
                                Darshan &amp; Visiting Hours: {activePlace.timings}
                            </p>
                            <p style={{ color: '#333', fontSize: '1.02rem', lineHeight: 1.75, marginBottom: '14px' }}>
                                {activePlace.description}
                            </p>
                            <p style={{ color: 'var(--muted)', fontSize: '0.92rem', lineHeight: 1.65, borderLeft: '2px solid var(--gold)', paddingLeft: '14px', marginBottom: '24px' }}>
                                <em>Traveller Note:</em> {activePlace.tip}
                            </p>
                            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', alignItems: 'center' }}>
                                <a
                                    href={mapsDirectionsUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-gold-luxury"
                                >
                                    <i className="fas fa-directions"></i> Get Directions
                                </a>
                                <a
                                    href={tourWhatsappUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{
                                        fontSize: '0.78rem',
                                        textTransform: 'uppercase',
                                        letterSpacing: '2px',
                                        fontWeight: 700,
                                        color: 'var(--dark)',
                                        borderBottom: '1px solid var(--gold)',
                                        paddingBottom: '4px',
                                    }}
                                >
                                    <i className="fab fa-whatsapp" style={{ color: '#25D366', marginRight: '8px' }}></i>
                                    Arrange Cab / Guide
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Architectural Index Rail */}
                    <div className="chapter-index">
                        <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '3px', color: 'var(--muted)', marginBottom: '12px', paddingBottom: '10px', borderBottom: '1px solid var(--dark)' }}>
                            Select a Landmark in {chapter.region}
                        </div>
                        <div>
                            {places.map((p, idx) => {
                                const dist = haversineKm(referenceCoords.lat, referenceCoords.lng, p.lat, p.lng);
                                const isActive = p.slug === activePlace.slug;
                                return (
                                    <button
                                        key={p.slug}
                                        type="button"
                                        className={`chapter-list-item ${isActive ? 'active' : ''}`}
                                        onClick={() => handleSelectPlace(p.slug)}
                                    >
                                        <span className="chapter-list-num">{String(idx + 1).padStart(2, '0')}</span>
                                        <span className="chapter-list-name">{p.name}</span>
                                        <span className="chapter-list-dist">{dist.toFixed(1)} km</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default function PlacesToVisit() {
    const [userCoords, setUserCoords] = useState(null);
    const [locating, setLocating] = useState(false);
    const [locError, setLocError] = useState(null);
    const [sortByNearest, setSortByNearest] = useState(false);

    const referenceCoords = userCoords || NAARI_COORDS;

    const handleLocateMe = () => {
        if (!navigator.geolocation) {
            setLocError('Geolocation is not supported by your browser.');
            return;
        }
        setLocating(true);
        setLocError(null);
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                setUserCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
                setSortByNearest(true);
                setLocating(false);
            },
            () => {
                setLocError('Location permission denied. Showing distances from Naari Home Stay, Mathura.');
                setLocating(false);
            },
            { enableHighAccuracy: true, timeout: 8000 }
        );
    };

    const nearestThree = useMemo(() => {
        return [...PLACES]
            .map((p) => ({
                ...p,
                distanceKm: haversineKm(referenceCoords.lat, referenceCoords.lng, p.lat, p.lng),
            }))
            .sort((a, b) => a.distanceKm - b.distanceKm)
            .slice(0, 4);
    }, [referenceCoords]);

    const chaptersWithPlaces = useMemo(() => {
        return CHAPTER_META.map((ch) => {
            const list = PLACES.filter((p) => p.region === ch.region);
            if (sortByNearest) {
                list.sort(
                    (a, b) =>
                        haversineKm(referenceCoords.lat, referenceCoords.lng, a.lat, a.lng) -
                        haversineKm(referenceCoords.lat, referenceCoords.lng, b.lat, b.lng)
                );
            }
            return { chapter: ch, places: list };
        });
    }, [sortByNearest, referenceCoords]);

    return (
        <main className="secondary-page" style={{ paddingBottom: 0 }}>
            {/* 1. Editorial Hero Banner */}
            <section
                style={{
                    position: 'relative',
                    minHeight: '58vh',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: '#111',
                    color: '#fff',
                    overflow: 'hidden',
                    textAlign: 'center',
                    padding: 'clamp(48px, 8vw, 80px) 18px',
                }}
            >
                <Image
                    src="/images/banner-brij.jpg"
                    alt="Sacred Braj Bhoomi — Mathura, Vrindavan, Govardhan, Barsana & Gokul"
                    fill
                    sizes="100vw"
                    style={{ objectFit: 'cover', opacity: 0.42 }}
                    priority
                />
                <div style={{ position: 'relative', zIndex: 2, maxWidth: '820px' }}>
                    <span className="section-label" style={{ color: 'var(--gold-light)' }}>
                        Naari Home Stay • Curated Braj Yatra
                    </span>
                    <h1 className="vivanta-display" style={{ fontSize: 'clamp(2.6rem, 5.5vw, 4.8rem)', lineHeight: 1.04, marginBottom: '20px' }}>
                        <span style={{ color: 'var(--gold-light)' }}>3 DAYS PLAN • </span>
                        <span style={{ color: '#ffffff' }}>BRAJ YATRA</span>
                    </h1>
                    <p style={{ color: '#e2ded5', fontSize: '1.08rem', lineHeight: 1.7, maxWidth: '640px', margin: '0 auto 30px' }}>
                        A beautifully paced temple trail through Mathura, Vrindavan, Govardhan, Barsana, Gokul, and Nandgaon—planned by our Braj travel desk.
                    </p>
                    <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <button
                            type="button"
                            onClick={handleLocateMe}
                            disabled={locating}
                            className="btn-gold-luxury"
                        >
                            <i className="fas fa-crosshairs"></i>
                            {locating ? 'Detecting GPS...' : userCoords ? 'Refresh My GPS Location' : 'Measure From My Location'}
                        </button>
                    </div>
                    {locError && (
                        <p style={{ color: '#f5c2c2', fontSize: '0.85rem', marginTop: '14px' }}>{locError}</p>
                    )}
                </div>
            </section>

            {/* 2. Three-day itinerary inspired by the Braj Yatra plan */}
            <section className="braj-itinerary-section" aria-labelledby="braj-itinerary-title">
                <div className="container">
                    <div className="braj-itinerary-intro">
                        <div>
                            <span className="section-label">The sacred route</span>
                            <h2 id="braj-itinerary-title" className="vivanta-display">
                                <span>Experience </span><em>Braj</em>
                            </h2>
                        </div>
                        <p>Three unhurried days, arranged around darshan windows, golden-hour ghats, and the gentle rhythm of Braj.</p>
                    </div>
                    <div className="braj-route-line" aria-label="Braj route">
                        {['Gokul', 'Mathura', 'Vrindavan', 'Govardhan', 'Barsana', 'Nandgaon'].map((stop, index) => (
                            <React.Fragment key={stop}>
                                <span className="braj-route-stop"><i className="fas fa-circle" />{stop}</span>
                                {index < 5 && <span className="braj-route-connector" aria-hidden="true" />}
                            </React.Fragment>
                        ))}
                    </div>
                    <div className="braj-day-grid">
                        {BRAJ_ITINERARY.map((day) => (
                            <article className="braj-day-card" key={day.day}>
                                <div className="braj-day-image">
                                    <Image src={day.image} alt={day.alt} fill sizes="(max-width: 768px) 100vw, 33vw" priority={day.day === 'Day 01'} />
                                    <div className="braj-day-image-shade" />
                                    <div className="braj-day-image-label"><span>{day.day}</span><strong>{day.title}</strong></div>
                                </div>
                                <div className="braj-day-body">
                                    <p className="braj-day-kicker">{day.kicker}</p>
                                    <p className="braj-day-route"><i className="fas fa-route" /> {day.route}</p>
                                    <div className="braj-stop-list">
                                        {day.stops.map(([time, name]) => (
                                            <div className="braj-stop" key={`${day.day}-${time}-${name}`}>
                                                <span className="braj-stop-time">{time}</span>
                                                <span>{name}</span>
                                            </div>
                                        ))}
                                    </div>
                                    <a className="braj-day-action" href={`#${day.chapter}`}>Explore landmarks <i className="fas fa-arrow-right" /></a>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* 3. Sticky Chapter Navigation */}
            <nav className="chapter-nav-sticky" aria-label="Braj Chapters">
                <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', gap: '20px', overflowX: 'auto', scrollbarWidth: 'none', padding: '4px 0', maxWidth: '100%' }}>
                        {CHAPTER_META.map((ch) => (
                            <a
                                key={ch.region}
                                href={`#chapter-${ch.region.toLowerCase()}`}
                                style={{
                                    fontSize: '0.74rem',
                                    textTransform: 'uppercase',
                                    letterSpacing: '2px',
                                    fontWeight: 600,
                                    color: 'var(--dark)',
                                    whiteSpace: 'nowrap',
                                }}
                            >
                                <span style={{ color: 'var(--gold)', marginRight: '6px' }}>{ch.roman}.</span>
                                {ch.region}
                            </a>
                        ))}
                    </div>
                    <span style={{ fontSize: '0.74rem', color: 'var(--muted)', letterSpacing: '1px', textTransform: 'uppercase' }}>
                        {userCoords ? 'GPS Active • Live Distances' : 'From Naari Home Stay'}
                    </span>
                </div>
            </nav>

            {/* 3. Closest to You Editorial Strip */}
            <section style={{ background: 'var(--ivory)', padding: '40px 0', borderBottom: '1px solid var(--border)' }}>
                <div className="container">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
                        <span className="section-label" style={{ marginBottom: 0 }}>
                            {userCoords ? 'Closest to Your Current Location' : 'Closest to Naari Home Stay'}
                        </span>
                        <button
                            type="button"
                            onClick={() => setSortByNearest((s) => !s)}
                            style={{ background: 'none', border: 'none', color: 'var(--gold)', fontSize: '0.76rem', textTransform: 'uppercase', letterSpacing: '1.5px', fontWeight: 700, cursor: 'pointer' }}
                        >
                            {sortByNearest ? 'Chapters Sorted by Nearest ✓' : 'Sort Chapters by Nearest'}
                        </button>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px' }}>
                        {nearestThree.map((p, idx) => (
                            <a
                                key={p.slug}
                                href={`#chapter-${p.region.toLowerCase()}`}
                                style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    borderLeft: '2px solid var(--gold)',
                                    paddingLeft: '14px',
                                }}
                            >
                                <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '1.5px', color: 'var(--gold)', fontWeight: 700 }}>
                                    0{idx + 1} • {p.distanceKm.toFixed(1)} km away
                                </span>
                                <span style={{ fontFamily: 'var(--serif)', fontSize: '1.3rem', color: 'var(--dark)', marginTop: '4px' }}>
                                    {p.name}
                                </span>
                                <span style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>{p.region}</span>
                            </a>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. Five Editorial Chapters (Zero Cards) */}
            {chaptersWithPlaces.map(({ chapter, places }, idx) => (
                <ChapterShowcase
                    key={chapter.region}
                    chapter={chapter}
                    places={places}
                    reversed={idx % 2 === 1}
                    referenceCoords={referenceCoords}
                />
            ))}

            {/* 5. Travel Desk Closing Banner */}
            <section style={{ background: 'var(--dark)', color: '#fff', padding: '88px 24px', textAlign: 'center' }}>
                <div className="container" style={{ maxWidth: '720px' }}>
                    <span className="section-label" style={{ color: 'var(--gold-light)' }}>Braj Travel Desk</span>
                    <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '16px' }}>
                        Curated Private Darshan &amp; Transport
                    </h2>
                    <p style={{ color: '#ccc', fontSize: '1.02rem', lineHeight: 1.75, marginBottom: '32px' }}>
                        From early-morning Banke Bihari darshan to a serene Govardhan Parikrama or Vishram Ghat evening aarti, our in-house desk arranges private cabs, e-rickshaws, and local guides directly from Naari Home Stay.
                    </p>
                    <a
                        href="https://wa.me/919359923689?text=Namaste!%20I%20would%20like%20to%20plan%20a%20Braj%20Darshan%20tour%20from%20Naari%20Home%20Stay."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-gold-luxury"
                    >
                        <i className="fab fa-whatsapp"></i> Plan My Braj Yatra
                    </a>
                </div>
            </section>
        </main>
    );
}
