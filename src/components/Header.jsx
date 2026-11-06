"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) setScrolled(true);
            else setScrolled(false);
        };
        handleScroll();
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const headerClass = `site-header ${scrolled ? 'scrolled' : ''}`;

    const closeMenu = () => setMenuOpen(false);

    return (
        <header className={headerClass} id="main-header">
            <div className="header-container">
                <div className="header-utility">
                    <div><i className="fas fa-phone-alt" style={{ marginRight: '8px' }}></i> +91-9359923689 , 9634613320</div>
                    <div><i className="fas fa-envelope" style={{ marginRight: '8px' }}></i> naarihomestay@gmail.com</div>
                </div>
                <div className="header-main">
                    <Link href="/" onClick={closeMenu}>
                        <Image src="/images/transparent-logo.png" alt="Naari Homestay Logo" className="main-logo" width={200} height={75} priority style={{ width: 'auto' }} />
                    </Link>
                </div>
                
                {/* Desktop Nav */}
                <nav className="nav-box">
                    <ul className="main-menu-luxury">
                        <li><Link href="/">Home</Link></li>
                        <li><Link href="/about">About</Link></li>
                        <li><Link href="/rooms">Rooms</Link></li>
                        <li><Link href="/amenities">Amenities</Link></li>
                        <li><Link href="/gallery">Gallery</Link></li>
                        <li><Link href="/contact">Contact</Link></li>
                        <li><Link href="/payment">Payment</Link></li>
                    </ul>
                </nav>

                {/* Mobile Toggle */}
                <button 
                    className={`mobile-menu-toggle ${menuOpen ? 'active' : ''}`} 
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle Menu"
                >
                    <i className={menuOpen ? "fas fa-times" : "fas fa-bars"}></i>
                </button>
            </div>

            {/* Mobile Fullscreen Overlay */}
            <div className={`mobile-overlay ${menuOpen ? 'open' : ''}`}>
                <div style={{ marginBottom: '50px' }}>
                    <Image src="/images/transparent-logo.png" alt="Naari Homestay Logo" width={200} height={90} style={{ height: '90px', width: 'auto' }} />
                </div>
                <ul className="mobile-overlay-links">
                    <li><Link href="/" onClick={closeMenu}>Home</Link></li>
                    <li><Link href="/about" onClick={closeMenu}>About</Link></li>
                    <li><Link href="/rooms" onClick={closeMenu}>Rooms & Suites</Link></li>
                    <li><Link href="/amenities" onClick={closeMenu}>Amenities</Link></li>
                    <li><Link href="/gallery" onClick={closeMenu}>Gallery</Link></li>
                    <li><Link href="/contact" onClick={closeMenu}>Contact</Link></li>
                    <li><Link href="/payment" onClick={closeMenu}>Payment</Link></li>
                </ul>
            </div>
        </header>
    );
}
