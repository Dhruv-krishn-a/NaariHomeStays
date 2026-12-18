"use client";
import React, { useState } from 'react';

export default function VivantaHeading({
    eyebrow,
    softText,
    strongText,
    summary,
    extraText,
    dark = false,
    centered = false,
}) {
    const [expanded, setExpanded] = useState(false);

    if (centered) {
        return (
            <div style={{ textAlign: 'center', marginBottom: '52px' }}>
                {eyebrow && (
                    <span
                        className="section-label"
                        style={{ color: dark ? 'var(--gold-light)' : 'var(--indigo)', marginBottom: '10px' }}
                    >
                        {eyebrow}
                    </span>
                )}
                <h2 className="vivanta-display" style={{ color: dark ? '#ffffff' : 'var(--indigo)' }}>
                    <span style={{ color: dark ? 'var(--gold-light)' : 'var(--indigo-soft)' }}>
                        {softText}{' '}
                    </span>
                    <span style={{ color: dark ? '#ffffff' : 'var(--indigo)' }}>{strongText}</span>
                </h2>
                {summary && (
                    <p
                        style={{
                            maxWidth: '660px',
                            margin: '14px auto 0',
                            color: dark ? '#dcd6eb' : 'var(--muted)',
                            fontSize: '1.02rem',
                            lineHeight: 1.7,
                        }}
                    >
                        {summary}
                    </p>
                )}
            </div>
        );
    }

    return (
        <div className="vivanta-split-header">
            <div className="vivanta-split-left">
                {eyebrow && (
                    <span
                        className="section-label"
                        style={{ color: dark ? 'var(--gold-light)' : 'var(--indigo)', marginBottom: '8px' }}
                    >
                        {eyebrow}
                    </span>
                )}
                <h2 className="vivanta-display">
                    <span style={{ color: dark ? 'var(--gold-light)' : 'var(--indigo-soft)' }}>
                        {softText}{' '}
                    </span>
                    <span style={{ color: dark ? '#ffffff' : 'var(--indigo)' }}>{strongText}</span>
                </h2>
            </div>

            {summary && (
                <div className="vivanta-split-right">
                    <p style={{ color: dark ? '#dcd6eb' : 'var(--muted)', fontSize: '1rem', lineHeight: 1.7, margin: 0 }}>
                        {summary}
                        {expanded && extraText ? ` ${extraText}` : ''}
                    </p>
                    {extraText && (
                        <button
                            type="button"
                            onClick={() => setExpanded((e) => !e)}
                            className="vivanta-read-more"
                            style={{ color: dark ? 'var(--gold-light)' : 'var(--indigo)' }}
                        >
                            {expanded ? 'READ LESS' : 'READ MORE'}{' '}
                            <i className={`fas fa-chevron-${expanded ? 'up' : 'down'}`} style={{ fontSize: '0.7rem', marginLeft: '4px' }}></i>
                        </button>
                    )}
                </div>
            )}
        </div>
    );
}
