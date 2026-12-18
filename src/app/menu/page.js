"use client";
import React, { useState, useMemo, useRef, useEffect } from 'react';
import Image from 'next/image';
import { MENUS, THALIS, KITCHEN_HOURS } from '@/data/menu';
import { searchMenu, didYouMean, highlightParts, SUGGESTIONS } from '@/lib/menuSearch';

const VegMark = () => (
    <span className="veg-mark" aria-label="Vegetarian" title="Pure Vegetarian">
        <span />
    </span>
);

const Hl = ({ text, tokens }) => (
    <>
        {highlightParts(text, tokens).map((p, i) =>
            p.hit ? <mark key={i} className="hl">{p.text}</mark> : <span key={i}>{p.text}</span>
        )}
    </>
);

export default function MenuPage() {
    const menu = MENUS[0];
    const totalItems = menu.categories.reduce((n, c) => n + c.items.length, 0);
    const [query, setQuery] = useState('');
    const [focused, setFocused] = useState(false);
    const inputRef = useRef(null);

    const search = useMemo(() => searchMenu(menu.categories, query), [menu, query]);
    const suggestion = useMemo(
        () => (search.active && search.total === 0 ? didYouMean(menu.categories, query) : null),
        [menu, query, search]
    );
    const tokens = search.parsed.tokens;
    const shown = search.active ? search.results.map((r) => ({ cat: r.cat, items: r.hits.map((h) => h.item) })) : menu.categories.map((c) => ({ cat: c, items: c.items }));

    useEffect(() => {
        const onKey = (e) => {
            const tag = (document.activeElement && document.activeElement.tagName) || '';
            if (e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA') {
                e.preventDefault();
                inputRef.current && inputRef.current.focus();
            }
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, []);

    const clearSearch = () => {
        setQuery('');
        inputRef.current && inputRef.current.focus();
    };

    return (
        <main className="secondary-page menu-page">
            <section className="container">
                {/* Header */}
                <div className="menu-head menu-head-featured">
                    <div className="menu-dining-visual" aria-label="Naari dining area">
                        <div className="menu-dining-image menu-dining-image-main">
                            <Image src="/images/home/dining/03.webp" alt="Dining area at Naari Home Stay" fill sizes="(max-width: 900px) 100vw, 42vw" quality={90} />
                        </div>
                        <div className="menu-dining-image menu-dining-image-detail">
                            <Image src="/images/home/dining/02.webp" alt="Balcony dining detail at Naari Home Stay" fill sizes="(max-width: 900px) 45vw, 20vw" quality={90} />
                        </div>
                        <span className="menu-dining-badge"><i className="fas fa-leaf" /> Pure vegetarian</span>
                    </div>
                    <div>
                        <span className="section-label" style={{ marginBottom: '4px', color: 'var(--indigo)' }}>
                            Naari Home Stay &amp; Kitchen • Satvik on request
                        </span>
                        <h1 className="vivanta-display" style={{ fontSize: 'clamp(1.9rem, 3.6vw, 3rem)', margin: 0 }}>
                            <span style={{ color: 'var(--indigo-soft)' }}>KHANA AISA </span>
                            <span style={{ color: 'var(--indigo)' }}>MAA KE HATHO JAISA</span>
                        </h1>
                        <p className="menu-sub">Home-style vegetarian food, cooked fresh — just like mother makes it.</p>
                        <p className="menu-intro-note">Gather around warm plates, fragrant chai, and the easy comfort of our dining spaces in Mathura.</p>
                    </div>
                    <div className="menu-call">
                        <a href="tel:+918534059369" className="btn-gold-luxury" style={{ padding: '11px 18px', fontSize: '0.72rem' }}>
                            <i className="fas fa-phone-alt"></i> +91-8534059369
                        </a>
                        <a href="tel:+919359923689" className="btn-outline-luxury" style={{ padding: '10px 18px', fontSize: '0.72rem' }}>
                            <i className="fas fa-phone-alt"></i> +91-9359923689
                        </a>
                    </div>
                </div>

                {/* Kitchen hours */}
                <div className="hours-strip">
                    {KITCHEN_HOURS.map((h) => (
                        <div key={h.label} className="hours-item">
                            <i className={`fas ${h.icon}`}></i>
                            <div>
                                <strong>{h.label}</strong>
                                <span>{h.time}</span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Smart search */}
                <div className={`search-wrap ${focused ? 'focused' : ''}`}>
                    <div className="search-bar">
                        <i className="fas fa-search search-ico"></i>
                        <input
                            ref={inputRef}
                            type="search"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            onFocus={() => setFocused(true)}
                            onBlur={() => setFocused(false)}
                            onKeyDown={(e) => { if (e.key === 'Escape') { setQuery(''); e.target.blur(); } }}
                            placeholder="Search dishes… e.g. paneer, under 100"
                            aria-label="Search the menu"
                            autoComplete="off"
                            spellCheck="false"
                            enterKeyHint="search"
                        />
                        {query ? (
                            <button type="button" className="search-clear" onClick={clearSearch} aria-label="Clear search">
                                <i className="fas fa-times"></i>
                            </button>
                        ) : (
                            <kbd className="search-kbd" aria-hidden="true">/</kbd>
                        )}
                    </div>
                    <div className="search-meta" aria-live="polite">
                        {!search.active && (
                            <div className="suggest-row">
                                <span>Popular:</span>
                                {SUGGESTIONS.map((sg) => (
                                    <button key={sg} type="button" className="suggest" onClick={() => setQuery(sg)}>
                                        {sg}
                                    </button>
                                ))}
                            </div>
                        )}
                        {search.active && search.total > 0 && (
                            <span className="result-count">
                                <b>{search.total}</b> {search.total === 1 ? 'dish' : 'dishes'} found
                                {search.parsed.price.max !== null && <> • up to ₹{search.parsed.price.max}</>}
                                {search.parsed.price.min !== null && <> • from ₹{search.parsed.price.min}</>}
                                {search.parsed.cheap && <> • cheapest first</>}
                                {search.parsed.half && <> • half plates</>}
                            </span>
                        )}
                    </div>
                </div>

                {!search.active && (
                <>
                {/* Thalis */}
                <div className="thali-row">
                    {THALIS.map((t) => (
                        <div key={t.id} className="thali-card">
                            <span className="thali-tag">{t.tag}</span>
                            <h2>{t.name}</h2>
                            <ul>
                                {t.items.map((it) => (
                                    <li key={it}>{it}</li>
                                ))}
                            </ul>
                            <a href="tel:+918534059369" className="thali-cta">
                                Call for today&apos;s price <i className="fas fa-arrow-right"></i>
                            </a>
                        </div>
                    ))}
                </div>

                <div className="menu-title-row">
                    <h2 className="menu-title">Our Menu</h2>
                    <p className="menu-blurb">
                        Tea, breakfast, curries, snacks, rotis, rice and combos <em>({totalItems} dishes)</em>
                    </p>
                </div>

                {/* Quick jump links */}
                <nav className="chip-row" aria-label="Jump to category">
                    {menu.categories.map((c) => (
                        <a key={c.id} href={`#cat-${c.id}`} className="chip">
                            <i className={`fas ${c.icon}`}></i> {c.name}
                        </a>
                    ))}
                </nav>

                </>
                )}

                {/* Categories */}
                <div className="cat-grid">
                    {shown.map(({ cat, items }) => (
                        <article key={cat.id} id={`cat-${cat.id}`} className="cat-card">
                            <header className="cat-title">
                                <i className={`fas ${cat.icon}`}></i>
                                <h2>{cat.name}</h2>
                                {cat.dual && (
                                    <span className="dual-head">
                                        <b>Full</b>
                                        <b>Half</b>
                                    </span>
                                )}
                            </header>
                            <ul className="dish-list">
                                {items.map((it) => (
                                    <li key={it.name} className="dish">
                                        <VegMark />
                                        <span className="dish-name"><Hl text={it.name} tokens={tokens} /></span>
                                        <span className="dish-dots" aria-hidden="true" />
                                        <span className="dish-price">
                                            <span>₹{it.price}</span>
                                            {cat.dual && <span className="half">{it.half ? `₹${it.half}` : '—'}</span>}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </article>
                    ))}
                </div>

                {search.active && search.total === 0 && (
                    <div className="no-results">
                        <i className="fas fa-search"></i>
                        <h3>No dish found for “{query}”</h3>
                        {suggestion && (
                            <p>
                                Did you mean{' '}
                                <button type="button" className="suggest" onClick={() => setQuery(suggestion)}>
                                    {suggestion}
                                </button>
                                ?
                            </p>
                        )}
                        <p>Try a simpler word like <em>paneer</em>, <em>paratha</em> or <em>tea</em>, or a budget like <em>under 100</em>.</p>
                        <button type="button" className="btn-outline-luxury" onClick={clearSearch}>Clear search</button>
                    </div>
                )}

                <p className="menu-note">
                    <i className="fas fa-leaf"></i> All dishes are 100% pure vegetarian. Prices are in Indian Rupees (₹) and may change
                    without notice. Onion &amp; garlic free (Satvik) meals available on prior request.
                </p>
                <div className="menu-order">
                    <a href="https://wa.me/918534059369?text=Hello%20Naari%20Kitchen%2C%20I%20would%20like%20to%20order" target="_blank" rel="noopener noreferrer" className="btn-gold-luxury">
                        <i className="fab fa-whatsapp"></i> Order on WhatsApp
                    </a>
                </div>
            </section>

            <style jsx>{`
                .menu-page { position: relative; padding-bottom: 48px; min-height: 100vh; background: radial-gradient(circle at 8% 8%, rgba(229,154,26,0.16), transparent 24%), radial-gradient(circle at 95% 20%, rgba(36,29,23,0.09), transparent 27%), linear-gradient(180deg, #FAF6EE 0%, #FFFFFF 100%); }
                .menu-page::before { content: ''; position: absolute; inset: 0; pointer-events: none; opacity: 0.06; background-image: url('/images/home/dining/02.webp'), url('/images/home/dining/03.webp'); background-position: -120px 220px, calc(100% + 160px) 920px; background-size: 420px auto, 360px auto; background-repeat: no-repeat; filter: grayscale(1) sepia(0.5); }
                .menu-head { position: relative; display: grid; grid-template-columns: minmax(300px, 0.95fr) minmax(300px, 1.05fr); flex-wrap: wrap; justify-content: space-between; align-items: center; gap: clamp(24px, 5vw, 68px); margin-bottom: 30px; padding: 28px 0 34px; border-bottom: 1px solid var(--border); }
                .menu-head-featured > div:nth-child(2) { padding: 12px 0; }
                .menu-dining-visual { position: relative; min-height: 390px; }
                .menu-dining-image { position: absolute; overflow: hidden; border-radius: 8px; background: var(--sand); box-shadow: 0 22px 46px rgba(60,40,10,0.16); }
                .menu-dining-image img { width: 100%; height: 100%; object-fit: contain; display: block; transition: transform 0.8s cubic-bezier(0.22,1,0.36,1); }
                .menu-dining-image:hover img { transform: scale(1.06); }
                .menu-dining-image-main { inset: 0 22% 0 0; background: linear-gradient(145deg, #efe1ce, #d6b995); }
                .menu-dining-image-detail { width: 42%; height: 61%; right: 0; bottom: -18px; border: 7px solid #FAF6EE; background: #201913; }
                .menu-dining-badge { position: absolute; left: 18px; bottom: 16px; padding: 8px 13px; border-radius: 999px; background: rgba(30,24,18,0.82); color: #fff; font-size: 0.66rem; font-weight: 700; letter-spacing: 1.3px; text-transform: uppercase; backdrop-filter: blur(5px); }
                .menu-dining-badge i { color: #8fd19a; margin-right: 6px; }
                .menu-sub { color: var(--muted); font-size: 0.95rem; margin-top: 6px; }
                .menu-intro-note { max-width: 490px; color: var(--muted); font-size: 0.9rem; line-height: 1.7; margin-top: 20px; padding-left: 15px; border-left: 2px solid var(--gold); }
                .menu-call { display: flex; flex-wrap: wrap; gap: 10px; }

                .hours-strip { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1px; background: var(--dark); border-radius: 6px; overflow: hidden; margin-bottom: 28px; }
                .hours-item { display: flex; align-items: center; gap: 12px; padding: 14px 18px; background: var(--dark); color: #fff; }
                .hours-item i { color: var(--gold-light); font-size: 1.1rem; }
                .hours-item strong { display: block; color: var(--gold-light); font-size: 0.72rem; letter-spacing: 1.5px; text-transform: uppercase; }
                .hours-item span { font-size: 0.88rem; }

                .thali-row { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 40px; }
                .thali-card { position: relative; padding: 26px 26px 22px; border-radius: 8px; border: 1px solid var(--border); background: #fff; box-shadow: 0 10px 28px rgba(60, 40, 10, 0.07); overflow: hidden; }
                .thali-card::before { content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 4px; background: var(--gold); }
                .thali-tag { font-size: 0.66rem; letter-spacing: 2px; text-transform: uppercase; color: var(--gold); font-weight: 700; }
                .thali-card h2 { font-family: var(--serif); font-size: 1.7rem; margin: 4px 0 14px; }
                .thali-card ul { list-style: none; display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 18px; }
                .thali-card li { font-size: 0.82rem; padding: 5px 12px; border-radius: 20px; background: var(--ivory); border: 1px solid var(--border); }
                .thali-cta { font-size: 0.74rem; font-weight: 700; letter-spacing: 1.2px; text-transform: uppercase; color: var(--gold); }
                .thali-cta i { margin-left: 6px; }

                                                                                .search-wrap { max-width: 760px; margin: 0 auto 30px; }
                .search-bar { position: relative; display: flex; align-items: center; background: #fff; border: 1.5px solid var(--border); border-radius: 60px; box-shadow: 0 12px 34px rgba(60, 40, 10, 0.09); transition: border-color 0.25s ease, box-shadow 0.25s ease, transform 0.25s ease; }
                .search-wrap.focused .search-bar { border-color: var(--gold); box-shadow: 0 0 0 4px rgba(229, 154, 26, 0.18), 0 16px 40px rgba(60, 40, 10, 0.12); transform: translateY(-1px); }
                .search-ico { position: absolute; left: 24px; color: var(--gold); font-size: 1.05rem; pointer-events: none; }
                .search-bar input { width: 100%; border: none; outline: none; background: transparent; font-family: var(--sans); font-size: 1rem; color: var(--dark); padding: 18px 58px 18px 56px; border-radius: 60px; min-width: 0; -webkit-appearance: none; appearance: none; }
                .search-bar input::placeholder { color: #9a8f80; }
                .search-bar input::-webkit-search-cancel-button { display: none; }
                .search-kbd { position: absolute; right: 20px; font-family: var(--sans); font-size: 0.78rem; color: var(--muted); border: 1px solid var(--border); border-bottom-width: 2px; border-radius: 6px; padding: 1px 8px; background: var(--ivory); }
                .search-clear { position: absolute; right: 10px; width: 40px; height: 40px; border-radius: 50%; border: none; background: var(--ivory); color: var(--dark); cursor: pointer; display: flex; align-items: center; justify-content: center; transition: background 0.2s ease; }
                .search-clear:hover { background: var(--gold); color: #fff; }
                .search-meta { min-height: 38px; padding: 12px 6px 0; text-align: center; }
                .suggest-row { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 8px; font-size: 0.8rem; color: var(--muted); }
                :global(.suggest) { cursor: pointer; border: 1px solid var(--border); background: #fff; color: var(--dark); border-radius: 20px; padding: 5px 14px; font-size: 0.8rem; font-weight: 600; transition: all 0.2s ease; font-family: var(--sans); }
                :global(.suggest:hover) { border-color: var(--gold); color: var(--gold); }
                .result-count { font-size: 0.9rem; color: var(--muted); }
                .result-count b { color: var(--dark); }
                :global(mark.hl) { background: rgba(229, 154, 26, 0.28); color: inherit; border-radius: 3px; padding: 0 1px; }
                .no-results { text-align: center; padding: 48px 20px; background: #fff; border: 1px dashed var(--border); border-radius: 10px; max-width: 640px; margin: 0 auto 32px; }
                .no-results i { font-size: 2rem; color: var(--gold); margin-bottom: 12px; }
                .no-results h3 { font-family: var(--serif); font-size: 1.5rem; margin-bottom: 10px; }
                .no-results p { color: var(--muted); margin-bottom: 14px; }

                .menu-title-row { text-align: center; margin-bottom: 18px; }
                .menu-title { font-family: var(--serif); font-size: 2.2rem; margin-bottom: 4px; }
                .menu-blurb { text-align: center; color: var(--muted); }

                .chip-row { display: flex; gap: 10px; overflow-x: auto; padding: 4px 2px 14px; margin-bottom: 18px; scrollbar-width: none; }
                .chip-row::-webkit-scrollbar { display: none; }
                .chip { display: inline-flex; align-items: center; flex-shrink: 0; cursor: pointer; border: 1px solid var(--border); background: #fff; color: var(--dark); padding: 9px 16px; border-radius: 24px; font-size: 0.78rem; font-weight: 600; letter-spacing: 0.4px; transition: all 0.2s ease; white-space: nowrap; min-height: 40px; }
                .chip i { color: var(--gold); margin-right: 6px; }
                .chip:hover { border-color: var(--gold); }

                .cat-grid { columns: 2; column-gap: 24px; }
                .cat-card { scroll-margin-top: 130px; break-inside: avoid; margin-bottom: 24px; background: #fff; border: 1px solid var(--border); border-radius: 8px; box-shadow: 0 10px 28px rgba(60, 40, 10, 0.06); overflow: hidden; }
                .cat-title { display: flex; align-items: center; gap: 12px; padding: 16px 22px; background: linear-gradient(90deg, #2a1f14, var(--dark)); color: #fff; }
                .cat-title i { color: var(--gold-light); font-size: 1.15rem; }
                .cat-title h2 { font-family: var(--serif); font-size: 1.45rem; font-weight: 600; flex: 1; margin: 0; }
                .dual-head { display: flex; gap: 22px; font-size: 0.66rem; letter-spacing: 1.5px; text-transform: uppercase; color: var(--gold-light); }
                .dual-head b { width: 46px; text-align: right; font-weight: 700; }
                .dish-list { list-style: none; padding: 8px 22px 14px; }
                .dish { display: flex; align-items: baseline; gap: 10px; padding: 9px 0; border-bottom: 1px dashed var(--border); }
                .dish:last-child { border-bottom: none; }
                .dish-name { font-size: 0.98rem; color: var(--dark); }
                .dish-dots { flex: 1; min-width: 10px; align-self: center; height: 0; border-bottom: 2px dotted #d9ccb0; opacity: 0.8; }
                .dish-price { display: flex; gap: 22px; font-weight: 700; color: var(--dark); font-variant-numeric: tabular-nums; }
                .dish-price span { min-width: 46px; text-align: right; }
                .dish-price .half { color: var(--muted); font-weight: 600; }

                :global(.veg-mark) { flex-shrink: 0; width: 14px; height: 14px; border: 1.5px solid #2e8b3d; display: inline-flex; align-items: center; justify-content: center; border-radius: 2px; align-self: center; }
                :global(.veg-mark) :global(span) { display: block; width: 7px; height: 7px; border-radius: 50%; background: #2e8b3d; }

                .menu-note { text-align: center; color: var(--muted); font-size: 0.85rem; max-width: 720px; margin: 8px auto 20px; }
                .menu-note i { color: #2e8b3d; margin-right: 6px; }
                .menu-order { text-align: center; }

                @media (max-width: 900px) {
                    .menu-head { grid-template-columns: 1fr; }
                    .menu-dining-visual { min-height: 340px; max-width: 620px; width: 100%; }
                    .cat-grid { columns: 1; }
                    .thali-row { grid-template-columns: 1fr; }
                    .hours-strip { grid-template-columns: 1fr; }
                                    }
                @media (max-width: 480px) {
                    .menu-dining-visual { min-height: 270px; }
                    .menu-dining-image-detail { border-width: 5px; }
                    .menu-dining-badge { left: 10px; bottom: 10px; font-size: 0.58rem; }
                    .search-bar input { padding: 16px 52px 16px 48px; font-size: 16px; }
                    .search-ico { left: 18px; }
                    .search-kbd { display: none; }
                    .cat-title { padding: 14px 16px; }
                    .cat-title h2 { font-size: 1.25rem; }
                    .dish-list { padding: 6px 16px 12px; }
                    .dish-name { font-size: 0.92rem; }
                    .dish-price { gap: 12px; }
                    .dish-price span { min-width: 40px; }
                    .dual-head { gap: 12px; }
                    .dual-head b { width: 40px; }
                    .thali-card { padding: 22px 18px 18px; }
                }
            `}</style>
        </main>
    );
}
