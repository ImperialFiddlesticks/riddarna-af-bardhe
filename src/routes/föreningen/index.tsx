import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/Button";
import { PageHero } from "@/components/PageHero";
import { PhotoGallery, type GalleryPhoto } from "@/components/PhotoGallery";
import { FaqList, type FaqItem } from "@/components/FaqList";
import { usePageTitle } from "@/lib/usePageTitle";

export const Route = createFileRoute("/föreningen/")({
  component: RouteComponent,
});

/** Photos in the Galleri section (files in public/) */
const GALLERY: GalleryPhoto[] = [
  {
    src: "/web/intåg.jpg",
    alt: "Riddarna tågar in genom grindarna",
    position: "center 85%",
  },
  { src: "/Riddarna-anlander.jpg", alt: "Riddare till häst anländer med fanor" },
  { src: "/web/106.jpg", alt: "Kamp till fots med svärd och sköld" },
  {
    src: "/web/286561599_1728684484149351_6601072357211731126_n.jpg",
    alt: "Riddare i blått till häst med lans",
  },
  {
    src: "/504756184_24320744864184483_4343216482407066983_n.jpg",
    alt: "Glad riddare till häst med svärd",
  },
  { src: "/web/Svard-384x216-2.jpg", alt: "Riddare i rött till häst på rännarbanan" },
  { src: "/web/wiks-slott.jpg", alt: "Föreningen samlad framför Wiks slott" },
  { src: "/web/knights-intag.jpg", alt: "Riddare rider in med fanor" },
  { src: "/web/riddarkamp1.jpg", alt: "Svärdskamp till fots, med fallna kämpar på marken" },
  { src: "/web/degoda.jpg", alt: "Riddare till häst i blått och gult under fanorna" },
  { src: "/web/knighthorse.jpg", alt: "Häst med medeltida huvudskydd i metall" },
  { src: "/web/uppstallning.jpg", alt: "Föreningens kämpar uppställda under träden" },
  { src: "/web/deonda.jpg", alt: "Riddare till häst under röda fanor" },
  { src: "/web/riddarkamp2.jpg", alt: "Två kämpar i närkamp med svärd framför tälten" },
  { src: "/web/manmotman.jpg", alt: "Två riddare rider mot varandra på rännarbanan" },
  { src: "/web/fanor.jpg", alt: "Lansar och fanor vid tornerspelsbanan" },
];

/** Vanliga frågor: answers taken from what the site already says */
const FAQ: FaqItem[] = [
  {
    question: "Behöver jag egen häst?",
    answer: (
      <p>
        Nej. Tack vare samarbetet med Apalle gårds ridskola kan du träna
        riddarridning hos oss utan att äga en egen häst – hästar, mark och
        kunskap delas mellan ridskolan och föreningen.
      </p>
    ),
  },
  {
    question: "Vad kostar medlemskap?",
    answer: (
      <p>
        Fullvärdigt medlemskap kostar 400 kr/år (familj 1000 kr/år) och
        stödmedlemskap 150 kr/år (familj 400 kr/år). Hur du betalar och anmäler
        dig står under <a href="#medlemskap">Medlemskap</a>.
      </p>
    ),
  },
  {
    question: "Vad behöver jag för utrustning?",
    answer: (
      <p>
        Ingen egen utrustning till att börja med. Som page tränar du
        riddarridning på Apalle ridskola och deltar inte i publika
        föreställningar, så inga krav ställs på utrustning. Den bygger du på
        efter hand, på vägen mot väpnare och riddare.
      </p>
    ),
  },
  {
    question: "Kan jag vara med utan att rida?",
    answer: (
      <p>
        Absolut. Här finns plats för alla, oavsett om du vill sitta i sadeln,
        stötta från sidan eller bara dela intresset för medeltiden. Det finns
        stödroller som banpage, hästskötare och ljudtekniker, och föreningen
        breddar sig mot medeltida hantverk, musik, matlagning och markstrid.
      </p>
    ),
  },
];

function RouteComponent() {
  usePageTitle("Föreningen");
  return (
    <div className="main-container">
      <PageHero title="Föreningen" />

      {/* Info */}
      <div className="relative bg-parchment paper after-header z-0 flex flex-col items-center">
        <div className="history-box about-section before-divider">
          <div className="flex flex-col lg:flex-row items-stretch gap-6 w-full">
            <div className="history-text history-text-emblem text-center lg:text-left lg:flex-1">
              <h2 className="section-headline text-dark mb-4">Om föreningen</h2>
              <p className="text-text-body leading-relaxed mb-4">
                Riddarna af Bardhe är en ideell förening under ständig
                utveckling. Vi bygger inte bara vidare på
                tornerspelsverksamheten tillsammans med Apalle gård, utan
                breddar successivt vad föreningen erbjuder – allt från medeltida
                hantverk och musik till markstrid och andra intresseområden inom
                levande historia.
              </p>
              <p className="text-text-body leading-relaxed mb-4">
                Som medlem är du med och formar den utvecklingen. Föreningen
                drivs av ideellt engagemang och styrs av en styrelse som väljs
                på årsmötet – mer om det längre ner på sidan, och om hur du blir
                medlem under Medlemskap.
              </p>
              <p className="text-text-body leading-relaxed">
                Och varifrån kommer namnet Bardhe? Det härstammar från Bålstas
                äldsta kända namnform, Bardestum (1316) – och kan spåras till
                ett fornsvenskt mansnamn eller ett ord för "kant" eller "rand".
                Bardhe = platsen vid kanten. En fin liten historisk krok att
                hänga föreningens namn på.
              </p>
            </div>
            <img
              alt="Man mot man"
              src="/web/manmotman.jpg"
              className="about-image lg:flex-2 lg:max-w-150 shadow-md photo-frame"
            />
          </div>
        </div>
      </div>

      <img
        alt=""
        aria-hidden="true"
        className="section-divider paper"
        src="/torn-dividers/1-light-top-blue-bottom.png"
      />

      {/* Medlemskap */}
      <div
        id="medlemskap"
        className="event-anchor paper velvet knight-container after-divider"
      >
        <div className="page-content pb-8">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <img
              alt="Fanor"
              src="/web/fanor.jpg"
              className="w-full max-w-100 lg:flex-1 aspect-3/4 object-cover shadow-md photo-frame"
            />
            <div className="lg:flex-1">
              <h2 className="section-headline text-text-muted mb-4">
                Medlemskap
              </h2>
              <p className="text-text-muted leading-relaxed mb-6">
                Vi är i färd med att bredda föreningens verksamhet till att inte
                enbart kretsa kring de delar som knyter an till hästarna, utan
                också fokusera på annat, som tillsammans med nuvarande
                verksamhet bättre kommer att knyta ihop vår medeltida säck… Vi
                välkomnar alla som har ett intresse för medeltiden i allmänhet
                och i synnerhet dig som kanske är speciellt intresserad av
                medeltida matlagning, musik, artisteri, markstrid m.m.
              </p>
              <p className="text-text-muted leading-relaxed mb-6">
                Tveka inte att kontakta oss i Riddarna af Bardhe. Då vi är en
                förening under uppbyggnad finns goda möjligheter att vara med
                och påverka inriktning och innehåll i verksamheten även för nya
                medlemmar.
              </p>
              <p className="text-text-muted leading-relaxed mb-2 font-semibold">
                Medlemskap finns i följande varianter:
              </p>
              <ul className="text-text-muted leading-relaxed mb-6 list-disc list-inside">
                <li>Fullvärdig medlem (med rösträtt på årsmöte): 400 kr/år</li>
                <li>
                  Fullvärdig medlem, familj (med rösträtt på årsmöte): 1000
                  kr/år
                </li>
                <li>Stödmedlem (ej rösträtt på årsmöte): 150 kr/år</li>
                <li>Stödmedlem, familj (ej rösträtt på årsmöte): 400 kr/år</li>
              </ul>
              <p className="text-text-muted leading-relaxed mb-6">
                Avgiften betalas till BG 184-0891. Maila namn, telefonnummer,
                mailadress och födelseår för samtliga som betalningen gäller
                till{" "}
                <a href="mailto:sanne.hatuna@hotmail.se" className="underline">
                  sanne.hatuna@hotmail.se
                </a>
                , så vi får ett bra medlemsregister.
              </p>
              <div className="flex justify-end">
                <Button href="mailto:" variant="cta-light">
                  Bli medlem
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <img
        alt=""
        aria-hidden="true"
        className="section-divider paper"
        src="/torn-dividers/4-blue-top-dark-bottom.png"
      />

      {/* Föreningens roller */}
      <div className="bg-parchment-mid paper flex flex-col items-center pb-8">
        <div className="page-content w-full sketch-bg sketch-breastplate">
          <h2 className="section-headline text-dark mb-4 text-center">
            Föreningens roller
          </h2>
          <p className="text-text-body leading-relaxed text-center max-w-2xl mx-auto mb-12">
            Föreningen består av medlemmar i en rad olika roller. Alla har en
            huvudsaklig roll – även om man förstås hjälper till där det behövs –
            så att både föreningen och medlemmen har tydliga förväntningar från
            start. Roller kan förstås utvecklas och ändras över tid.
          </p>
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h3 className="subsection-headline heading-rule text-dark mb-4">
                Roller i strid och uppvisning
              </h3>
              <ul className="flex flex-col gap-4">
                <li>
                  <span className="font-semibold text-dark">Page</span>
                  <p className="text-text-body leading-relaxed">
                    Första steget för nybörjare. Du tränar riddarridning på
                    Apalle ridskola och deltar inte i publika föreställningar,
                    så inga krav ställs på egen utrustning. Föreningens
                    tävlingar är öppna för pager.
                  </p>
                </li>
                <li>
                  <span className="font-semibold text-dark">Väpnare</span>
                  <p className="text-text-body leading-relaxed">
                    Du har kommit en bit på väg med utrustning och
                    riderfarenhet, och rider bland annat på Apalle gårds julshow
                    för att samla erfarenhet av att rida inför publik.
                  </p>
                </li>
                <li>
                  <span className="font-semibold text-dark">Riddare</span>
                  <p className="text-text-body leading-relaxed">
                    Föreningens mest erfarna utövare, som uppträder för
                    betalande publik i tornerspel och uppvisningar – antingen
                    till häst eller som riddare till fots med fokus på
                    markstrid.
                  </p>
                </li>
                <li>
                  <span className="font-semibold text-dark">Härold</span>
                  <p className="text-text-body leading-relaxed">
                    Presenterar de stridande för publiken, ett yrke som kan
                    spåras till 1100-talets slut, då häroldernas roll växte från
                    underhållare till heraldiker, budbärare och så småningom
                    diplomater.
                  </p>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="subsection-headline heading-rule text-dark mb-4">Stödroller</h3>
              <ul className="flex flex-col gap-4">
                <li>
                  <span className="font-semibold text-dark">
                    Ceremonimästare
                  </span>
                  <p className="text-text-body leading-relaxed">
                    Ansvarar för att föreningens olika roller högtidlighålls med
                    en liten ceremoni.
                  </p>
                </li>
                <li>
                  <span className="font-semibold text-dark">Banmästare</span>
                  <p className="text-text-body leading-relaxed">
                    Leder banpagerna på rännarbanan och skill at arms-banan, och
                    ser till att allt banmateriel finns på rätt plats.
                  </p>
                </li>
                <li>
                  <span className="font-semibold text-dark">Banpage</span>
                  <p className="text-text-body leading-relaxed">
                    Arbetar på banorna i samband med tornerspel.
                  </p>
                </li>
                <li>
                  <span className="font-semibold text-dark">Hästskötare</span>
                  <p className="text-text-body leading-relaxed">
                    Hjälper riddarna med deras hästar i samband med tornerspel.
                  </p>
                </li>
                <li>
                  <span className="font-semibold text-dark">Ljudtekniker</span>
                  <p className="text-text-body leading-relaxed">
                    Ansvarar för ljudanläggningen i samband med tornerspel.
                  </p>
                </li>
                <li>
                  <span className="font-semibold text-dark">
                    Allmän hjälpreda
                  </span>
                  <p className="text-text-body leading-relaxed">
                    Bidrar där det behövs, utan krav på en specifik roll.
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <img
        alt=""
        aria-hidden="true"
        className="section-divider paper"
        src="/torn-dividers/5-dark-top-light-bottom.png"
      />

      {/* Vanliga frågor */}
      <div className="bg-parchment paper flex flex-col items-center">
        <div className="page-content w-full faq-sketch">
          <h2 className="section-headline text-dark mb-8 text-center">
            Vanliga frågor
          </h2>
          <FaqList items={FAQ} />
        </div>
      </div>

      <img
        alt=""
        aria-hidden="true"
        className="section-divider paper"
        src="/torn-dividers/6-light-top-dark-bottom.png"
      />

      {/* Styrelsen */}
      <div className="bg-parchment-mid paper flex flex-col items-center pt-4 pb-8">
        <div className="page-content w-full">
          <h2 className="section-headline text-dark mb-8 text-center">
            Styrelsen
          </h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { role: "Ordförande", name: "Peter Ekendahl" },
              { role: "Sekreterare", name: "Liselotte Neumann" },
              { role: "Kassör", name: "Sanne Henriksson" },
              { role: "Ledamot", name: "Sandra Åhl" },
              { role: "Suppleant", name: "Kristoffer Carlsson" },
            ].map((member) => (
              <div key={member.role} className="flex flex-col gap-1">
                <span className="subsection-headline text-dark">
                  {member.role}
                </span>
                <span className="text-text-body">{member.name}</span>
              </div>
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

      {/* Galleri */}
      <div className="bg-parchment paper pb-24">
        <div className="page-content">
          <h2 className="section-headline text-dark mb-8 text-center">
            Galleri
          </h2>
          <PhotoGallery
            photos={GALLERY}
            maxRows={3}
            gridClassName="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
            thumbClassName="w-full aspect-video object-cover shadow-md photo-frame"
          />
        </div>
      </div>
    </div>
  );
}
