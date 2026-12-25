import { Fragment } from "react";
import { Link } from "@tanstack/react-router";

type Crumb = { label: string; to?: string };

type PageHeroProps = {
  title: string;
  /** Optional buttons shown under the title */
  children?: React.ReactNode;
  /** The home page: no path line */
  home?: boolean;
  /**
   * Path line in the top left of the first section. Defaults to "Hem / {title}". The last crumb
   * is the current page and is not a link.
   */
  crumbs?: Crumb[];
};

/**
 * Top-of-page photo with a torn bottom edge (see .header-torn in index.css).
 * Give the section directly below it the `after-header` class so it slides
 * up under the tear.
 */
export function PageHero({ title, children, home, crumbs }: PageHeroProps) {
  const path = crumbs ?? [{ label: "Hem", to: "/" }, { label: title }];

  return (
    <>
      <div className="header-torn">
        <div className="top-image">
          <div className="page-hero-content">
            <h1>{title}</h1>
            {children && <div className="page-hero-actions">{children}</div>}
          </div>
        </div>
      </div>
      {!home && (
        // Zero-height layer at the bottom of the header, so the path line
        // sits in the top left of the first section without moving it
        <div className="page-crumbs-anchor">
          <nav aria-label="Du är här" className="page-crumbs">
            {path.map((crumb, i) => (
              <Fragment key={crumb.label}>
                {i > 0 && <span aria-hidden="true">/</span>}
                {crumb.to && i < path.length - 1 ? (
                  <Link to={crumb.to}>{crumb.label}</Link>
                ) : (
                  <span aria-current="page">{crumb.label}</span>
                )}
              </Fragment>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}
