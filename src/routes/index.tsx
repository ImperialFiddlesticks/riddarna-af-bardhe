import { createFileRoute, Link } from "@tanstack/react-router";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { PageHero } from "@/components/PageHero";
import { Button } from "@/components/Button";
import { formatEventDate, getNextEvent } from "@/data/events";
import { EventImage } from "@/components/EventImage";
import { FletchedArrow } from "@/components/icons/FletchedArrow";
import { usePageTitle } from "@/lib/usePageTitle";

// Teasers for the Evenemang page. `hash` must match an id on that page.
// Add `image: "/some-photo.jpg"` to show a photo instead of the placeholder.
const EVENT_TEASERS: {
  title: string;
  description: string;
  hash: string;
  image?: string;
  /** Extra classes for the photo, e.g. "photo-contrast" */
  imageClass?: string;
  /** object-position for the shield crop, e.g. "10% center" */
  imagePosition?: string;
}[] = [
  {
    title: "Tornerspel",
    description: "Lans, svärd och rännarbana – se riddarna tävla.",
    hash: "tornerspel",
    image: "/web/Ringar-384x216-2-scaled.jpg",
  },
  {
    title: "Riddaruppvisningar",
    description: "Tornerspel, gycklare och fotsoldater till ditt evenemang.",
    hash: "riddaruppvisningar",
    image: "/web/deonda.jpg",
    imageClass: "photo-contrast",
  },
  {
    title: "Bröllop",
    description: "En riddarvärdig inramning för er stora dag.",
    hash: "brollop",
    image: "/web/degoda.jpg",
    imageClass: "photo-contrast",
  },
  {
    title: "Svensexor & Möhippor",
    description: "Tornerspel och riddarutmaningar för hela gänget.",
    hash: "svensexor-mohippor",
    image: "/web/ormvråk-vin.jpg",
    imagePosition: "8% center",
  },
];

/** Shield outline, same shape as the mask on .event-teaser-photo */
const SHIELD_PATH = "M0 0H100V58C100 88 78 106 50 120C22 106 0 88 0 58Z";

export const Route = createFileRoute("/")({
  component: RouteComponent,
});

function RouteComponent() {
  usePageTitle();
  const nextEvent = getNextEvent();

  return (
    <div className="main-container">
      <PageHero title="Riddarna af Bardhe" home>
        <Button
          to="/föreningen"
          hash="medlemskap"
          variant="cta-light"
          className="btn-equal"
        >
          Bli medlem
        </Button>
        <Button to="/kalender" variant="outline-light" className="btn-equal">
          Se kalendern
        </Button>
      </PageHero>
      <div className="info-container paper after-header before-divider">
        <div className="info-box">
          <Card className="bg-transparent border-0 shadow-none">
            <CardContent className="p-0 flex flex-col lg:flex-row items-center gap-6">
              <img
                alt="Riddare och medlemmar i medeltida rustning och dräkt i en lummig allé"
                src="/riddare.jpg"
                className="w-full lg:w-[420px] lg:shrink-0 h-[240px] lg:h-[260px] object-cover shadow-md photo-frame"
              />
              <div className="text-center lg:text-left">
                <CardHeader className="p-0">
                  <h2 className="leading-none font-semibold section-headline mb-2 text-dark">
                    Föreningen
                  </h2>
                </CardHeader>
                <p className="text-text-body">
                  Riddarna af Bardhe är en ideell förening i Bålsta som håller
                  på med tornerspel – med en hyfsat unik twist. Hos oss kan du
                  träna för och delta i tornerspel som riddare utan att äga din
                  egen häst, tack vare ett nära samarbete med Apalle gårds
                  ridskola. Här finns plats för alla, oavsett om du vill rida
                  eller inte.
                </p>
                <Link to="/föreningen" className="text-link">
                  Läs mer om föreningen
                  <FletchedArrow className="text-link-arrow" size={22} />
                </Link>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-transparent border-0 shadow-none">
            <CardContent className="p-0 flex flex-col lg:flex-row items-center gap-6">
              <div className="text-center lg:text-left">
                <CardHeader className="p-0">
                  <h2 className="leading-none font-semibold section-headline mb-2 text-dark">
                    Tornerspel
                  </h2>
                </CardHeader>
                <p className="text-text-body">
                  För en medeltida riddare var tornerspelen en av de viktigaste
                  sysselsättningarna – en arena för att visa styrka, tapperhet
                  och ridderlig dygd. Det som en gång var blodiga krigsövningar
                  utvecklades genom seklerna till ordnade tävlingar med tydliga
                  regler. Idag lever den traditionen vidare, med moment på
                  rännarbanan och det som kallas skill at arms.
                </p>
                <Link to="/om-oss" hash="riddare" className="text-link">
                  Möt våra riddare
                  <FletchedArrow className="text-link-arrow" size={22} />
                </Link>
              </div>
              <img
                alt="Riddare till häst med fanor och fotfolk uppställda på tornerspelsbanan inför publik"
                src="/riddare2.jpg"
                className="w-full lg:w-[420px] lg:shrink-0 h-[240px] lg:h-[260px] object-cover shadow-md photo-frame"
              />
            </CardContent>
          </Card>
        </div>
      </div>
      <img
        alt=""
        aria-hidden="true"
        className="section-divider paper"
        src="/torn-dividers/1-light-top-blue-bottom.png"
      />

      {/* Nästa evenemang (DESIGN-IDEAS 5b), filled from src/data/events.ts */}
      <div className="next-event paper velvet">
        <div className="next-event-inner">
          <h2 className="section-headline text-text-muted mb-6">
            Nästa evenemang
          </h2>
          {nextEvent ? (
            <div className="next-event-card">
              <EventImage event={nextEvent} tone="dark" className="mb-5" />
              <h3 className="next-event-title">{nextEvent.title}</h3>
              <p className="next-event-when">
                {formatEventDate(nextEvent)}
                {nextEvent.location && <> · {nextEvent.location}</>}
              </p>
              {nextEvent.description && (
                <p className="next-event-text">{nextEvent.description}</p>
              )}
            </div>
          ) : (
            <p className="next-event-text">
              Nya datum kommer snart – håll utkik i kalendern.
            </p>
          )}
          <Button to="/kalender" variant="cta-light" className="mt-8">
            Se kalendern
          </Button>
        </div>
      </div>

      <img
        alt=""
        aria-hidden="true"
        className="section-divider paper"
        src="/torn-dividers/4-blue-top-dark-bottom.png"
      />

      {/* Evenemang teasers */}
      <div className="event-teasers paper after-high-divider before-divider">
        <div className="page-content max-w-6xl mx-auto">
          <h2 className="section-headline text-dark text-center mb-2">
            Evenemang
          </h2>
          <p className="text-text-body text-center mb-12">
            Upplev medeltiden med Riddarna af Bardhe
          </p>
          <div className="event-teaser-grid">
            {EVENT_TEASERS.map((e) => (
              <Link
                key={e.hash}
                to="/evenemang"
                hash={e.hash}
                className="event-teaser"
              >
                <span className="event-teaser-shield">
                  {e.image ? (
                    <img
                      alt={e.title}
                      src={e.image}
                      className={`event-teaser-photo ${e.imageClass ?? ""}`}
                      style={{ objectPosition: e.imagePosition }}
                    />
                  ) : (
                    <div className="event-teaser-photo" />
                  )}
                  {/* Three frame lines around the shield, like .photo-frame */}
                  {[1, 2, 3].map((n) => (
                    <svg
                      key={n}
                      className={`shield-line shield-line-${n}`}
                      viewBox="0 0 100 120"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                    >
                      <path d={SHIELD_PATH} />
                    </svg>
                  ))}
                </span>
                <h3 className="subsection-headline text-dark mt-5 mb-2">
                  {e.title}
                </h3>
                <p className="text-text-body text-sm leading-relaxed">
                  {e.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <img
        alt=""
        aria-hidden="true"
        className="section-divider paper"
        src="/torn-dividers/5-dark-top-light-bottom.png"
      />

      {/* Vill du rida? / Vill du titta? (DESIGN-IDEAS 5a) */}
      <div className="ride-watch paper">
        <div className="ride-watch-inner">
          <div className="ride-watch-col">
            <h2 className="section-headline text-dark mb-4">Vill du rida?</h2>
            <p className="text-text-body leading-relaxed mb-6">
              Du behöver ingen egen häst. Tack vare samarbetet med Apalle gårds
              ridskola kan du träna riddarridning hos oss – som page tar du
              första steget mot att bli riddare.
            </p>
            <Button
              to="/föreningen"
              hash="medlemskap"
              variant="cta"
              className="btn-equal"
            >
              Bli medlem
            </Button>
          </div>

          <img
            alt=""
            aria-hidden="true"
            src="/sketches/helmet-brown.png"
            className="ride-watch-sketch"
          />

          <div className="ride-watch-col">
            <h2 className="section-headline text-dark mb-4">Vill du titta?</h2>
            <p className="text-text-body leading-relaxed mb-6">
              Kom och se tornerspel på Apalle gård i Bålsta. I kalendern hittar
              du alla våra kommande evenemang.
            </p>
            <Button to="/kalender" variant="cta" className="btn-equal">
              Se kalendern
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
