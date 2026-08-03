import type { MetadataRoute } from "next";

const BASE_URL = "https://renkify.net";

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: "*",
            allow: "/",
            // Token bazlı paylaşım sayfaları indekslenmesin.
            disallow: ["/share", "/en/share"],
        },
        sitemap: `${BASE_URL}/sitemap.xml`,
    };
}
