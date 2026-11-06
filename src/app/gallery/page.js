"use client";
import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import RevealWrapper from '@/components/RevealWrapper';

export default function Gallery() {
    const images = [
        'naari-home-stay-1.jpg',
        'naari-home-stay-2.jpg',
        'naari-home-stay-3.jpg',
        'naari-home-stay-4.jpg',
        'naari-home-stay-5.jpg',
        'naari-home-stay-mathura-10.jpg',
        'naari-home-stay-mathura-2.jpg',
        'naari-home-stay-mathura-3.jpg',
        'naari-home-stay-mathura-4.jpg',
        'naari-home-stay-mathura-5.jpg',
        'naari-home-stay-mathura-6.jpg',
        'naari-home-stay-mathura-7.jpg',
    ];

    const [isOpen, setIsOpen] = useState(false);
    const [isClosing, setIsClosing] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);
    const glowRef = useRef(null);

    useEffect(() => {
        const handleMouseMove = (e) => {
            if (glowRef.current) {
                // Smoothly update the transform without triggering React re-renders
                glowRef.current.style.transform = `translate(${e.clientX - 300}px, ${e.clientY - 300}px)`;
            }
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    const openLightbox = (index) => {
        setCurrentIndex(index);
        setIsOpen(true);
        setIsClosing(false);
    };

    const closeLightbox = () => {
        setIsClosing(true);
        setTimeout(() => {
            setIsOpen(false);
            setIsClosing(false);
        }, 400); // Wait for CSS animation to finish
    };

    const goToPrevious = (e) => {
        if (e && e.stopPropagation) e.stopPropagation();
        setCurrentIndex((prevIndex) => (prevIndex === 0 ? images.length - 1 : prevIndex - 1));
    };

    const goToNext = (e) => {
        if (e && e.stopPropagation) e.stopPropagation();
        setCurrentIndex((prevIndex) => (prevIndex === images.length - 1 ? 0 : prevIndex + 1));
    };

    useEffect(() => {
        if (typeof document !== 'undefined') {
            document.body.style.overflow = isOpen ? 'hidden' : 'auto';
        }
        return () => {
            if (typeof document !== 'undefined') {
                document.body.style.overflow = 'auto';
            }
        };
    }, [isOpen]);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (!isOpen) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') goToPrevious(e);
            if (e.key === 'ArrowRight') goToNext(e);
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isOpen]);

    return (
        <main className="secondary-page animated-bg" style={{ position: 'relative', overflow: 'hidden' }}>
            <div ref={glowRef} className="ambient-mouse-glow"></div>
            <RevealWrapper as="section" className="section-luxury container">
                <div style={{ textAlign: 'center', marginBottom: '80px' }}>
                    <span className="section-label">The Property</span>
                    <h1 className="display-title-large">A Glimpse into <i>perfection</i></h1>
                </div>

                <div className="gallery-bento">
                    {images.map((img, index) => (
                        <div 
                            key={index} 
                            className="bento-item group"
                            onClick={() => openLightbox(index)}
                        >
                            <Image 
                                src={`/images/gallery/${img}`} 
                                alt={`Gallery image ${index + 1}`} 
                                fill 
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                style={{ objectFit: 'cover' }} 
                                className="bento-image"
                            />
                            <div className="gallery-overlay">
                                <span className="overlay-text">View Full</span>
                            </div>
                        </div>
                    ))}
                </div>
            </RevealWrapper>

            {isOpen && (
                <div 
                    className={`lightbox-overlay ${isClosing ? 'closing' : ''}`} 
                    onClick={closeLightbox}
                >
                    <button 
                        className="lightbox-close-btn"
                        onClick={closeLightbox} 
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                    </button>
                    
                    <div className="lightbox-content-wrapper" onClick={(e) => e.stopPropagation()}>
                        <button className="lightbox-nav-btn" onClick={goToPrevious}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
                        </button>
                        
                        <div className="lightbox-main-image">
                            <Image 
                                src={`/images/gallery/${images[currentIndex]}`} 
                                alt={`Gallery image ${currentIndex + 1}`} 
                                fill 
                                style={{ objectFit: 'contain' }}
                                priority
                            />
                        </div>

                        <button className="lightbox-nav-btn" onClick={goToNext}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
                        </button>
                    </div>

                    <div className="lightbox-thumbnails">
                        {images.map((img, index) => (
                            <div 
                                key={index} 
                                onClick={(e) => { e.stopPropagation(); setCurrentIndex(index); }}
                                className={`lightbox-thumb ${index === currentIndex ? 'active' : ''}`}
                            >
                                <Image src={`/images/gallery/${img}`} alt="" fill sizes="100px" style={{ objectFit: 'cover' }} />
                            </div>
                        ))}
                    </div>
                </div>
            )}
            
            <style jsx>{`
                .gallery-thumbnail:hover .gallery-overlay { opacity: 1 !important; }
            `}</style>
        </main>
    );
}
