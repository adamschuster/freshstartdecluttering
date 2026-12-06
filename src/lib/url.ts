/**
 * Builds a link that works whether the site is served from the domain root
 * (www.freshstartdecluttering.net) or from a GitHub sub-folder
 * (adamschuster.github.io/freshstartdecluttering).
 *
 *   url("/about")            -> "/about"  or  "/freshstartdecluttering/about"
 *   url("images/logo.png")   -> "/images/logo.png" or "/freshstartdecluttering/images/logo.png"
 */
const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export function url(path = "/"): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${base}${clean}` || "/";
}

/** Shortcut for files in public/images/. */
export const img = (file: string) => url(`/images/${file}`);
