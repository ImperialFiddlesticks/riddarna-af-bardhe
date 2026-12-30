import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { createFileRoute, Link } from "@tanstack/react-router";
import { KNIGHTS } from "@/data/knights";
import { HORSES } from "@/data/horses";
import { INSTRUCTORS } from "@/data/instructors";
import { HorsePreviewCard } from "@/components/HorsePreviewCard";
import { KnightPreviewCard } from "@/components/KnightPreviewCard";
import { Button } from "@/components/Button";
import { PageHero } from "@/components/PageHero";
import { usePageTitle } from "@/lib/usePageTitle";

// Set to true to show the Hästar section (and its star divider) again.
const SHOW_HORSES = false;

const MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=Apalle+Gårdsväg+1,+746+93+Bålsta";

export const Route = createFileRoute("/om-oss/")({
  component: RouteComponent,
});

function RouteComponent() {
  usePageTitle("Om oss");
  return (
    <div className="main-container">
      <PageHero title="Om oss" />
      <div className="relative bg-parchment paper after-header z-0 flex flex-col items-center">
        <div className="history-box history-box-tight before-divider">
          <div className="flex flex-col items-center ">
            <Card className="bg-transparent border-0 shadow-none flex flex-col">
              <CardContent className="p-0 flex flex-col lg:flex-row items-stretch gap-6">
                <div className="history-text history-text-emblem text-center lg:text-left lg:flex-[1]">
                  <CardHeader className="p-0">
                    <h2 className="leading-none font-semibold section-headline mb-2 text-dark">
                      Vår Historia
                    </h2>
                  </CardHeader>
                  <p className="text-text-body leading-relaxed mb-4">
                    Riddarna af Bardhe är en ideell förening med en ovanlig
                    möjlighet i sitt hjärta: att som riddare träna och tävla i
                    tornerspel – utan att äga en egen häst. Det är troligtvis
                    unikt i Sverige. Det möjliggörs av ett nära samarbete mellan
                    Apalle gårds ridskola och föreningen, där hästar, mark och
                    kunskap delas för ett gemensamt syfte. Föreningen grundades
                    2012 av Rickard Åhl. Efter många år av tornerspelsridande
                    inom Celeres Nordica ville han skapa något eget – med en
                    starkare förankring till familjens gård och ridskola i
                    Bålsta. Sedan dess har konceptet växt och förfinats till vad
                    det är idag.
                  </p>
                  <p className="text-text-body leading-relaxed mb-4">
                    Inte alla vill – eller kan – rida som riddare, och det är
                    helt okej.
                  </p>
                  <p className="text-text-body leading-relaxed mb-4">
                    I Riddarna af Bardhe finns det plats för alla, oavsett om
                    du vill sitta i sadeln, stötta från sidan eller bara dela
                    intresset för medeltiden. Det som förenar oss är kärleken
                    till levande historia och tornerspel.
                  </p>
                  <p className="text-text-body leading-relaxed">
                    Föreningens mål är att tillsammans med Apalle gård
                    arrangera och delta i olika former av tornerspel,
                    inklusive riksmästerskapet, att erbjuda träning och
                    aktiviteter för både ridande och icke-ridande medlemmar och
                    att sprida kunskap om nordeuropeisk medeltid under perioden
                    1000–1500 e.Kr. Vi vill också vara en naturlig
                    samlingsplats för alla med intresse för levande historia.
                  </p>
                </div>
                <img
                  alt="Riddare på hästar"
                  src="/föreningen.jpg"
                  className="history-image shadow-md photo-frame"
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      <img
        alt=""
        aria-hidden="true"
        className="section-divider paper"
        src="/torn-dividers/1-light-top-blue-bottom.png"
      />

      <div
        id="riddare"
        className="event-anchor paper velvet knight-container after-divider"
      >
        {/* <img
          alt="torn paper edge"
          className="torn-edge-dark"
          src="/torn-edge-dark.png"
        /> */}
        {/* <img
          alt="torn paper edge"
          className="torn-edge-dark"
          src="/arc-divider.svg"
        /> */}
        {/* <img
          alt="decoration"
          className="decorative-border"
          src="/decorative-divider.svg"
        /> */}

        <div className="max-w-5xl mx-auto page-content pb-8 z-20">
          <h2 className="section-headline text-text-muted text-center mb-4">
            Riddare
          </h2>
          <p className="text-text-muted text-center max-w-2xl mx-auto mb-12">
            De rider för ära, för publiken och för varandra. Här är huset
            Bardhes riddare.
          </p>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {KNIGHTS.map((k) => (
              <KnightPreviewCard key={k.id} knight={k} />
            ))}
          </div>
        </div>
      </div>

      <img
        alt=""
        aria-hidden="true"
        className="section-divider paper"
        src="/torn-dividers/2-blue-top-light-bottom.png"
      />

      <div className="horse-container paper">
        {/* <img
          alt="decoration"
          className="decorative-border"
          src="/decorative-divider.svg"
        /> */}
        {SHOW_HORSES && (
          <>
            <div className="horse-box">
              <div className="max-w-5xl mx-auto page-content py-17 z-20 flex flex-col items-center">
                <h2 className="section-headline text-dark text-center mb-2">
                  Hästar
                </h2>
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                  {HORSES.map((h) => (
                    <HorsePreviewCard key={h.id} horse={h} />
                  ))}
                </div>
              </div>
            </div>
            <img
              alt="Star-shaped divider"
              className="star-divider"
              src="/star-divider-grey.png"
            />
          </>
        )}
        <div className="instructor-box before-divider w-full">
          <div className="max-w-5xl mx-auto page-content">
            <h2 className="section-headline text-dark mb-4 text-center">
              Instruktörer
            </h2>
            <p className="text-text-body text-center max-w-2xl mx-auto mb-12">
              Bakom varje riddare och häst står de som lär ut konsten av sadel
              och svärd. Här är de som håller traditionen vid liv.
            </p>
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {INSTRUCTORS.map((i) => (
                <div
                  key={i.id}
                  className="flex flex-col items-center text-center"
                >
                  {i.image ? (
                    <img
                      alt={i.name}
                      src={i.image}
                      className="instructor-photo instructor-arch-frame"
                    />
                  ) : (
                    <div className="instructor-photo instructor-photo-placeholder instructor-arch-frame">
                      {i.name
                        .split(" ")
                        .map((part) => part[0])
                        .join("")}
                    </div>
                  )}
                  <h3 className="subsection-headline text-dark mt-5">
                    {i.name}
                  </h3>
                  <p className="text-text-body italic">{i.role}</p>
                  {i.specialty && (
                    <p className="text-text-body text-sm mt-1">
                      {i.specialty}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <img
        alt=""
        aria-hidden="true"
        className="section-divider paper"
        src="/torn-dividers/6-light-top-dark-bottom.png"
      />
      <div className="info-section paper">
        {/* <img alt="divider" className="torn-edge-dark" src="/arc-divider.svg" /> */}
        <div className="visit page-content sketch-bg sketch-lion">
          <div className="visit-text">
            <div>
              <h2 className="subsection-headline heading-rule text-dark mb-4">
                Hitta hit
              </h2>
              <p className="text-text-body leading-relaxed">
                Apalle Gårdsväg 1
                <br />
                746 93 Bålsta
              </p>
            </div>
            <Button
              to="/föreningen"
              variant="cta"
              className="self-start btn-equal"
            >
              Föreningen
            </Button>
          </div>

          {/* Static map (OpenStreetMap, tinted to the parchment); opens
              Google Maps. The pin marks the farm, at the image centre. */}
          <figure className="visit-map">
            <a
              href={MAP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="visit-map-link photo-frame"
              aria-label="Visa Apalle gård på Google Maps"
            >
              <img
                src="/web/karta-apalle.jpg"
                alt="Karta över området kring Apalle gård, mellan Kråggavägen och E18 nordväst om Bålsta"
                width={1120}
                height={380}
              />
              <span className="visit-map-marker" aria-hidden="true">
                <svg className="visit-map-pin" viewBox="0 0 32 44">
                  <path d="M16 1.5C8 1.5 1.5 7.8 1.5 15.6 1.5 26.5 16 42.5 16 42.5S30.5 26.5 30.5 15.6C30.5 7.8 24 1.5 16 1.5Z" />
                  <circle cx="16" cy="15.5" r="5" />
                </svg>
                <span className="visit-map-label">Apalle gård</span>
              </span>
            </a>
            <figcaption className="visit-map-credit">
              Karta: ©{" "}
              <a
                href="https://www.openstreetmap.org/copyright"
                target="_blank"
                rel="noopener noreferrer"
              >
                OpenStreetMap
              </a>
              -bidragsgivare
            </figcaption>
          </figure>
          <div className="visit-partners">
            <h2 className="subsection-headline heading-rule text-dark mb-4">
              Samarbetspartners
            </h2>
            <ul>
              <li className="text-text-body leading-relaxed">
                <Link
                  to="https://www.apallegard.se/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Apalle Gård
                </Link>
              </li>
              <li className="text-text-body leading-relaxed">
                <Link
                  to="https://www.salasilvergruva.se/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Sala Silvergruva
                </Link>
              </li>
              <li className="text-text-body leading-relaxed">
                <Link
                  to="https://eldcirkus.se/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Cirkus Ignis
                </Link>
              </li>
              <li className="text-text-body leading-relaxed">
                <Link
                  to="https://www.engso-events.com/upplevelsehelg"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Engsö Upplevelsehelg
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
