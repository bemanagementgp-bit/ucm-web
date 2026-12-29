import type { MetadataRoute } from "next";
import { services } from "@/data/services";
import { professionals } from "@/data/professionals";
import { articles } from "@/data/articles";

const BASE_URL = "https://ucmlaplata.com";

// Con barra final: el sitio usa `trailingSlash` y la versión sin barra redirige.
// Sin priority/changefreq (Google los ignora) ni fechas de build (solo sirven si son reales).
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    { url: `${BASE_URL}/` },
    { url: `${BASE_URL}/unidad/` },
    { url: `${BASE_URL}/servicios/` },
    { url: `${BASE_URL}/profesionales/` },
    { url: `${BASE_URL}/novedades/` },
    { url: `${BASE_URL}/turnos/` },
    { url: `${BASE_URL}/contacto/` },
  ];

  const servicePages = services.map((s) => ({
    url: `${BASE_URL}/servicios/${s.slug}/`,
  }));

  const professionalPages = professionals
    .filter((p) => !p.noDetailPage)
    .map((p) => ({
      url: `${BASE_URL}/profesionales/${p.slug}/`,
    }));

  const articlePages = articles.map((a) => ({
    url: `${BASE_URL}/novedades/${a.slug}/`,
    lastModified: new Date(a.date),
  }));

  return [...staticPages, ...servicePages, ...professionalPages, ...articlePages];
}
