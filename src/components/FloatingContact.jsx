"use client";
import React from 'react';
import './FloatingContact.css';

export default function FloatingContact() {
    return (
        <div className="floating-contact-wrapper">
            <a 
                href="tel:+919359923689" 
                className="floating-btn phone-btn" 
                aria-label="Call Us"
            >
                <i className="fas fa-phone-alt"></i>
            </a>
            
            <a 
                href="https://wa.me/919359923689" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="floating-btn wa-btn" 
                aria-label="Chat on WhatsApp"
            >
                <i className="fab fa-whatsapp"></i>
                <div className="pulse-ring"></div>
            </a>
        </div>
    );
}
