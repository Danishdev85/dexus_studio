import { useEffect } from "react";

/**
 * Sets the page title and description (plus Open Graph copies) for the
 * current route, so every page can be indexed and ranked on its own.
 * Also sets the canonical URL and og:url for the current route, derived
 * from the live path under the site base URL.
 */
const SITE_BASE = "https://danishdev85.github.io/dexus_studio";

export function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title;
    const setMeta = (selector, key, keyValue, value) => {
      let el = document.head.querySelector(selector);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(key, keyValue);
        document.head.appendChild(el);
      }
      el.setAttribute("content", value);
    };
    setMeta('meta[name="description"]', "name", "description", description);
    setMeta('meta[property="og:title"]', "property", "og:title", title);
    setMeta('meta[property="og:description"]', "property", "og:description", description);
    setMeta('meta[name="twitter:title"]', "name", "twitter:title", title);
    setMeta('meta[name="twitter:description"]', "name", "twitter:description", description);

    // Canonical + og:url for this route (home keeps the base URL with a
    // trailing slash; every other route appends its path).
    const path = window.location.pathname.replace(/^\/dexus_studio/, "") || "/";
    const pageUrl = path === "/" ? `${SITE_BASE}/` : `${SITE_BASE}${path}`;
    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", pageUrl);
    setMeta('meta[property="og:url"]', "property", "og:url", pageUrl);
  }, [title, description]);
}
