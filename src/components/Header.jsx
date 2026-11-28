"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ASIATECH_BASE_URL, PROPERTY_INFO } from '@/data/rooms';

export default function Header() {
    const [scrolled, setScrolled] = useState(false);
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
            setScrolled(window.scrollY > 50);
        };
        handleScroll();
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [isHome]);

    const headerClass = `site-header ${scrolled || !isHome ? 'scrolled' : ''}`;
    const closeMenu = () => setMenuOpen(false);

    const navLinks = [
        { href: '/', label: 'Home' },
        { href: '/about', label: 'About' },
        { href: '/rooms', label: 'Rooms & Suites' },
        { href: '/amenities', label: 'Amenities' },
        { href: '/gallery', label: 'Gallery' },
        { href: '/contact', label: 'Contact' },
        { href: '/payment', label: 'Payment' },
    ];

    return (
        <header className={headerClass} id="main-header">
            <div className="header-container">
                <div className="header-utility">
                    <div>
                        <i className="fas fa-phone-alt" style={{ marginRight: '8px' }}></i>
                        <a href={`tel:${PROPERTY_INFO.phonePrimary}`}>{PROPERTY_INFO.phonePrimary}</a>,{' '}
                        <a href={`tel:${PROPERTY_INFO.phoneSecondary}`}>{PROPERTY_INFO.phoneSecondary}</a>
                    </div>
                    <div>
                        <i className="fas fa-envelope" style={{ marginRight: '8px' }}></i>
                        <a href={`mailto:${PROPERTY_INFO.email}`}>{PROPERTY_INFO.email}</a>
                    </div>
                </div>
                <div className="header-main">
                    <Link href="/" onClick={closeMenu}>
                        <Image
                            src="/images/transparent-logo.png"
                            alt="Naari Home Stay Mathura Logo"
                            className="main-logo"
                            width={200}
                            height={70}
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
                                    className={pathname === item.href ? 'active' : ''}
                                >
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                        <li>
                            <a
                                href={ASIATECH_BASE_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{ color: 'var(--gold) !important' }}
                            >
                                Reserve
                            </a>
                        </li>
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
                <div style={{ marginBottom: '36px' }}>
                    <Image
                        src="/images/transparent-logo.png"
                        alt="Naari Home Stay Logo"
                        width={180}
                        height={80}
                        style={{ height: '75px', width: 'auto' }}
                    />
                </div>
                <ul className="mobile-overlay-links">
                    {navLinks.map((item) => (
                        <li key={item.href}>
                            <Link href={item.href} onClick={closeMenu}>
                                {item.label}
                            </Link>
                        </li>
                    ))}
                    <li style={{ marginTop: '28px' }}>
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
            </div>
        </header>
    );
}
