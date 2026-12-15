import { site } from "@/data/site";

/** Returns an absolute URL for a site-relative path. Already-absolute URLs pass through unchanged. */
export function absoluteUrl(path = "/"): string {
  if (/^https?:\/\//i.test(path)) return path;
  const base = site.url.replace(/\/$/, "");
  if (!path || path === "/") return `${base}/`;
  return `${base}${path.startsWith("/") ? "" : "/"}${path}`;
}
