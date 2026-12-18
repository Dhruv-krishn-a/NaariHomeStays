// Smart menu search: typo-tolerant, alias-aware, understands price phrases.

const ALIASES = {
    chai: 'tea',
    sabzi: 'sabji',
    subji: 'sabji',
    sabji: 'sabji',
    curry: 'sabji',
    chawal: 'rice',
    curd: 'dahi',
    yogurt: 'dahi',
    pakora: 'pakoda',
    pakode: 'pakoda',
    pakoras: 'pakoda',
    pakodas: 'pakoda',
    chat: 'chaat',
    chaat: 'chaat',
    parantha: 'paratha',
    parathas: 'paratha',
    prantha: 'paratha',
    paranthe: 'paratha',
    rotis: 'roti',
    chapati: 'roti',
    chapatti: 'roti',
    nan: 'naan',
    cashew: 'kaju',
    almond: 'badam',
    almonds: 'badam',
    peanut: 'peanut',
    mushroom: 'mushroom',
    snack: 'snacks',
    drink: 'water',
    drinks: 'water',
    beverage: 'tea',
    beverages: 'tea',
    cofee: 'coffee',
    kofi: 'coffee',
    pulav: 'pulao',
    pilaf: 'pulao',
    pulaw: 'pulao',
    dal: 'dal',
    daal: 'dal',
    dhal: 'dal',
    makhni: 'makhani',
    makhanwala: 'makhani',
    shai: 'shahi',
    panir: 'paneer',
    paner: 'paneer',
    panner: 'paneer',
    chole: 'chole',
    chhole: 'chole',
    chola: 'chole',
    choley: 'chole',
    rajma: 'rajma',
    razma: 'rajma',
    sandwhich: 'sandwich',
    sandwitch: 'sandwich',
    sandwiches: 'sandwich',
};

export const normalize = (s) =>
    String(s || '')
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();

const canon = (w) => ALIASES[w] || w;

const words = (s) => normalize(s).split(' ').filter(Boolean).map(canon);

function levenshtein(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    const prev = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
        let cur = [i];
        let rowMin = i;
        for (let j = 1; j <= b.length; j++) {
            const v = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
            cur.push(v);
            if (v < rowMin) rowMin = v;
        }
        if (rowMin > max) return max + 1;
        for (let j = 0; j <= b.length; j++) prev[j] = cur[j];
    }
    return prev[b.length];
}

// Pull price phrases out of the query: "under 100", "below 80", "< 120", "above 150", "50-100"
export function parseQuery(raw) {
    let q = ` ${String(raw || '').toLowerCase()} `;
    const price = { min: null, max: null };

    const range = q.match(/(\d{2,3})\s*(?:-|to)\s*(\d{2,3})/);
    if (range) {
        price.min = Math.min(+range[1], +range[2]);
        price.max = Math.max(+range[1], +range[2]);
        q = q.replace(range[0], ' ');
    }
    const under = q.match(/(?:under|below|less than|upto|up to|within|max|<=?)\s*₹?\s*(\d{2,3})/);
    if (under) {
        price.max = +under[1];
        q = q.replace(under[0], ' ');
    }
    const over = q.match(/(?:above|over|more than|min|>=?)\s*₹?\s*(\d{2,3})/);
    if (over) {
        price.min = +over[1];
        q = q.replace(over[0], ' ');
    }
    let cheap = false;
    if (/\b(cheap|cheapest|budget|affordable|low price)\b/.test(q)) {
        cheap = true;
        q = q.replace(/\b(cheap|cheapest|budget|affordable|low price)\b/g, ' ');
    }
    let half = false;
    if (/\bhalf\b/.test(q)) {
        half = true;
        q = q.replace(/\bhalf\b/g, ' ');
    }
    const lone = q.match(/^\s*₹?\s*(\d{2,3})\s*$/);
    if (lone) {
        price.max = +lone[1];
        q = ' ';
    }
    const tokens = words(q.replace(/[₹]/g, ' ')).filter((t) => t.length > 0 && t !== 'and' && t !== 'with' && t !== 'the');
    return { tokens, price, cheap, half };
}

function tokenScore(token, hayWords) {
    let best = 0;
    for (const w of hayWords) {
        if (w === token) return 4;
        if (w.startsWith(token)) best = Math.max(best, 3);
        else if (token.length >= 3 && w.includes(token)) best = Math.max(best, 2);
        else if (token.length >= 4) {
            const max = token.length >= 7 ? 2 : 1;
            if (levenshtein(token, w, max) <= max) best = Math.max(best, 1);
            else if (w.length > token.length) {
                // typo within a prefix, e.g. "panner" vs "paneer"
                const pre = w.slice(0, token.length);
                if (levenshtein(token, pre, 1) <= 1) best = Math.max(best, 1);
            }
        }
    }
    return best;
}

function runSearch(categories, raw, includeCat) {
    const parsed = parseQuery(raw);
    const { tokens, price, cheap, half } = parsed;
    const active = tokens.length > 0 || price.min !== null || price.max !== null || cheap || half;
    if (!active) return { active: false, parsed, results: [], total: 0 };

    const results = [];
    let total = 0;
    categories.forEach((cat) => {
        const catWords = words(cat.name);
        const hits = [];
        cat.items.forEach((it) => {
            if (price.max !== null && it.price > price.max) return;
            if (price.min !== null && it.price < price.min) return;
            if (half && !it.half) return;
            const hay = includeCat ? [...words(it.name), ...catWords] : words(it.name);
            let score = 0;
            let ok = true;
            for (const t of tokens) {
                const s = tokenScore(t, hay);
                if (!s) {
                    ok = false;
                    break;
                }
                score += s;
            }
            if (ok) hits.push({ item: it, score });
        });
        if (hits.length) {
            hits.sort((a, b) => b.score - a.score || (cheap ? a.item.price - b.item.price : 0));
            if (cheap) hits.sort((a, b) => a.item.price - b.item.price);
            total += hits.length;
            results.push({ cat, hits, best: Math.max(...hits.map((h) => h.score)) });
        }
    });
    results.sort((a, b) => b.best - a.best);
    return { active: true, parsed, results, total };
}

export function searchMenu(categories, raw) {
    // Prefer dish-name matches; fall back to category names (e.g. "snacks", "combos").
    const byName = runSearch(categories, raw, false);
    if (!byName.active || byName.total > 0) return byName;
    return runSearch(categories, raw, true);
}

// Suggest a corrected spelling when nothing matched.
export function didYouMean(categories, raw) {
    const vocab = new Set();
    categories.forEach((c) => {
        words(c.name).forEach((w) => vocab.add(w));
        c.items.forEach((i) => words(i.name).forEach((w) => vocab.add(w)));
    });
    const tokens = parseQuery(raw).tokens;
    if (!tokens.length) return null;
    const fixed = tokens.map((t) => {
        if (vocab.has(t)) return t;
        let best = null;
        let bestD = 3;
        vocab.forEach((w) => {
            const d = levenshtein(t, w, 2);
            if (d < bestD) {
                bestD = d;
                best = w;
            }
        });
        return best || t;
    });
    const s = fixed.join(' ');
    return s !== tokens.join(' ') ? s : null;
}

export function highlightParts(text, tokens) {
    const lower = text.toLowerCase();
    const ranges = [];
    tokens.forEach((t) => {
        // Also try original (pre-alias) spellings by matching the token itself
        let from = 0;
        while (t && from < lower.length) {
            const idx = lower.indexOf(t, from);
            if (idx === -1) break;
            ranges.push([idx, idx + t.length]);
            from = idx + t.length;
        }
    });
    if (!ranges.length) return [{ text, hit: false }];
    ranges.sort((a, b) => a[0] - b[0]);
    const merged = [ranges[0].slice()];
    for (let i = 1; i < ranges.length; i++) {
        const last = merged[merged.length - 1];
        if (ranges[i][0] <= last[1]) last[1] = Math.max(last[1], ranges[i][1]);
        else merged.push(ranges[i].slice());
    }
    const parts = [];
    let pos = 0;
    merged.forEach(([s, e]) => {
        if (s > pos) parts.push({ text: text.slice(pos, s), hit: false });
        parts.push({ text: text.slice(s, e), hit: true });
        pos = e;
    });
    if (pos < text.length) parts.push({ text: text.slice(pos), hit: false });
    return parts;
}

export const SUGGESTIONS = ['Paneer', 'Paratha', 'Tea', 'Pakoda', 'Rice', 'under 100', 'Sandwich', 'Combo'];
