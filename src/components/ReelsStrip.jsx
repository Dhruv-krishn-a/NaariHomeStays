"use client";

import { useEffect, useRef, useState } from 'react';
import { PROPERTY_MEDIA } from '@/data/propertyMedia';

function LazyReelVideo({ reel, poster, shouldPlay, label }) {
    const videoRef = useRef(null);

    useEffect(() => {
        const el = videoRef.current;
        if (!el) return;
        if (shouldPlay) {
            el.play().catch(() => {});
        } else {
            el.pause();
        }
    }, [shouldPlay]);

    return (
        <video
            ref={videoRef}
            muted
            loop
            playsInline
            preload={shouldPlay ? 'metadata' : 'none'}
            poster={poster}
            aria-label={label}
        >
            {shouldPlay && <source src={reel.src} type="video/mp4" />}
        </video>
    );
}

export default function ReelsStrip() {
    const sectionRef = useRef(null);
    const [inView, setInView] = useState(false);
    const [paused, setPaused] = useState(false);
    const [reducedMotion, setReducedMotion] = useState(false);
    const [activeReel, setActiveReel] = useState(null);
    const reels = PROPERTY_MEDIA.reels || [];
    const featuredIds = new Set(['dining-balcony-01', 'dining-balcony-02']);
    const featured = reels.filter((reel) => featuredIds.has(reel.id));
    const supporting = reels.filter((reel) => !featuredIds.has(reel.id));

    useEffect(() => {
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        const update = () => setReducedMotion(mediaQuery.matches);
        update();
        mediaQuery.addEventListener?.('change', update);
        return () => mediaQuery.removeEventListener?.('change', update);
    }, []);

    useEffect(() => {
        const target = sectionRef.current;
        if (!target || typeof IntersectionObserver === 'undefined') {
            setInView(true);
            return;
        }
        const observer = new IntersectionObserver(
            ([entry]) => setInView(entry.isIntersecting),
            { rootMargin: '250px 0px' }
        );
        observer.observe(target);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const onKeyDown = (event) => event.key === 'Escape' && setActiveReel(null);
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, []);

    if (!reels.length) return null;
    const loopItems = [...supporting, ...supporting];

    return (
        <section ref={sectionRef} className="reels-strip-section" aria-labelledby="reels-title">
            <div className="container reels-strip-heading">
                <div>
                    <span className="section-label">A glimpse of Naari</span>
                    <h2 id="reels-title" className="display-title-large">Stay in the <i>moment</i></h2>
                </div>
                <p>Short visual stories from our rooms, suites, and spaces in Mathura.</p>
            </div>
            <div className="reels-featured-stage">
                {featured.map((reel) => (
                    <button type="button" className="reel-featured-tile" key={reel.id} onClick={() => setActiveReel(reel)} aria-label="Open featured Naari Home Stay reel">
                        <LazyReelVideo
                            reel={reel}
                            poster={`/images/reels-posters/${reel.id}.webp`}
                            shouldPlay={inView && !reducedMotion}
                            label="Featured dining story"
                        />
                        <span className="reel-featured-shade" />
                        <span className="reel-featured-label"><i className="fas fa-play" /> Featured dining story</span>
                    </button>
                ))}
            </div>
            <div
                className={`reels-track-window ${paused || reducedMotion ? 'is-paused' : ''}`}
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
                onFocus={() => setPaused(true)}
                onBlur={() => setPaused(false)}
            >
                <div className="reels-track">
                    {loopItems.map((reel, index) => (
                        <button type="button" className="reel-tile" key={`${reel.id}-${index}`} onClick={() => setActiveReel(reel)} aria-label={`Open Naari Home Stay reel ${index % supporting.length + 1}`}>
                            <LazyReelVideo
                                reel={reel}
                                poster={`/images/reels-posters/${reel.id}.webp`}
                                shouldPlay={inView && !reducedMotion}
                                label={`Naari Home Stay reel ${index % supporting.length + 1}`}
                            />
                            <span className="reel-tile-shade" />
                            <span className="reel-tile-label">Naari Home Stay</span>
                        </button>
                    ))}
                </div>
            </div>
            {activeReel && (
                <div className="reel-lightbox" role="dialog" aria-modal="true" aria-label="Playing Naari Home Stay reel" onClick={() => setActiveReel(null)}>
                    <button type="button" className="reel-lightbox-close" onClick={() => setActiveReel(null)} aria-label="Close reel"><i className="fas fa-times" /></button>
                    <video controls autoPlay playsInline poster={`/images/reels-posters/${activeReel.id}.webp`} onClick={(event) => event.stopPropagation()}>
                        <source src={activeReel.src} type="video/mp4" />
                    </video>
                </div>
            )}
        </section>
    );
}
