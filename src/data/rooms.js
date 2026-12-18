import { PROPERTY_MEDIA } from '@/data/propertyMedia';

const mediaImages = (slug, fallback) => PROPERTY_MEDIA.images[slug]?.map((image) => image.src) || fallback;

export const ASIATECH_BASE_URL = "https://bookings.asiatech.in/?page=8596&type=website";

export function buildAsiatechUrl(checkin, checkout) {
    const params = new URLSearchParams({
        page: "8596",
        type: "website",
    });
    if (checkin) params.set("checkin", checkin);
    if (checkout) params.set("checkout", checkout);
    return `https://bookings.asiatech.in/?${params.toString()}`;
}

export function buildWhatsAppRoomUrl(roomName, checkin, checkout) {
    const dates = checkin && checkout ? ` for ${checkin} to ${checkout}` : "";
    const msg = `Namaste! I would like to inquire about booking the *${roomName}* at Naari Home Stay, Mathura${dates}.`;
    return `https://wa.me/919359923689?text=${encodeURIComponent(msg)}`;
}

export const ROOMS = [
    {
        slug: "king-deluxe",
        name: "King Deluxe Room",
        subtitle: "Refined Comfort • King Bed",
        description:
            "A serene, air-conditioned sanctuary featuring a plush King-size bed, warm architectural lighting, tea and coffee station, en-suite modern bath, and access to our open-air sit-out.",
        highlights: ["King Size Bed", "Air Conditioning", "Tea & Coffee Maker", "En-Suite Bath", "High-Speed Wi-Fi"],
        images: mediaImages('king-deluxe', [
            "/images/rooms/king-deluxe/01.webp",
            "/images/rooms/king-deluxe/02.webp",
            "/images/rooms/king-deluxe/03.webp",
            "/images/rooms/king-deluxe/04.webp",
            "/images/rooms/king-deluxe/05.webp",
            "/images/rooms/king-deluxe/06.webp",
            "/images/rooms/king-deluxe/07.webp",
            "/images/rooms/king-deluxe/08.webp",
        ]),
    },
    {
        slug: "family-suite",
        name: "Family Suite (2 Interconnected King Deluxe)",
        subtitle: "Two Interconnected Rooms • Family Living",
        description:
            "Thoughtfully designed for families travelling together, combining two interconnected King Deluxe rooms with private bath facilities, kitchenette access, and warm hospitality.",
        highlights: ["2 Interconnected Rooms", "2 King Beds", "Kitchenette Access", "Balcony Sit-Out", "Smart TV"],
        images: mediaImages('family-suite', [
            "/images/rooms/family-suite/01.webp",
            "/images/rooms/family-suite/02.webp",
            "/images/rooms/family-suite/03.webp",
            "/images/rooms/family-suite/04.webp",
            "/images/rooms/family-suite/05.webp",
            "/images/rooms/family-suite/06.webp",
            "/images/rooms/family-suite/07.webp",
            "/images/rooms/family-suite/08.webp",
        ]),
    },
    {
        slug: "couples-deluxe",
        name: "Couples Deluxe Room",
        subtitle: "Intimate Sanctuary • Warm Ambient Design",
        description:
            "Tailored for couples seeking quiet luxury in Mathura—featuring curved floor-to-ceiling sheer drapery, warm pendant lighting, plush bedding, and curated bath amenities.",
        highlights: ["Romantic Lighting", "Plush King Bed", "Curated Bath Kit", "24h Power Backup", "Room Service"],
        images: mediaImages('couples-deluxe', [
            "/images/rooms/couples-deluxe/01.webp",
            "/images/rooms/couples-deluxe/02.webp",
            "/images/rooms/couples-deluxe/03.webp",
            "/images/rooms/couples-deluxe/04.webp",
            "/images/rooms/couples-deluxe/05.webp",
            "/images/rooms/couples-deluxe/06.webp",
            "/images/rooms/couples-deluxe/07.webp",
            "/images/rooms/couples-deluxe/08.webp",
        ]),
    },
    {
        slug: "twin-bedroom",
        name: "Twin Bed Room",
        subtitle: "Two Twin Beds • Friends & Spiritual Travellers",
        description:
            "Calm, sunlit accommodation with two comfortable twin beds, soft curved drapery, modern en-suite bathroom, and effortless access to Mathura's sacred temples.",
        highlights: ["2 Twin Beds", "Air Conditioning", "En-Suite Bath", "High-Speed Wi-Fi", "24h Hot & Cold Water"],
        images: mediaImages('twin-bedroom', [
            "/images/rooms/twin-bedroom/01.webp",
            "/images/rooms/twin-bedroom/02.webp",
            "/images/rooms/twin-bedroom/03.webp",
            "/images/rooms/twin-bedroom/04.webp",
            "/images/rooms/twin-bedroom/05.webp",
            "/images/rooms/twin-bedroom/06.webp",
            "/images/rooms/twin-bedroom/07.webp",
        ]),
    },
    {
        slug: "apartment-style",
        name: "Apartment Style Suite",
        subtitle: "Extended Stays • Private Kitchenette & Balcony",
        description:
            "Crafted for longer spiritual retreats and extended family stays, featuring a well-equipped kitchenette with microwave and induction, Netflix-ready Smart TV, and private terrace seating.",
        highlights: ["Full Kitchenette", "Microwave & Kettle", "Netflix Smart TV", "Private Balcony", "Housekeeping"],
        images: mediaImages('apartment-style', [
            "/images/rooms/apartment-style/01.webp",
            "/images/rooms/apartment-style/02.webp",
            "/images/rooms/apartment-style/03.webp",
            "/images/rooms/apartment-style/04.webp",
            "/images/rooms/apartment-style/05.webp",
            "/images/rooms/apartment-style/06.webp",
            "/images/rooms/apartment-style/07.webp",
            "/images/rooms/apartment-style/08.webp",
            "/images/rooms/apartment-style/09.webp",
            "/images/rooms/apartment-style/10.webp",
        ]),
    },
    {
        slug: "family-vacation-suite",
        name: "Family Vacation Suite",
        subtitle: "Multi-Room Residence • Living & Terrace",
        description:
            "An expansive residence offering separate sleeping quarters, a dedicated kitchenette, modern washrooms, and access to our breezy terrace lounge for relaxed family evenings.",
        highlights: ["Multi-Room Layout", "Dedicated Kitchen", "Terrace Lounge", "En-Suite Baths", "24h Room Service"],
        images: mediaImages('family-vacation-suite', [
            "/images/rooms/family-vacation-suite/01.webp",
            "/images/rooms/family-vacation-suite/02.webp",
            "/images/rooms/family-vacation-suite/03.webp",
            "/images/rooms/family-vacation-suite/04.webp",
            "/images/rooms/family-vacation-suite/05.webp",
            "/images/rooms/family-vacation-suite/06.webp",
            "/images/rooms/family-vacation-suite/07.webp",
            "/images/rooms/family-vacation-suite/08.webp",
        ]),
    },
    {
        slug: "grand-bedroom",
        name: "Grand Royal Suite",
        subtitle: "Signature Heritage Hall • Sculpted Braj Mural",
        description:
            "Our flagship grand suite—celebrating Braj heritage with a hand-sculpted Radha-Krishna Rasleela wall relief, plush blue chaise lounge, expansive seating, and multiple beds for distinguished group or VIP stays.",
        highlights: ["Radha-Krishna Mural", "Grand Living Hall", "Chaise Lounge", "Multiple Beds", "VIP Hospitality"],
        images: mediaImages('grand-bedroom', [
            "/images/rooms/grand-bedroom/01.webp",
            "/images/rooms/grand-bedroom/02.webp",
            "/images/rooms/grand-bedroom/03.webp",
            "/images/rooms/grand-bedroom/04.webp",
            "/images/rooms/grand-bedroom/05.webp",
        ]),
    },
];

export const PROPERTY_INFO = {
    name: "Naari Home Stay",
    tagline: "Sanctuary of Serenity in the Heart of Mathura",
    phonePrimary: "+91-9359923689",
    phoneSecondary: "+91-9634613320",
    email: "naarihomestay@gmail.com",
    addressLine1: "64/598, Chowki Baghbahadur, Dampier Nagar",
    addressLine2: "State Bank Chaurah, Opp. Police Chowki",
    city: "Mathura",
    state: "Uttar Pradesh",
    postalCode: "281001",
    country: "IN",
    mapsUrl: "https://maps.app.goo.gl/9oZu6agEPA1RtUtT8",
    website: "https://naarihomestays.com",
};
