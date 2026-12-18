import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { VERIFIED_REVIEWS, PLATFORM_RATINGS } from '@/data/reviews';

const GUEST_REVIEWS_FILE = path.join(process.cwd(), 'data', 'guest-reviews.json');
const IMPORTED_GOOGLE_REVIEWS_FILE = path.join(process.cwd(), 'data', 'google-reviews.json');

function readJsonArray(filePath) {
    try {
        if (fs.existsSync(filePath)) {
            const raw = fs.readFileSync(filePath, 'utf-8');
            const parsed = JSON.parse(raw);
            return Array.isArray(parsed) ? parsed : [];
        }
    } catch (err) {
        console.error(`Failed to read ${filePath}:`, err);
    }
    return [];
}

function normalizeImportedReview(item, idx) {
    const photos = Array.isArray(item.photos)
        ? item.photos
        : Array.isArray(item.reviewImageUrls)
        ? item.reviewImageUrls
        : [];
    const videos = Array.isArray(item.videos)
        ? item.videos
        : Array.isArray(item.reviewVideoUrls)
        ? item.reviewVideoUrls
        : [];

    return {
        id: item.id || item.reviewId || `imported-${idx}`,
        author: item.author || item.name || item.reviewerName || 'Verified Guest',
        rating: Number(item.rating ?? item.stars ?? 5),
        relativeTime: item.relativeTime || item.publishAt || item.publishedAtDate?.slice(0, 10) || 'Verified Stay',
        source: item.source || 'Google',
        stayType: item.stayType || item.tripType || 'Verified Google Guest',
        text: item.text || item.textTranslated || item.comment || '',
        photos,
        videos,
    };
}

function saveGuestReview(review) {
    const dir = path.dirname(GUEST_REVIEWS_FILE);
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
    const existing = readJsonArray(GUEST_REVIEWS_FILE);
    const updated = [review, ...existing].slice(0, 50);
    fs.writeFileSync(GUEST_REVIEWS_FILE, JSON.stringify(updated, null, 2), 'utf-8');
    return updated;
}

export async function GET() {
    const apiKey = process.env.GOOGLE_PLACES_API_KEY;
    const placeId = process.env.GOOGLE_PLACE_ID;
    const guestSubmitted = readJsonArray(GUEST_REVIEWS_FILE);
    const importedRaw = readJsonArray(IMPORTED_GOOGLE_REVIEWS_FILE);
    const importedReviews = importedRaw.map(normalizeImportedReview).filter((r) => r.text || r.photos.length || r.videos.length);

    if (importedReviews.length > 0) {
        return NextResponse.json({
            source: 'google_imported',
            rating: 4.8,
            totalReviews: Math.max(800, importedReviews.length + guestSubmitted.length),
            platforms: PLATFORM_RATINGS,
            reviews: [...guestSubmitted, ...importedReviews],
        });
    }

    if (apiKey && placeId) {
        try {
            const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${encodeURIComponent(
                placeId
            )}&fields=name,rating,user_ratings_total,reviews,url&reviews_sort=newest&key=${encodeURIComponent(apiKey)}`;

            const res = await fetch(url, { next: { revalidate: 3600 } });
            const data = await res.json();

            if (data.status === 'OK' && data.result) {
                const googleReviews = (data.result.reviews || []).map((r, idx) => ({
                    id: `google-${r.time || idx}`,
                    author: r.author_name,
                    rating: r.rating,
                    relativeTime: r.relative_time_description,
                    profilePhoto: r.profile_photo_url || null,
                    source: 'Google',
                    stayType: 'Verified Google Guest',
                    text: r.text,
                    photos: [],
                    videos: [],
                }));

                return NextResponse.json({
                    source: 'google_live',
                    rating: data.result.rating || 4.8,
                    totalReviews: data.result.user_ratings_total || 800,
                    googleMapsUrl: data.result.url || null,
                    platforms: PLATFORM_RATINGS,
                    reviews: [...guestSubmitted, ...googleReviews],
                });
            }
        } catch (err) {
            console.error('Google Places API fetch failed, falling back to curated reviews:', err);
        }
    }

    return NextResponse.json({
        source: 'verified_curated',
        rating: 4.8,
        totalReviews: 800 + guestSubmitted.length,
        platforms: PLATFORM_RATINGS,
        reviews: [...guestSubmitted, ...VERIFIED_REVIEWS],
    });
}

export async function POST(request) {
    try {
        const body = await request.json();
        const name = (body.name || '').trim();
        const comment = (body.comment || '').trim();
        const stayType = (body.stayType || 'Guest Stay').trim();
        const rating = Math.min(5, Math.max(1, Number(body.rating) || 5));

        if (!name || !comment || comment.length < 5) {
            return NextResponse.json(
                { error: 'Please provide your name and a brief review (at least 5 characters).' },
                { status: 400 }
            );
        }

        const newReview = {
            id: `guest-${Date.now()}`,
            author: name.slice(0, 80),
            rating,
            relativeTime: 'Just now',
            source: 'Direct Guest',
            stayType: stayType.slice(0, 60),
            text: comment.slice(0, 800),
            photos: [],
            videos: [],
        };

        saveGuestReview(newReview);

        return NextResponse.json({ ok: true, review: newReview }, { status: 201 });
    } catch (err) {
        console.error('Error saving guest review:', err);
        return NextResponse.json({ error: 'Unable to submit review right now.' }, { status: 500 });
    }
}
