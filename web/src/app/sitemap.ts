import type { MetadataRoute } from "next";

const BASE_URL = "https://renkify.net";

// Web tarafında veritabanı yok; herkese açık tek içerik landing sayfası.
// Token bazlı paylaşım sayfaları sitemap dışında bırakılır.
export default function sitemap(): MetadataRoute.Sitemap {
    const lastModified = new Date();

    return [
        {
            url: BASE_URL,
            lastModified,
            changeFrequency: "monthly",
            priority: 1,
        },
        {
            url: `${BASE_URL}/en`,
            lastModified,
            changeFrequency: "monthly",
            priority: 1,
        },
        {
            url: `${BASE_URL}/privacy`,
            lastModified,
            changeFrequency: "yearly",
            priority: 0.5,
        },
        {
            url: `${BASE_URL}/en/privacy`,
            lastModified,
            changeFrequency: "yearly",
            priority: 0.5,
        },
        {
            url: `${BASE_URL}/terms`,
            lastModified,
            changeFrequency: "yearly",
            priority: 0.5,
        },
        {
            url: `${BASE_URL}/en/terms`,
            lastModified,
            changeFrequency: "yearly",
            priority: 0.5,
        },
        {
            url: `${BASE_URL}/kvkk`,
            lastModified,
            changeFrequency: "yearly",
            priority: 0.5,
        },
        {
            url: `${BASE_URL}/en/kvkk`,
            lastModified,
            changeFrequency: "yearly",
            priority: 0.5,
        },
        {
            url: `${BASE_URL}/cookies`,
            lastModified,
            changeFrequency: "yearly",
            priority: 0.5,
        },
        {
            url: `${BASE_URL}/en/cookies`,
            lastModified,
            changeFrequency: "yearly",
            priority: 0.5,
        },
    ];
}
