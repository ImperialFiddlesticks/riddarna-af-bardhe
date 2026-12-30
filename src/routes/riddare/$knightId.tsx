import { createFileRoute, Link } from "@tanstack/react-router";
import { KNIGHTS, getKnightById } from "@/data/knights";
import { PhotoGallery } from "@/components/PhotoGallery";
import { FletchedArrow } from "@/components/icons/FletchedArrow";
import "./knight.css";
import { usePageTitle } from "@/lib/usePageTitle";

export const Route = createFileRoute("/riddare/$knightId")({
  component: KnightRouteComponent,
});

/** Shown until a knight has a motto of their own */
const MOTTO_PLACEHOLDER = "Lorem ipsum dolor sit amet.";

/**
 * Knight page ("banner herald" layout): a navy velvet banner with the coat
 * of arms, name and motto; a torn edge into parchment with the portrait,
 * facts and bio; then the gallery and links to the previous/next knight.
 */
function KnightRouteComponent() {
  const { knightId } = Route.useParams();
  const knight = getKnightById(knightId);
  usePageTitle(knight?.title ?? "Riddare");

  if (!knight) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-12 text-dark">
        <h1 className="text-2xl font-['Cormorant_SC']">
          Riddaren hittades inte
        </h1>
        <p className="mt-2 text-text-body">Ingen riddare med id: {knightId}</p>
      </div>
    );
  }

  const index = KNIGHTS.findIndex((k) => k.id === knight.id);
  const prev = KNIGHTS[(index - 1 + KNIGHTS.length) % KNIGHTS.length];
  const next = KNIGHTS[(index + 1) % KNIGHTS.length];
  const hasFacts = Boolean(knight.name || knight.favoriteWeapon);

  return (
    <div className="main-container">
      <header className="knight-banner paper velvet">
        <nav aria-label="Du är här" className="knight-crumbs">
          <Link to="/">Hem</Link>
          <span aria-hidden="true">/</span>
          <Link to="/om-oss">Om oss</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{knight.title}</span>
        </nav>

        <div className="knight-banner-inner">
          {knight.coatOfArms ? (
            <img
              src={knight.coatOfArms}
              alt={`${knight.title}s vapensköld`}
              className="knight-arms"
            />
          ) : (
            <span aria-hidden="true" className="knight-arms-empty" />
          )}
          <h1 className="knight-name">{knight.title}</h1>
          <p className="knight-motto">“{knight.tagline ?? MOTTO_PLACEHOLDER}”</p>
        </div>
      </header>

      <img
        alt=""
        aria-hidden="true"
        className="section-divider paper knight-divider"
        src="/torn-dividers/2-blue-top-light-bottom.png"
      />

      <div className="knight-body paper">
        <div className="knight-body-inner">
          <section className="knight-intro">
            <img
              src={knight.imageSrc}
              alt={knight.imageAlt}
              style={{ objectPosition: knight.imagePosition }}
              className="knight-portrait photo-frame"
            />
            <div className="knight-text">
              {hasFacts && (
                <dl className="knight-facts">
                  {knight.name && (
                    <div>
                      <dt>Namn</dt>
                      <dd>{knight.name}</dd>
                    </div>
                  )}
                  {knight.favoriteWeapon && (
                    <div>
                      <dt>Favoritvapen</dt>
                      <dd>{knight.favoriteWeapon}</dd>
                    </div>
                  )}
                </dl>
              )}
              <h2 className="subsection-headline text-dark mb-3">Biografi</h2>
              {knight.description ? (
                <p className="text-text-body leading-relaxed">
                  {knight.description}
                </p>
              ) : (
                <p className="text-text-body italic">Kommer snart.</p>
              )}
            </div>
          </section>

          <section className="knight-gallery-section">
            <h2 className="section-headline text-dark text-center mb-8">
              Galleri
            </h2>
            {knight.gallery && knight.gallery.length > 0 ? (
              <PhotoGallery
                photos={knight.gallery}
                gridClassName="knight-gallery"
                thumbClassName="knight-gallery-photo photo-frame"
              />
            ) : (
              <p className="text-text-body italic text-center">
                Fler bilder kommer snart.
              </p>
            )}
          </section>

          <nav aria-label="Fler riddare" className="knight-pager">
            <Link
              to="/riddare/$knightId"
              params={{ knightId: prev.id }}
              className="knight-pager-link"
              aria-label={`Föregående riddare: ${prev.title}`}
            >
              <FletchedArrow
                className="knight-pager-arrow knight-pager-arrow-back"
                size={30}
              />
              Föregående
            </Link>
            <Link to="/om-oss" className="knight-pager-all">
              Alla riddare
            </Link>
            <Link
              to="/riddare/$knightId"
              params={{ knightId: next.id }}
              className="knight-pager-link knight-pager-next"
              aria-label={`Nästa riddare: ${next.title}`}
            >
              Nästa
              <FletchedArrow className="knight-pager-arrow" size={30} />
            </Link>
          </nav>
        </div>
      </div>
    </div>
  );
}
