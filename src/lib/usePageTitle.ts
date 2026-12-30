import { useEffect } from "react";

const SITE_NAME = "Riddarna af Bardhe";

/** Sets the browser-tab title, e.g. "Om oss – Riddarna af Bardhe", so each
 *  page has its own title (screen readers announce it, and tabs and
 *  bookmarks can be told apart). With no title it shows the site name. */
export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} – ${SITE_NAME}` : SITE_NAME;
  }, [title]);
}
