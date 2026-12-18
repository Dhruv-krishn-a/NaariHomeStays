"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import RevealWrapper from '@/components/RevealWrapper';
import VivantaHeading from '@/components/VivantaHeading';
import ReelsStrip from '@/components/ReelsStrip';
import { ROOMS, PROPERTY_INFO, buildAsiatechUrl } from '@/data/rooms';
import { PROPERTY_MEDIA } from '@/data/propertyMedia';

export default function Home() {
    const [arrivalDate, setArrivalDate] = useState('');
    const [departureDate, setDepartureDate] = useState('');
    const [todayStr, setTodayStr] = useState('');

    useEffect(() => {
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        const formatDate = (date) => {
            const offset = date.getTimezoneOffset() * 60000;
            return new Date(date.getTime() - offset).toISOString().split('T')[0];
        };

        const todayFormatted = formatDate(today);
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setTodayStr(todayFormatted);
        setArrivalDate(todayFormatted);
        setDepartureDate(formatDate(tomorrow));
    }, []);

    const featuredSlugs = ['king-deluxe', 'family-suite', 'grand-bedroom'];
    const featuredRooms = ROOMS.filter((r) => featuredSlugs.includes(r.slug));
    const bookingUrl = buildAsiatechUrl(arrivalDate, departureDate);

    return (
        <main className="luxury-home-final">
            {/* 1. Immersive Drone Hero */}
            <section className="hero-raffles">
                <video
                    className="hero-video-bg"
                    poster="/images/hero-poster.webp"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                    aria-label="Aerial drone tour of Naari Home Stay in Mathura"
                >
                    <source src="/videos/hero/homepage.mp4" type="video/mp4" />
                </video>
                <div className="hero-overlay"></div>
                <div className="hero-content hero-stagger">
                    <span style={{ letterSpacing: '5px', textTransform: 'uppercase', fontSize: '0.72rem', fontWeight: 600, color: 'var(--gold-light)' }}>
                        Dampier Nagar • Mathura
                    </span>
                    <h1>Naari Home Stay</h1>
                    <p style={{ letterSpacing: '3px', textTransform: 'uppercase', fontSize: '0.95rem', opacity: 0.92, color: 'white', marginBottom: '28px' }}>
                        A Sanctuary of Serenity in the Sacred City of Mathura
                    </p>
                    <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Link href="/rooms" className="btn-gold-luxury">
                            Explore 7 Rooms & Suites
                        </Link>
                    </div>
                </div>
            </section>

            <ReelsStrip />

            {/* 2. Interactive Asiatech Booking Bar */}
            <div className="booking-bar">
                <div className="booking-item">
                    <label htmlFor="home-arrival">Arrival Date</label>
                    <input
                        id="home-arrival"
                        type="date"
                        value={arrivalDate}
                        min={todayStr}
                        onChange={(e) => {
                            setArrivalDate(e.target.value);
                            if (departureDate && e.target.value > departureDate) {
                                setDepartureDate(e.target.value);
                            }
                        }}
                        onClick={(e) => { try { if (e.target.showPicker) e.target.showPicker(); } catch (_) {} }}
                    />
                </div>
                <div className="booking-item">
                    <label htmlFor="home-departure">Departure Date</label>
                    <input
                        id="home-departure"
                        type="date"
                        value={departureDate}
                        min={arrivalDate || todayStr}
                        onChange={(e) => setDepartureDate(e.target.value)}
                        onClick={(e) => { try { if (e.target.showPicker) e.target.showPicker(); } catch (_) {} }}
                    />
                </div>
                <a
                    href={bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold-luxury"
                    aria-label="Check Availability and Live Rates on Asiatech"
                >
                    Check Availability
                </a>
            </div>

            {/* 3. Heritage Narrative */}
            <RevealWrapper as="section" className="section-luxury container">
                <div className="grid-2">
                    <div className="hover-lift luxury-image-hover" style={{ position: 'relative', aspectRatio: '16 / 11', borderRadius: '6px', overflow: 'hidden', boxShadow: '0 20px 50px rgba(0,0,0,0.12)', background: 'var(--sand)' }}>
                        <Image
                            src="/images/exterior/sanctuary-entrance.webp"
                            alt="Grand arched stone entrance of Naari Home Stay in Dampier Nagar, Mathura"
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            style={{ objectFit: 'cover', objectPosition: 'center' }}
                            priority
                            quality={90}
                        />
                    </div>
                    <div className="text-block">
                        <span className="section-label" style={{ color: 'var(--indigo)' }}>Homestay Highlights</span>
                        <h2 className="vivanta-display" style={{ marginBottom: '22px' }}>
                            <span style={{ color: 'var(--indigo-soft)' }}>MATHURA&apos;S SOULFUL </span>
                            <span style={{ color: 'var(--indigo)' }}>SANCTUARY</span>
                        </h2>
                        <p style={{ fontSize: '1.05rem', color: 'var(--muted)', margin: '0 0 18px', lineHeight: 1.75 }}>
                            Nestled in the serene heart of Dampier Nagar, Mathura, Naari Home Stay brings refined boutique hospitality to the sacred land of Shri Krishna. Thoughtfully designed across 7 distinct rooms and suites, our residence pairs warm Indian hospitality with effortless modern convenience.
                        </p>
                        <p style={{ fontSize: '1.05rem', color: 'var(--muted)', marginBottom: '30px', lineHeight: 1.75 }}>
                            Just minutes from Mathura Junction Railway Station and Shri Krishna Janmabhoomi, return from your temple trail to quiet luxury, pure vegetarian dining (Satvik on request), and 24/7 personal care.
                        </p>
                        <Link href="/about" className="btn-outline-luxury">
                            Discover Our Story
                        </Link>
                    </div>
                </div>
            </RevealWrapper>

            {/* 3A. Dining & Balcony Evenings */}
            <RevealWrapper as="section" className="section-luxury dining-gallery-section">
                <div className="container">
                    <VivantaHeading
                        eyebrow="The Naari Table"
                        softText="DINING &"
                        strongText="BALCONY EVENINGS"
                        summary="Slow mornings, warm plates, and balcony conversations—our pure-vegetarian kitchen is made for lingering a little longer."
                    />
                    <div className="dining-gallery-grid">
                        {PROPERTY_MEDIA.home.dining.map((image, index) => (
                            <div className={`dining-gallery-card dining-gallery-card-${index + 1}`} key={image.src}>
                                <Image
                                    src={image.src}
                                    alt={index === 0 ? 'Balcony dining at Naari Home Stay' : 'Dining and hospitality at Naari Home Stay'}
                                    width={index === 2 ? 1199 : 1086}
                                    height={index === 2 ? 1312 : 1448}
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                    style={{ width: '100%', height: 'auto' }}
                                    quality={90}
                                />
                            </div>
                        ))}
                    </div>
                    <div style={{ textAlign: 'center', marginTop: '32px' }}>
                        <Link href="/menu" className="btn-outline-luxury">Explore Dining Delight</Link>
                    </div>
                </div>
            </RevealWrapper>

            {/* 4. Signature Living (3 Featured Suites, No Prices) */}
            <RevealWrapper as="section" className="section-luxury" style={{ background: 'var(--ivory)' }}>
                <div className="container">
                    <VivantaHeading
                        eyebrow="Accommodations"
                        softText="SIGNATURE"
                        strongText="LIVING"
                        summary="Seven thoughtfully appointed rooms and suites in Dampier Nagar—from intimate Couples Deluxe sanctuaries to our expansive Grand Royal Suite."
                        extraText="Check-in at 12:00 PM and Check-out at 11:00 AM, with 24-hour AC power backup, high-speed Wi-Fi, and live rates managed directly through Asiatech."
                    />
                    <div className="signature-room-list">
                        {featuredRooms.map((room) => (
                            <div key={room.slug} className="room-card-new">
                                <div className="signature-room-gallery">
                                    <div className="signature-room-gallery-main">
                                        <Image src={room.images[0]} alt={`${room.name} bedroom`} fill sizes="(max-width: 768px) 100vw, 30vw" quality={90} />
                                    </div>
                                    <div className="signature-room-gallery-side">
                                        {room.images.slice(1, 3).map((image, imageIndex) => (
                                            <div key={image} className="signature-room-gallery-small">
                                                <Image src={image} alt={`${room.name} photo ${imageIndex + 2}`} fill sizes="(max-width: 768px) 50vw, 18vw" quality={90} />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="content">
                                    <span className="section-label" style={{ marginBottom: '6px' }}>{room.subtitle}</span>
                                    <h3 style={{ fontFamily: 'var(--serif)', fontSize: '1.85rem', marginBottom: '12px' }}>{room.name}</h3>
                                    <p style={{ color: 'var(--muted)', fontSize: '0.94rem', marginBottom: '24px', lineHeight: 1.65 }}>
                                        {room.description}
                                    </p>
                                    <ul className="signature-room-highlights">
                                        {room.highlights.slice(0, 5).map((highlight) => <li key={highlight}><i className="fas fa-check" /> {highlight}</li>)}
                                    </ul>
                                    <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
                                        <Link
                                            href="/rooms"
                                            style={{ color: 'var(--gold)', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '2px', borderBottom: '1px solid var(--gold)', paddingBottom: '4px' }}
                                        >
                                            View Photos ({room.images.length})
                                        </Link>
                                        <a
                                            href={bookingUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn-gold-luxury"
                                            style={{ padding: '12px 22px' }}
                                        >
                                            Check Rates
                                        </a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div style={{ textAlign: 'center', marginTop: '48px' }}>
                        <Link href="/rooms" className="btn-outline-luxury">
                            Explore All 7 Rooms & Suites
                        </Link>
                    </div>
                </div>
            </RevealWrapper>

            {/* 5. Culinary Artistry */}
            <RevealWrapper as="section" className="full-width-parallax" style={{ backgroundImage: "url('/images/home/dining-inspired.webp')" }}>
                <div className="dining-overlay-box">
                    <span className="section-label">Pure Vegetarian Gastronomy</span>
                    <h2 className="display-title-large" style={{ margin: '12px 0 18px' }}>
                        Dining Inspired by <i>Braj Tradition</i>
                    </h2>
                    <p style={{ color: 'var(--muted)', fontSize: '1.02rem', marginBottom: '28px', lineHeight: 1.7 }}>
                        Savour wholesome, 100% pure vegetarian meals crafted in our Smart Kitchen & Rasoi alongside freshly brewed teas and artisanal treats from Naari Patisserie—served with 24-hour room service. <strong>Onion &amp; Garlic Free (Satvik)</strong> meals are happily prepared on prior request.
                    </p>
                    <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                        <Link href="/menu" className="btn-gold-luxury">
                            View Kitchen Menu
                        </Link>
                        <Link href="/amenities" className="btn-outline-luxury">
                            Explore Dining &amp; Facilities
                        </Link>
                    </div>
                </div>
            </RevealWrapper>

            {/* 6. World-Class Comfort */}
            <RevealWrapper as="section" className="section-luxury container">
                <VivantaHeading
                    eyebrow="Facilities & Care"
                    softText="CRAFTED FOR EFFORTLESS"
                    strongText="STAYS"
                    summary="Thoughtful amenities designed around spiritual travellers and families—combining pure vegetarian dining, a 24/7 Braj travel desk, and complete peace of mind."
                    extraText="Includes safe on-site car parking, laundry, 24-hour hot & cold water, CCTV security, and doctor-on-call support."
                />
                <div className="amenities-l-grid">
                    <div className="amenity-l-item">
                        <h3 style={{ fontFamily: 'var(--serif)', fontSize: '1.5rem', marginBottom: '12px' }}>Smart Kitchen & Rasoi</h3>
                        <p style={{ color: 'var(--muted)' }}>100% pure vegetarian home-style dining, patisserie treats, and dedicated kitchenettes in select suites.</p>
                    </div>
                    <div className="amenity-l-item">
                        <h3 style={{ fontFamily: 'var(--serif)', fontSize: '1.5rem', marginBottom: '12px' }}>Braj Travel Desk</h3>
                        <p style={{ color: 'var(--muted)' }}>Rail & bus reservations, private taxis, and guided darshan tours across Mathura, Vrindavan, Govardhan, and Barsana.</p>
                    </div>
                    <div className="amenity-l-item">
                        <h3 style={{ fontFamily: 'var(--serif)', fontSize: '1.5rem', marginBottom: '12px' }}>24/7 Wellness & Backup</h3>
                        <p style={{ color: 'var(--muted)' }}>Round-the-clock power backup for AC, 24-hour hot & cold water, and doctor-on-call assistance.</p>
                    </div>
                    <div className="amenity-l-item">
                        <h3 style={{ fontFamily: 'var(--serif)', fontSize: '1.5rem', marginBottom: '12px' }}>Safety & Security</h3>
                        <p style={{ color: 'var(--muted)' }}>24/7 security service, CCTV surveillance across common areas, and full fire safety compliance.</p>
                    </div>
                    <div className="amenity-l-item">
                        <h3 style={{ fontFamily: 'var(--serif)', fontSize: '1.5rem', marginBottom: '12px' }}>High-Speed Wi-Fi & TV</h3>
                        <p style={{ color: 'var(--muted)' }}>Complimentary wireless internet across all rooms and lounges, paired with flat-screen Cable & Smart TVs.</p>
                    </div>
                    <div className="amenity-l-item">
                        <h3 style={{ fontFamily: 'var(--serif)', fontSize: '1.5rem', marginBottom: '12px' }}>Parking & Housekeeping</h3>
                        <p style={{ color: 'var(--muted)' }}>Safe on-site car parking, laundry & dry cleaning, and attentive daily housekeeping.</p>
                    </div>
                </div>
            </RevealWrapper>

            {/* 7. Guest Experiences */}
            <RevealWrapper as="section" className="section-luxury" style={{ background: 'var(--indigo-deep)', color: 'white' }}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <VivantaHeading
                        eyebrow="Guest Reflections"
                        softText="WORDS OF"
                        strongText="APPRECIATION"
                        dark
                        centered
                    />
                    <div className="guest-quotes-grid">
                        <div className="guest-quote hover-lift">
                            <div style={{ color: 'var(--gold)', marginBottom: '18px' }}>
                                <i className="fas fa-star"></i> <i className="fas fa-star"></i> <i className="fas fa-star"></i> <i className="fas fa-star"></i> <i className="fas fa-star"></i>
                            </div>
                            <p style={{ fontStyle: 'italic', marginBottom: '20px', color: '#ddd', lineHeight: 1.7 }}>
                                &ldquo;An absolute sanctuary in Mathura. The rooms are spotless, the hospitality is warm and personal, and the pure vegetarian food was unforgettable.&rdquo;
                            </p>
                            <h4 style={{ textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.8rem', color: 'var(--gold-light)' }}>Rajesh K.</h4>
                        </div>
                        <div className="guest-quote hover-lift">
                            <div style={{ color: 'var(--gold)', marginBottom: '18px' }}>
                                <i className="fas fa-star"></i> <i className="fas fa-star"></i> <i className="fas fa-star"></i> <i className="fas fa-star"></i> <i className="fas fa-star"></i>
                            </div>
                            <p style={{ fontStyle: 'italic', marginBottom: '20px', color: '#ddd', lineHeight: 1.7 }}>
                                &ldquo;Being two minutes from Mathura Junction made our family pilgrimage effortless. The interconnected family suite gave us both space and comfort.&rdquo;
                            </p>
                            <h4 style={{ textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.8rem', color: 'var(--gold-light)' }}>Ananya S.</h4>
                        </div>
                    </div>
                </div>
            </RevealWrapper>

            {/* 8. Curated Braj Experiences */}
            <RevealWrapper as="section" className="section-luxury container">
                <VivantaHeading
                    eyebrow="Explore Braj Bhoomi"
                    softText="CURATED SPIRITUAL"
                    strongText="TRAILS"
                    summary="From Shri Krishna Janmabhoomi and Vishram Ghat in Mathura to Vrindavan, Govardhan, Barsana, and Gokul—explore 25 sacred landmarks curated by our travel desk."
                />
                <div className="braj-trails-grid">
                    <Link href="/places-to-visit#chapter-mathura" className="experience-card experience-trail-card" style={{ display: 'block' }}>
                        <Image src="/images/home/trails/yamuna-aarti.webp" alt="Yamuna Aarti at twilight in Mathura" width={1672} height={941} sizes="(max-width: 768px) 100vw, 50vw" style={{ width: '100%', height: 'auto' }} quality={90} />
                        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '32px', background: 'linear-gradient(to top, rgba(0,0,0,0.85), transparent)', color: 'white' }}>
                            <h3 style={{ fontFamily: 'var(--serif)', fontSize: '1.8rem', marginBottom: '8px' }}>Janmabhoomi & Yamuna Aarti</h3>
                            <p style={{ fontSize: '0.92rem', opacity: 0.9 }}>Visit Shri Krishna Janmabhoomi and witness the sacred evening Vishram Ghat Aarti in Mathura.</p>
                        </div>
                    </Link>
                    <Link href="/places-to-visit#chapter-vrindavan" className="experience-card experience-trail-card" style={{ display: 'block' }}>
                        <Image src="/images/home/trails/krishna-courtyard.webp" alt="Golden-hour Krishna temple courtyard in Vrindavan" width={1199} height={1312} sizes="(max-width: 768px) 100vw, 50vw" style={{ width: '100%', height: 'auto' }} quality={90} />
                        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '32px', background: 'linear-gradient(to top, rgba(0,0,0,0.85), transparent)', color: 'white' }}>
                            <h3 style={{ fontFamily: 'var(--serif)', fontSize: '1.8rem', marginBottom: '8px' }}>Vrindavan & Govardhan Trail</h3>
                            <p style={{ fontSize: '0.92rem', opacity: 0.9 }}>Seamless guided excursions to Banke Bihari, Prem Mandir, and Govardhan—then unwind on our terrace.</p>
                        </div>
                    </Link>
                </div>
                <div style={{ textAlign: 'center', marginTop: '40px' }}>
                    <Link href="/places-to-visit" className="btn-outline-luxury">
                        Explore All 25 Places in Braj
                    </Link>
                </div>
            </RevealWrapper>

            {/* 9. Immersive Location Map */}
            <RevealWrapper as="section" className="location-full-immersive">
                <div className="map-layer">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14163.535940387532!2d77.67139151527784!3d27.493976868625907!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397371183359d9f5%3A0xc3af7dc31154c153!2sNaari%20Hotel%20%26%20Home%20Stay!5e0!3m2!1sen!2sin!4v1716982939918!5m2!1sen!2sin"
                        allowFullScreen=""
                        loading="lazy"
                        aria-label="Google Map Location of Naari Home Stay Mathura"
                        title="Google Map Location"
                    ></iframe>
                </div>
                <div className="floating-card">
                    <span className="section-label">Location</span>
                    <h2 style={{ fontFamily: 'var(--serif)', fontSize: '2.5rem', marginBottom: '20px' }}>
                        Heart of Mathura City
                    </h2>
                    <p style={{ marginBottom: '18px', color: 'var(--muted)', lineHeight: 1.65 }}>
                        {PROPERTY_INFO.addressLine1}, {PROPERTY_INFO.addressLine2}, {PROPERTY_INFO.city}, {PROPERTY_INFO.state} - {PROPERTY_INFO.postalCode}.
                    </p>
                    <div className="location-details-flex">
                        <div>
                            <h6 style={{ color: 'var(--gold)', fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '1.5px' }}>Mathura Junction</h6>
                            <p style={{ fontSize: '0.88rem', margin: 0, fontWeight: 600 }}>2-Minute Drive</p>
                        </div>
                        <div>
                            <h6 style={{ color: 'var(--gold)', fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '1.5px' }}>Check-In / Out</h6>
                            <p style={{ fontSize: '0.88rem', margin: 0, fontWeight: 600 }}>12:00 PM / 11:00 AM</p>
                        </div>
                    </div>
                    <a
                        href={PROPERTY_INFO.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-gold-luxury"
                        style={{ marginTop: '12px' }}
                    >
                        Get Directions
                    </a>
                </div>
            </RevealWrapper>
        </main>
    );
}
