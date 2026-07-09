"use client";
import React, { useEffect, useRef, useState } from 'react';

export default function RevealWrapper({ children, className = "", as = "div", style = {} }) {
    const ref = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setIsVisible(true);
                observer.unobserve(entry.target);
            }
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    const Component = as;
    return (
        <Component ref={ref} className={`${className} reveal-on-scroll ${isVisible ? 'active' : ''}`} style={style}>
            {children}
        </Component>
    );
}
