"use client";
import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

import RevealWrapper from '@/components/RevealWrapper';

export default function Home() {
    const tourVideos = [
        "/videos/vrindavan_1.mp4",
        "/videos/vrindavan_2.mp4",
        "/videos/vrindavan_3.mp4",
        "/videos/vrindavan_4.mp4",
        "/videos/vrindavan_5.mp4",
        "/videos/vrindavan_6.mp4"
    ];
    const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
    const [fade, setFade] = useState(1);
    const videoRef = useRef(null);

    // Smooth transition logic for the short clips
    const handleTimeUpdate = () => {
        if (videoRef.current) {
            const timeLeft = videoRef.current.duration - videoRef.current.currentTime;
            if (timeLeft < 0.2) {
                setFade(0.5); // Slight fade before swapping
            }
        }
    };

    const handleVideoEnded = () => {
        setCurrentVideoIndex((prev) => (prev + 1) % tourVideos.length);
        setFade(1);
    };

    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.load();
            videoRef.current.play().catch(e => console.log('Autoplay prevented:', e));
        }
    }, [currentVideoIndex]);

    // State for interactive date pickers
    const [arrivalDate, setArrivalDate] = useState('');
    const [departureDate, setDepartureDate] = useState('');

    // Pre-fill dates to Today and Tomorrow on mount to avoid 'dd/mm/yyyy' placeholders
    useEffect(() => {
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        
        // Adjust for local timezone offset before converting to ISO
        const formatDate = (date) => {
            const offset = date.getTimezoneOffset() * 60000;
            return new Date(date.getTime() - offset).toISOString().split('T')[0];
        };
        
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setArrivalDate(formatDate(today));
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setDepartureDate(formatDate(tomorrow));
    }, []);

    const getBookingUrl = () => {
        let url = "https://bookings.asiatech.in/?page=8596&type=website";
        if (arrivalDate) url += `&checkin=${arrivalDate}`;
        if (departureDate) url += `&checkout=${departureDate}`;
        return url;
    };


    return (
        <main className="luxury-home-final">
            {/* 1. Immersive Hero */}
            <section className="hero-raffles">
                <video
                    ref={videoRef}
                    className="hero-video-bg"
                    style={{ opacity: fade, transition: 'opacity 0.2s ease-in-out', objectFit: 'cover', width: '100%', height: '100%', position: 'absolute', top: 0, left: 0, zIndex: 0 }}
                    autoPlay
                    muted
                    playsInline
                    onTimeUpdate={handleTimeUpdate}
                    onEnded={handleVideoEnded}
                    aria-label="Cinematic scenes of Mathura and Vrindavan"
                >
                    <source src={tourVideos[currentVideoIndex]} type="video/mp4" />
                </video>
                <div className="hero-overlay"></div>
                <div className="hero-content reveal-on-scroll active" style={{ zIndex: 2, textAlign: 'center' }}>
                    <span style={{ letterSpacing: '5px', textTransform: 'uppercase', fontSize: '0.7rem', fontWeight: 700, color: 'white' }}>Excellence in Hospitality</span>
                    <h1 style={{ color: 'white', fontSize: '4rem', margin: '20px 0', fontFamily: 'var(--serif)' }}>Naari Home Stay</h1>
                    <p style={{ letterSpacing: '3px', textTransform: 'uppercase', fontSize: '1rem', opacity: 0.9, color: 'white' }}>Sanctuary of Serenity in Mathura</p>
                </div>
            </section>
            
            {/* Fixed Interactive Booking Bar */}
            <div className="booking-bar">
                <div className="booking-item">
                    <label style={{ display: 'block', color: 'rgba(255,255,255,0.7)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '5px' }}>Arrival</label>
                    <input 
                        type="date" 
                        value={arrivalDate} 
                        onChange={(e) => setArrivalDate(e.target.value)} 
                        style={{ background: 'transparent', border: 'none', color: 'white', fontSize: '1rem', fontFamily: 'var(--sans)', outline: 'none' }}
                    />
                </div>
                <div className="booking-item">
                    <label style={{ display: 'block', color: 'rgba(255,255,255,0.7)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '5px' }}>Departure</label>
                    <input 
                        type="date" 
                        value={departureDate} 
                        onChange={(e) => setDepartureDate(e.target.value)} 
                        style={{ background: 'transparent', border: 'none', color: 'white', fontSize: '1rem', fontFamily: 'var(--sans)', outline: 'none' }}
                    />
                </div>
                <a href={getBookingUrl()} target="_blank" rel="noopener noreferrer" className="btn-gold-luxury" aria-label="Check Availability">Check Availability</a>
            </div>

            {/* 2. Heritage Narrative */}
            <RevealWrapper as="section" className="section-luxury container">
                <div className="grid-2">
                    <div className="reveal-frame image-frame-tall">
                        <Image src="/images/family-vacation-suite.jpg" alt="Heritage Excellence" fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" style={{ objectFit: 'cover', borderRadius: '4px' }} priority />
                    </div>
                    <div className="text-block">
                        <span className="section-label">Our Heritage</span>
                        <h2 className="display-title-large">A Legacy of <i>grace</i> & Service</h2>
                        <p style={{ fontSize: '1.1rem', color: '#555', margin: '30px 0' }}>
                            Ours is a masterclass in tranquility. Combining timeless Indian grace with the precision of modern convenience, Naari Home Stay is the definitive choice for the discerning global traveller.
                        </p>
                        <Link href="/about" className="btn-gold-luxury" style={{ background: 'transparent', border: '1px solid #1a1a1a', color: '#1a1a1a' }}>
                            Discover More
                        </Link>
                    </div>
                </div>
            </RevealWrapper>

            {/* 3. Signature Living */}
            <RevealWrapper as="section" className="section-luxury" style={{ background: '#F9F7F3' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '80px' }}>
                        <span className="section-label">Accommodations</span>
                        <h2 className="display-title-large">Essence of place</h2>
                    </div>
                    <div className="room-grid-luxury">
                        <div className="room-card-l">
                            <div className="reveal-frame image-frame-standard">
                                <Image src="/images/king-size.jpg" alt="The Signature King Suite" fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" style={{ objectFit: 'cover' }} />
                            </div>
                            <div style={{ paddingTop: '25px' }}>
                                <h3 style={{ fontFamily: 'var(--serif)', fontSize: '2.2rem', marginBottom: '15px' }}>The Signature King</h3>
                                <p style={{ color: '#666', marginBottom: '25px' }}>Deluxe AC Bedroom featuring a King Size Bed. A sanctuary for solo travellers or couples seeking <strong>absolute luxury</strong>.</p>
                                <div style={{ marginBottom: '20px', fontFamily: 'var(--serif)', fontSize: '1.2rem' }}>
                                    <del>₹4,500/night</del> <strong>₹3,200/night</strong>
                                </div>
                                <Link href="/rooms" style={{ color: '#BC9D6A', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '2px', borderBottom: '2px solid', paddingBottom: '8px' }}>
                                    Discover Suite
                                </Link>
                            </div>
                        </div>
                        <div className="room-card-l">
                            <div className="reveal-frame image-frame-standard">
                                <Image src="/images/family-suite-interconnected-king-deluxe-bedroom.jpg" alt="Grand Royal Family Suite" fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" style={{ objectFit: 'cover' }} />
                            </div>
                            <div style={{ paddingTop: '25px' }}>
                                <h3 style={{ fontFamily: 'var(--serif)', fontSize: '2.2rem', marginBottom: '15px' }}>Grand Royal Family Suite</h3>
                                <p style={{ color: '#666', marginBottom: '25px' }}>Interconnected living spaces combining two king deluxe rooms. Designed for collective family <strong>warmth & togetherness</strong>.</p>
                                <div style={{ marginBottom: '20px', fontFamily: 'var(--serif)', fontSize: '1.2rem' }}>
                                    <del>₹8,000/night</del> <strong>₹6,500/night</strong>
                                </div>
                                <Link href="/rooms" style={{ color: '#BC9D6A', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '2px', borderBottom: '2px solid', paddingBottom: '8px' }}>
                                    Discover Suite
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </RevealWrapper>

            {/* 5. Culinary Artistry - Replaced Image for better context */}
            <RevealWrapper as="section" className="full-width-parallax" style={{ backgroundImage: "url('/images/banner-brij.jpg')" }}>
                <div className="dining-overlay-box">
                    <span className="section-label">Gastronomy</span>
                    <h2 className="display-title-large" style={{ margin: '20px 0' }}>DINING INSPIRED BY <i>tradition</i></h2>
                    <p style={{ color: '#666', fontSize: '1.1rem', marginBottom: '30px' }}>Relish the real taste of Mathura at Naari Patisserie and our Smart Kitchen. <strong>Pure vegetarian excellence</strong> in every single bite.</p>
                    <Link href="/amenities" className="btn-gold-luxury" style={{ background: '#1a1a1a', color: 'white' }}>
                        Explore Dining
                    </Link>
                </div>
            </RevealWrapper>

            {/* 6. World-Class Comfort */}
            <RevealWrapper as="section" className="section-luxury container">
                <div style={{ textAlign: 'center', marginBottom: '80px' }}>
                    <span className="section-label">Facilities</span>
                    <h2 className="display-title-large">World-Class Comfort</h2>
                </div>
                <div className="amenities-l-grid">
                    <div className="amenity-l-item">
                        <h4 style={{ fontFamily: 'var(--serif)', fontSize: '1.5rem', marginBottom: '15px' }}>Smart Kitchen & Rasoi</h4>
                        <p style={{ color: '#777' }}>Ours is a full-service premium Home Stay offering soul-nourishing pure vegetarian foods.</p>
                    </div>
                    <div className="amenity-l-item">
                        <h4 style={{ fontFamily: 'var(--serif)', fontSize: '1.5rem', marginBottom: '15px' }}>Travel Desk</h4>
                        <p style={{ color: '#777' }}>Comprehensive services including Rail & Bus Reservation, Taxis, and guided Tour guides.</p>
                    </div>
                    <div className="amenity-l-item">
                        <h4 style={{ fontFamily: 'var(--serif)', fontSize: '1.5rem', marginBottom: '15px' }}>Wellness & Support</h4>
                        <p style={{ color: '#777' }}>24-hour power backup for AC, hot & cold water, and on-call medical assistance.</p>
                    </div>
                    <div className="amenity-l-item">
                        <h4 style={{ fontFamily: 'var(--serif)', fontSize: '1.5rem', marginBottom: '15px' }}>Safety Priority</h4>
                        <p style={{ color: '#777' }}>24/7 security service, CCTV surveillance, and full fire safety protocols.</p>
                    </div>
                    <div className="amenity-l-item">
                        <h4 style={{ fontFamily: 'var(--serif)', fontSize: '1.5rem', marginBottom: '15px' }}>Connectivity</h4>
                        <p style={{ color: '#777' }}>Wireless high-speed internet (WiFi) available in all guest rooms and social areas.</p>
                    </div>
                    <div className="amenity-l-item">
                        <h4 style={{ fontFamily: 'var(--serif)', fontSize: '1.5rem', marginBottom: '15px' }}>Convenience</h4>
                        <p style={{ color: '#777' }}>On-site safe Car Parking, Laundry, and Dry Cleaning for a hassle-free stay.</p>
                    </div>
                </div>
            </RevealWrapper>

            {/* 6. Guest Testimonials (New Social Proof Section) */}
            <RevealWrapper as="section" className="section-luxury" style={{ background: '#111', color: 'white' }}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <span className="section-label">Guest Experiences</span>
                    <h2 className="display-title-large" style={{ color: 'white', marginBottom: '60px' }}>Words of <i>appreciation</i></h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
                        <div className="hover-lift" style={{ padding: '40px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
                            <div style={{ color: 'var(--gold)', marginBottom: '20px' }}>
                                <i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i>
                            </div>
                            <p style={{ fontStyle: 'italic', marginBottom: '20px', color: '#ccc' }}>&quot;An absolute sanctuary in Mathura. The hospitality was unmatched and the food was incredibly authentic and delicious.&quot;</p>
                            <h5 style={{ textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.8rem' }}>- Rajesh K.</h5>
                        </div>
                        <div className="hover-lift" style={{ padding: '40px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
                            <div style={{ color: 'var(--gold)', marginBottom: '20px' }}>
                                <i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i>
                            </div>
                            <p style={{ fontStyle: 'italic', marginBottom: '20px', color: '#ccc' }}>&quot;The proximity to the transit hubs made our spiritual tour so effortless. Truly a home away from home.&quot;</p>
                            <h5 style={{ textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.8rem' }}>- Ananya S.</h5>
                        </div>
                    </div>
                </div>
            </RevealWrapper>

            {/* 6.5 Local Experiences (New Section) */}
            <RevealWrapper as="section" className="section-luxury container">
                <div style={{ textAlign: 'center', marginBottom: '80px' }}>
                    <span className="section-label">Explore Braj Bhoomi</span>
                    <h2 className="display-title-large">Curated <i>Experiences</i></h2>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
                    <div className="experience-card group image-frame-standard">
                        <Image src="/images/mathura.jpg" alt="Yamuna Aarti" fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" style={{ objectFit: 'cover', transition: 'transform 0.7s ease' }} className="group-hover:scale-110" />
                        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '30px', background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)', color: 'white' }}>
                            <h4 style={{ fontFamily: 'var(--serif)', fontSize: '1.8rem', marginBottom: '10px' }}>Yamuna Aarti</h4>
                            <p style={{ fontSize: '0.9rem', opacity: 0.9 }}>Witness the divine evening rituals on the sacred ghats.</p>
                        </div>
                    </div>
                    <div className="experience-card group image-frame-standard">
                        <Image src="/images/banner-brij.jpg" alt="Temple Tours" fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" style={{ objectFit: 'cover', transition: 'transform 0.7s ease' }} className="group-hover:scale-110" />
                        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '30px', background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)', color: 'white' }}>
                            <h4 style={{ fontFamily: 'var(--serif)', fontSize: '1.8rem', marginBottom: '10px' }}>Temple Trail</h4>
                            <p style={{ fontSize: '0.9rem', opacity: 0.9 }}>Guided tours to Banke Bihari and Prem Mandir.</p>
                        </div>
                    </div>
                </div>
            </RevealWrapper>

            {/* 7. Immersive Map */}
            <RevealWrapper as="section" className="location-full-immersive">
                <div className="map-layer">
                    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14163.535940387532!2d77.67139151527784!3d27.493976868625907!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397371183359d9f5%3A0xc3af7dc31154c153!2sNaari%20Hotel%20%26%20Home%20Stay!5e0!3m2!1sen!2sin!4v1716982939918!5m2!1sen!2sin" allowFullScreen="" loading="lazy" aria-label="Google Map Location of Naari Homestay" title="Google Map Location"></iframe>
                </div>
                <div className="floating-card">
                    <span className="section-label">Location</span>
                    <h2 style={{ fontFamily: 'var(--serif)', fontSize: '3rem', marginBottom: '30px' }}>Heart of the Spiritual Axis</h2>
                    <p style={{ marginBottom: '20px' }}>64/598, Chowki Baghbahadur, Dampier Nagar. Centrally located for effortless transit access.</p>
                    <div className="location-details-flex">
                        <div><h6 style={{ color: 'var(--gold)', fontSize: '0.6rem', textTransform: 'uppercase' }}>Train Station</h6><p style={{ fontSize: '0.8rem', margin: 0 }}>2 Minute Drive</p></div>
                        <div><h6 style={{ color: 'var(--gold)', fontSize: '0.6rem', textTransform: 'uppercase' }}>Public Transport</h6><p style={{ fontSize: '0.8rem', margin: 0 }}>At Doorstep</p></div>
                    </div>
                    <a href="https://maps.app.goo.gl/9oZu6agEPA1RtUtT8" target="_blank" rel="noopener noreferrer" className="btn-gold-luxury" style={{ marginTop: '20px' }} aria-label="Get Directions on Google Maps">Get Directions</a>
                </div>
            </RevealWrapper>

            {/* 8. FAQ */}
            <RevealWrapper as="section" className="section-luxury container" style={{ borderTop: '1px solid #eee' }}>
                <h2 style={{ fontFamily: 'var(--serif)', fontSize: '3rem', textAlign: 'center', marginBottom: '60px' }}>Frequently asked questions</h2>
                <div className="faq-container">
                    <div className="faq-item">
                        <h4 style={{ fontFamily: 'var(--serif)', fontSize: '1.3rem' }}>What unique dining experiences does Naari Home Stay offer?</h4>
                        <p style={{ fontSize: '0.95rem', color: '#777', marginTop: '15px' }}>We offer artisanal bakes at Naari Patisserie and soulful pure vegetarian cuisine from our Smart Kitchen, ensuring an authentic taste of Mathura.</p>
                    </div>
                    <div className="faq-item">
                        <h4 style={{ fontFamily: 'var(--serif)', fontSize: '1.3rem' }}>How close is the Home Stay to transit hubs?</h4>
                        <p style={{ fontSize: '0.95rem', color: '#777', marginTop: '15px' }}>We are located just a 2-minute drive from the Mathura Railway Station, with public transport available 24/7 right at our doorstep.</p>
                    </div>
                    <div className="faq-item">
                        <h4 style={{ fontFamily: 'var(--serif)', fontSize: '1.3rem' }}>Do you provide parking and driver accommodation?</h4>
                        <p style={{ fontSize: '0.95rem', color: '#777', marginTop: '15px' }}>Yes, we provide safe on-site car parking for all our guests. Please contact our reception in advance for driver accommodation availability.</p>
                    </div>
                    <div className="faq-item">
                        <h4 style={{ fontFamily: 'var(--serif)', fontSize: '1.3rem' }}>Is WiFi complimentary across the property?</h4>
                        <p style={{ fontSize: '0.95rem', color: '#777', marginTop: '15px' }}>Absolutely. We provide complimentary high-speed Wireless Internet in all guest rooms and social areas.</p>
                    </div>
                </div>
            </RevealWrapper>
        </main>
    );
}
