import type { MetadataRoute } from "next";

const base = "https://aiveca.com.br";

// Posts mock do blog (mesma fonte de app/blog/page.tsx)
const blogSlugs = [
  "como-acessar-credito-rural",
  "importancia-documentacao-propriedade",
  "sustentabilidade-agricultura-moderna",
  "pronaf-tudo-que-voce-precisa-saber",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const publicRoutes = ["/", "/servicos", "/sobre", "/blog", "/contato"];
  return [
    ...publicRoutes.map((route) => ({ url: `${base}${route}` })),
    ...blogSlugs.map((slug) => ({ url: `${base}/blog/${slug}` })),
  ];
}
