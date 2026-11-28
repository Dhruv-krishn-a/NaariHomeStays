import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";
import { PROPERTY_INFO } from "@/data/rooms";

const inter = Inter({ subsets: ["latin"], variable: '--font-sans', display: 'swap' });
const cormorant = Cormorant_Garamond({
    subsets: ["latin"],
    weight: ['300', '400', '500', '600', '700'],
    style: ['normal', 'italic'],
    variable: '--font-serif',
    display: 'swap',
});

export const metadata = {
    metadataBase: new URL(PROPERTY_INFO.website),
    title: {
        default: "Naari Home Stay, Mathura | Boutique Homestay & Suites Near Janmabhoomi",
        template: "%s | Naari Home Stay, Mathura",
    },
    description:
        "Experience serene boutique hospitality at Naari Home Stay in Dampier Nagar, Mathura. 7 AC rooms & suites including Grand Royal Suite, pure vegetarian dining, 24/7 power backup & travel desk—2 mins from Mathura Junction.",
    keywords: [
        "Naari Home Stay Mathura",
        "homestay in Mathura",
        "luxury guest house Mathura",
        "rooms near Shri Krishna Janmabhoomi",
        "hotels near Mathura Junction",
        "Dampier Nagar Mathura stay",
        "family suite Mathura",
        "pure veg homestay Mathura",
    ],
    openGraph: {
        type: "website",
        locale: "en_IN",
        url: PROPERTY_INFO.website,
        siteName: "Naari Home Stay, Mathura",
        title: "Naari Home Stay | Sanctuary of Serenity in Mathura",
        description:
            "7 thoughtfully appointed rooms & suites in Dampier Nagar, Mathura—minutes from Mathura Junction and Shri Krishna Janmabhoomi.",
        images: [
            {
                url: "/images/exterior/facade-entrance.webp",
                width: 899,
                height: 1599,
                alt: "Naari Home Stay Mathura Entrance",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Naari Home Stay | Boutique Homestay in Mathura",
        description:
            "7 AC rooms & suites, pure vegetarian Rasoi, and 24/7 hospitality in Dampier Nagar, Mathura.",
        images: ["/images/exterior/facade-entrance.webp"],
    },
    alternates: {
        canonical: "/",
    },
};

const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: PROPERTY_INFO.name,
    description:
        "Boutique homestay in Dampier Nagar, Mathura offering 7 air-conditioned rooms and suites, pure vegetarian dining, high-speed Wi-Fi, on-site parking, and Braj travel desk.",
    url: PROPERTY_INFO.website,
    telephone: [PROPERTY_INFO.phonePrimary, PROPERTY_INFO.phoneSecondary],
    email: PROPERTY_INFO.email,
    image: `${PROPERTY_INFO.website}/images/exterior/facade-entrance.webp`,
    checkinTime: "12:00",
    checkoutTime: "11:00",
    numberOfRooms: 7,
    address: {
        "@type": "PostalAddress",
        streetAddress: `${PROPERTY_INFO.addressLine1}, ${PROPERTY_INFO.addressLine2}`,
        addressLocality: PROPERTY_INFO.city,
        addressRegion: PROPERTY_INFO.state,
        postalCode: PROPERTY_INFO.postalCode,
        addressCountry: PROPERTY_INFO.country,
    },
    amenityFeature: [
        { "@type": "LocationFeatureSpecification", name: "Free Wi-Fi", value: true },
        { "@type": "LocationFeatureSpecification", name: "Air Conditioning", value: true },
        { "@type": "LocationFeatureSpecification", name: "Free Parking", value: true },
        { "@type": "LocationFeatureSpecification", name: "Pure Vegetarian Dining", value: true },
        { "@type": "LocationFeatureSpecification", name: "24-Hour Room Service", value: true },
    ],
};

export default function RootLayout({ children }) {
    return (
        <html lang="en" className={`${inter.variable} ${cormorant.variable}`}>
            <head>
                <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />
            </head>
            <body>
                <Header />
                <div style={{ minHeight: '100vh' }}>
                    {children}
                </div>
                <FloatingContact />
                <Footer />
            </body>
        </html>
    );
}
