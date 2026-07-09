"use client";
import React, { useState, useEffect } from 'react';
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
    const [currentIndex, setCurrentIndex] = useState(0);

    const openLightbox = (index) => {
        setCurrentIndex(index);
        setIsOpen(true);
        if (typeof document !== 'undefined') {
            document.body.style.overflow = 'hidden';
        }
    };

    const closeLightbox = () => {
        setIsOpen(false);
        if (typeof document !== 'undefined') {
            document.body.style.overflow = 'auto';
        }
    };

    const goToPrevious = (e) => {
        e.stopPropagation();
        setCurrentIndex((prevIndex) => (prevIndex === 0 ? images.length - 1 : prevIndex - 1));
    };

    const goToNext = (e) => {
        e.stopPropagation();
        setCurrentIndex((prevIndex) => (prevIndex === images.length - 1 ? 0 : prevIndex + 1));
    };

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (!isOpen) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') goToPrevious(e);
            if (e.key === 'ArrowRight') goToNext(e);
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen]);

    return (
        <main className="secondary-page">
            <RevealWrapper as="section" className="section-luxury container">
                <div style={{ textAlign: 'center', marginBottom: '80px' }}>
                    <span className="section-label">The Property</span>
                    <h1 className="display-title-large">A Glimpse into <i>perfection</i></h1>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
                    {images.map((img, index) => (
                        <div 
                            key={index} 
                            className="experience-card group hover-lift image-frame-standard gallery-thumbnail"
                            onClick={() => openLightbox(index)}
                            style={{ position: 'relative', cursor: 'pointer', overflow: 'hidden' }}
                        >
                            <Image 
                                src={`/images/gallery/${img}`} 
                                alt={`Gallery image ${index + 1}`} 
                                fill 
                                style={{ objectFit: 'cover' }} 
                            />
                            <div className="gallery-overlay" style={{
                                position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', 
                                background: 'rgba(0,0,0,0.3)', display: 'flex', alignItems: 'center', 
                                justifyContent: 'center', opacity: 0, transition: 'opacity 0.3s ease', color: 'white'
                            }}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="M21 3l-7 7"/><path d="M3 21l7-7"/></svg>
                            </div>
                        </div>
                    ))}
                </div>
            </RevealWrapper>

            {isOpen && (
                <div 
                    className="lightbox-overlay" 
                    onClick={closeLightbox}
                    style={{
                        position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', 
                        background: 'rgba(0,0,0,0.95)', zIndex: 9999, display: 'flex', 
                        flexDirection: 'column', alignItems: 'center', justifyContent: 'center'
                    }}
                >
                    <button 
                        onClick={closeLightbox} 
                        style={{
                            position: 'absolute', top: '30px', right: '30px', background: 'none', 
                            border: 'none', color: 'white', cursor: 'pointer', zIndex: 10000
                        }}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                    </button>
                    
                    <div style={{ position: 'relative', width: '100%', maxWidth: '1200px', height: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px' }} onClick={(e) => e.stopPropagation()}>
                        <button onClick={goToPrevious} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', width: '60px', height: '60px', borderRadius: '50%', cursor: 'pointer', zIndex: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
                        </button>
                        
                        <div style={{ position: 'relative', width: '100%', height: '100%', flex: 1, margin: '0 20px' }}>
                            <Image 
                                src={`/images/gallery/${images[currentIndex]}`} 
                                alt={`Gallery image ${currentIndex + 1}`} 
                                fill 
                                style={{ objectFit: 'contain' }}
                                priority
                            />
                        </div>

                        <button onClick={goToNext} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', width: '60px', height: '60px', borderRadius: '50%', cursor: 'pointer', zIndex: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
                        </button>
                    </div>

                    <div style={{ display: 'flex', gap: '10px', marginTop: '30px', padding: '10px', maxWidth: '90vw', overflowX: 'auto' }}>
                        {images.map((img, index) => (
                            <div 
                                key={index} 
                                onClick={(e) => { e.stopPropagation(); setCurrentIndex(index); }}
                                style={{
                                    position: 'relative', width: '80px', height: '60px', flexShrink: 0, 
                                    cursor: 'pointer', borderRadius: '4px', overflow: 'hidden', 
                                    opacity: index === currentIndex ? 1 : 0.5,
                                    border: index === currentIndex ? '2px solid var(--gold)' : '2px solid transparent'
                                }}
                            >
                                <Image src={`/images/gallery/${img}`} alt="" fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" style={{ objectFit: 'cover' }} />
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
