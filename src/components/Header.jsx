"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ASIATECH_BASE_URL, PROPERTY_INFO } from '@/data/rooms';

export default function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [scrollProgress, setScrollProgress] = useState(0);
    const [menuOpen, setMenuOpen] = useState(false);
    const pathname = usePathname();
    const isHome = pathname === '/';

    useEffect(() => {
        if (!isHome) {
            document.body.classList.remove('home');
        } else {
            document.body.classList.add('home');
        }
        const handleScroll = () => {
            const y = window.scrollY;
            setScrolled(y > 40);
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            setScrollProgress(docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0);
        };
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [isHome]);

    useEffect(() => {
        document.body.style.overflow = menuOpen ? 'hidden' : '';
        return () => {
            document.body.style.overflow = '';
        };
    }, [menuOpen]);

    const headerClass = `site-header ${scrolled || !isHome ? 'scrolled' : ''}`;
    const closeMenu = () => setMenuOpen(false);

    const navLinks = [
        { href: '/', label: 'Home' },
        { href: '/about', label: 'About' },
        { href: '/rooms', label: 'Rooms & Suites' },
        { href: '/menu', label: 'Dining Delight' },
        { href: '/places-to-visit', label: 'Places to Visit' },
        { href: '/amenities', label: 'Amenities' },
        { href: '/gallery', label: 'Gallery' },
        { href: '/reviews', label: 'Reviews' },
        { href: '/contact', label: 'Contact' },
        { href: '/payment', label: 'Payment' },
    ];

    return (
        <>
            <header className={headerClass} id="main-header">
                <div className="header-container">
                    <div className="header-utility">
                        <div className="utility-group">
                            <span className="utility-item">
                                <i className="fas fa-phone-alt"></i>
                                <a href={`tel:${PROPERTY_INFO.phonePrimary}`}>{PROPERTY_INFO.phonePrimary}</a>
                                <span className="utility-sep">/</span>
                                <a href={`tel:${PROPERTY_INFO.phoneSecondary}`}>{PROPERTY_INFO.phoneSecondary}</a>
                            </span>
                            <span className="utility-location">
                                <i className="fas fa-map-marker-alt"></i> Dampier Nagar, Mathura
                            </span>
                        </div>
                        <div className="utility-group">
                            <a href={`mailto:${PROPERTY_INFO.email}`} className="utility-item">
                                <i className="fas fa-envelope"></i> {PROPERTY_INFO.email}
                            </a>
                        </div>
                    </div>

                    <div className="header-main">
                        <Link href="/" onClick={closeMenu} className="logo-link" aria-label="Naari Home Stay Home">
                            <Image
                                src="/images/naari-logo.webp"
                                alt="Naari Home Stay Mathura Logo"
                                className="main-logo"
                                width={180}
                                height={120}
                                priority
                                style={{ width: 'auto' }}
                            />
                        </Link>
                    </div>

                    {/* Desktop Nav */}
                    <nav className="nav-box" aria-label="Main Navigation">
                        <ul className="main-menu-luxury">
                            {navLinks.map((item) => (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        className={`nav-link-item ${pathname === item.href ? 'active' : ''}`}
                                    >
                                        <span>{item.label}</span>
                                    </Link>
                                </li>
                            ))}
                            <li>
                                <a
                                    href={ASIATECH_BASE_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="reserve-nav-link"
                                >
                                    <span>Reserve</span>
                                    <i className="fas fa-arrow-right reserve-arrow" aria-hidden="true"></i>
                                </a>
                            </li>
                        </ul>
                    </nav>

                    {/* Animated Hamburger Toggle */}
                    <button
                        type="button"
                        className={`mobile-menu-toggle ${menuOpen ? 'active' : ''}`}
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle Menu"
                        aria-expanded={menuOpen}
                    >
                        <span className="hamburger-box" aria-hidden="true">
                            <span className="hamburger-line line-1" />
                            <span className="hamburger-line line-2" />
                            <span className="hamburger-line line-3" />
                        </span>
                    </button>
                </div>

                {/* Subtle Scroll Progress Line */}
                <div
                    className="header-progress-bar"
                    style={{ transform: `scaleX(${scrollProgress / 100})` }}
                    aria-hidden="true"
                />
            </header>

            {/* Staggered Luxury Mobile Drawer (outside header so backdrop-filter never clips fixed positioning) */}
            <div className={`mobile-overlay ${menuOpen ? 'open' : ''}`} aria-hidden={!menuOpen}>
                <button
                    type="button"
                    className="mobile-overlay-close"
                    onClick={closeMenu}
                    aria-label="Close Menu"
                >
                    <i className="fas fa-times"></i>
                </button>
                <div className="mobile-overlay-brand">
                    <Image
                        src="/images/naari-logo.webp"
                        alt="Naari Home Stay Logo"
                        width={165}
                        height={110}
                        style={{ height: '72px', width: 'auto' }}
                    />
                    <span className="mobile-overlay-tagline">Dampier Nagar • Mathura</span>
                </div>
                <ul className="mobile-overlay-links">
                    {navLinks.map((item, idx) => (
                        <li key={item.href} style={{ '--i': idx }}>
                            <Link
                                href={item.href}
                                onClick={closeMenu}
                                className={pathname === item.href ? 'active' : ''}
                            >
                                {item.label}
                            </Link>
                        </li>
                    ))}
                    <li className="mobile-overlay-cta" style={{ '--i': navLinks.length }}>
                        <a
                            href={ASIATECH_BASE_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-gold-luxury"
                            onClick={closeMenu}
                        >
                            Book Your Stay
                        </a>
                    </li>
                </ul>
                <div className="mobile-overlay-footer" style={{ '--i': navLinks.length + 1 }}>
                    <a href={`tel:${PROPERTY_INFO.phonePrimary}`}>
                        <i className="fas fa-phone-alt"></i> {PROPERTY_INFO.phonePrimary}
                    </a>
                    <a href={`mailto:${PROPERTY_INFO.email}`}>
                        <i className="fas fa-envelope"></i> Email Desk
                    </a>
                </div>
            </div>
        </>
    );
}
