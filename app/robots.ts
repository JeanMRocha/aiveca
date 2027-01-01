import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/portal", "/login", "/cadastro"],
    },
    sitemap: "https://aiveca.com.br/sitemap.xml",
  };
}
