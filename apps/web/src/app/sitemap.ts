import type { MetadataRoute } from "next";
import { createClient } from "@alif/database/server";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://alif.ng";

/** Public pages that always exist, with how often they realistically change. */
const STATIC_ROUTES: { path: string; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"]; priority: number }[] = [
  { path: "", changeFrequency: "weekly", priority: 1 },
  { path: "/about", changeFrequency: "monthly", priority: 0.8 },
  { path: "/about/governance", changeFrequency: "monthly", priority: 0.6 },
  { path: "/programmes", changeFrequency: "monthly", priority: 0.8 },
  { path: "/hostel", changeFrequency: "weekly", priority: 0.9 },
  { path: "/hostel/notices", changeFrequency: "weekly", priority: 0.7 },
  { path: "/hostel/rules", changeFrequency: "monthly", priority: 0.7 },
  { path: "/events", changeFrequency: "weekly", priority: 0.7 },
  { path: "/articles", changeFrequency: "weekly", priority: 0.7 },
  { path: "/donate", changeFrequency: "monthly", priority: 0.8 },
  { path: "/contact", changeFrequency: "yearly", priority: 0.5 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
  { path: "/refund-policy", changeFrequency: "yearly", priority: 0.3 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = STATIC_ROUTES.map((r) => ({
    url: `${BASE_URL}${r.path}`,
    lastModified: new Date(),
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));

  // Published content gets its own entries. A failure here must not take the
  // whole sitemap down, so each query is tolerated independently.
  try {
    const supabase = await createClient();

    const { data: articles } = await supabase
      .from("articles")
      .select("slug, updated_at")
      .eq("is_approved", true);

    for (const a of articles ?? []) {
      if (!a.slug) continue;
      entries.push({
        url: `${BASE_URL}/articles/${a.slug}`,
        lastModified: a.updated_at ? new Date(a.updated_at) : new Date(),
        changeFrequency: "yearly",
        priority: 0.6,
      });
    }

    const { data: notices } = await supabase
      .from("hostel_notices")
      .select("slug, updated_at")
      .eq("status", "published");

    for (const n of notices ?? []) {
      if (!n.slug) continue;
      entries.push({
        url: `${BASE_URL}/hostel/notices/${n.slug}`,
        lastModified: n.updated_at ? new Date(n.updated_at) : new Date(),
        changeFrequency: "monthly",
        priority: 0.5,
      });
    }
  } catch (err) {
    console.error("[sitemap] could not add dynamic entries", err);
  }

  return entries;
}
