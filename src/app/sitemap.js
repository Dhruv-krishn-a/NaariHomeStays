import { PROPERTY_INFO } from "@/data/rooms";

export default function sitemap() {
    const routes = ["", "/about", "/rooms", "/menu", "/places-to-visit", "/amenities", "/gallery", "/reviews", "/contact", "/payment"];
    return routes.map((route) => ({
        url: `${PROPERTY_INFO.website}${route}`,
        lastModified: new Date(),
        changeFrequency: route === "" || route === "/rooms" ? "weekly" : "monthly",
        priority: route === "" ? 1.0 : route === "/rooms" ? 0.9 : 0.7,
    }));
}
