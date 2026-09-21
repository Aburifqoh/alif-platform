/**
 * The admin app is deployed separately from the public site, so links that
 * point at public/portal pages must be absolute. Mirrors the convention in
 * apps/web/src/app/layout.tsx.
 */
export const WEB_BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://alif.ng";

export function webUrl(path: string) {
  return `${WEB_BASE_URL.replace(/\/$/, "")}${path.startsWith("/") ? path : `/${path}`}`;
}
