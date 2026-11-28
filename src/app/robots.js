import { PROPERTY_INFO } from "@/data/rooms";

export default function robots() {
    return {
        rules: {
            userAgent: "*",
            allow: "/",
        },
        sitemap: `${PROPERTY_INFO.website}/sitemap.xml`,
    };
}
