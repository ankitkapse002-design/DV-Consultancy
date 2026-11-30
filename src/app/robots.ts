import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://dvconsultancy.in";
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/privacy-policy", "/legal/terms"],
        disallow: ["/api/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
