import { createFileRoute, Link } from "@tanstack/react-router";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHero } from "@/components/PageHero";
import { Button } from "@/components/Button";

// Teasers for the Evenemang page. `hash` must match an id on that page.
// Add `image: "/some-photo.jpg"` to show a photo instead of the placeholder.
const EVENT_TEASERS: {
  title: string;
  description: string;
  hash: string;
  image?: string;
  /** Extra classes for the photo, e.g. "photo-contrast" */
  imageClass?: string;
}[] = [
  {
    title: "Tornerspel",
    description: "Lans, svärd och rännarbana – se riddarna tävla.",
    hash: "tornerspel",
    image: "/Ringar-384x216-2-scaled.jpg",
  },
  {
    title: "Riddaruppvisningar",
    description: "Tornerspel, gycklare och fotsoldater till ditt evenemang.",
    hash: "riddaruppvisningar",
    image: "/deonda.jpg",
    imageClass: "photo-contrast",
  },
  {
    title: "Bröllop",
    description: "En riddarvärdig inramning för er stora dag.",
    hash: "brollop",
    image: "/degoda.jpg",
    imageClass: "photo-contrast",
  },
  {
    title: "Svensexor & Möhippor",
    description: "Tornerspel och riddarutmaningar för hela gänget.",
    hash: "svensexor-mohippor",
    image: "/Riddarkamp1.jpg",
  },
];

export const Route = createFileRoute("/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="main-container">
      <PageHero title="Riddarna af Bardhe" home>
        <Button to="/föreningen" hash="medlemskap" variant="cta-light">
          Bli medlem
        </Button>
        <Button to="/kalender" variant="outline-light">
          Se kalendern
        </Button>
      </PageHero>
      <div className="info-container paper after-header before-divider">
        <div className="info-box">
          <Card className="bg-transparent border-0 shadow-none">
            <CardContent className="p-0 flex flex-col lg:flex-row items-center gap-6">
              <img
                alt="riddare"
                src="/riddare.jpg"
                className="w-full lg:w-[420px] h-[240px] lg:h-[260px] object-cover shadow-md"
              />
              <div className="text-center lg:text-left">
                <CardHeader className="p-0">
                  <CardTitle className="section-headline mb-2 text-dark">
                    Föreningen
                  </CardTitle>
                </CardHeader>
                <p className="text-text-body">
                  Riddarna af Bardhe är en ideell förening i Bålsta som håller
                  på med tornerspel – med en hyfsat unik twist. Hos oss kan du
                  träna för och delta i tornerspel som riddare utan att äga din
                  egen häst, tack vare ett nära samarbete med Apalle gårds
                  ridskola. Här finns plats för alla, oavsett om du vill rida
                  eller inte.
                </p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-transparent border-0 shadow-none">
            <CardContent className="p-0 flex flex-col lg:flex-row items-center gap-6">
              <div className="text-center lg:text-left">
                <CardHeader className="p-0">
                  <CardTitle className="section-headline mb-2 text-dark">
                    Tornerspel
                  </CardTitle>
                </CardHeader>
                <p className="text-text-body">
                  För en medeltida riddare var tornerspelen en av de viktigaste
                  sysselsättningarna – en arena för att visa styrka, tapperhet
                  och ridderlig dygd. Det som en gång var blodiga krigsövningar
                  utvecklades genom seklerna till ordnade tävlingar med tydliga
                  regler. Idag lever den traditionen vidare, med moment på
                  rännarbanan och det som kallas skill at arms.
                </p>
              </div>
              <img
                alt="riddare"
                src="/riddare2.jpg"
                className="w-full lg:w-[420px] h-[240px] lg:h-[260px] object-cover shadow-md"
              />
            </CardContent>
          </Card>
        </div>
      </div>
      <img
        alt=""
        aria-hidden="true"
        className="section-divider paper"
        src="/torn-dividers/6-light-top-dark-bottom.png"
      />

      {/* Evenemang teasers */}
      <div className="event-teasers paper">
        <div className="page-content max-w-5xl mx-auto">
          <h2 className="section-headline text-dark text-center mb-2">
            Evenemang
          </h2>
          <p className="text-text-body text-center mb-12">
            Upplev medeltiden med Riddarna af Bardhe
          </p>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {EVENT_TEASERS.map((e) => (
              <Link
                key={e.hash}
                to="/evenemang"
                hash={e.hash}
                className="event-teaser"
              >
                {e.image ? (
                  <img
                    alt={e.title}
                    src={e.image}
                    className={`event-teaser-photo ${e.imageClass ?? ""}`}
                  />
                ) : (
                  <div className="event-teaser-photo" />
                )}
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
    </div>
  );
}
