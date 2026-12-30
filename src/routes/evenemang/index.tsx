import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/Button";
import { PageHero } from "@/components/PageHero";
import { usePageTitle } from "@/lib/usePageTitle";

export const Route = createFileRoute("/evenemang/")({
  component: RouteComponent,
});

function RouteComponent() {
  usePageTitle("Evenemang");
  return (
    <div className="main-container">
      <PageHero title="Evenemang" />

      {/* Intro */}
      <div className="relative bg-parchment paper after-header z-0 flex flex-col items-center">
        <div className="history-box history-box-tight before-divider">
          <div className="flex flex-col lg:flex-row items-stretch gap-6 w-full">
            <div className="history-text history-text-emblem text-center lg:text-left lg:flex-1">
              <h2 className="section-headline text-dark mb-4">
                Vad vi erbjuder
              </h2>
              <p className="text-text-body leading-relaxed">
                Genom samarbetet med Apalle gård kan Riddarna af Bardhe ge ditt
                evenemang ett medeltida inslag – oavsett om det är ett bröllop,
                en svensexa eller ett företagsevenemang. Vi erbjuder tornerspel
                med gycklare och fotsoldater, riddaruppvisningar och
                skräddarsydda arrangemang efter era önskemål. Vi kan komma till
                er, eller välkomna er till gården i Bålsta.
              </p>
              <span aria-hidden="true" className="history-emblem" />
            </div>
            <img
              alt="Riddare och fotfolk uppställda på tornerspelsbanan"
              src="/riddare2.jpg"
              className="w-full max-w-150 lg:flex-2 lg:self-start aspect-16/10 object-cover shadow-md photo-frame"
            />
          </div>
        </div>
      </div>

      <img
        alt=""
        aria-hidden="true"
        className="section-divider paper trim-top"
        src="/torn-dividers/1-light-top-blue-bottom.png"
      />

      {/* Tornerspel */}
      <div
        id="tornerspel"
        className="event-anchor paper velvet knight-container after-divider"
      >
        <div className="page-content pb-8">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:flex-1">
              <h2 className="section-headline text-text-muted mb-4">
                Tornerspel
              </h2>
              <p className="text-text-muted leading-relaxed mb-6">
                För en medeltida riddare var tornerspelen en av de viktigaste
                sysselsättningarna – en plats att visa upp styrka, tapperhet och
                ridderlig dygd. Till en början var de i princip militärövningar,
                där stora skaror riddare brakade ihop i våldsamma lagstrider, så
                kallade mêlée. Dödstalen var höga, och det finns bevarade
                berättelser om torneringar där så många som 80 riddare stupade.
              </p>
              <p className="text-text-muted leading-relaxed mb-6">
                Från 1400-talets början övergick torneringarna till mer ordnade
                spel med tydliga regler. Riddarna stred vanligen två och två med
                lans på den så kallade rännarbanan – i ett försök att stöta
                motståndaren ur sadeln – och fortsatte med svärd och sköld vid
                oavgjort. Kringresande riddare från hela Europa deltog för ära
                och förtjänst, och en seger kunde ge betydande summor i
                lösensummor från besegrade motståndares familjer.{" "}
              </p>
              <p className="text-text-muted leading-relaxed mb-6">
                Färger och heraldik spelade en central roll, och riddarna stred
                nästan alltid för en adelsdam ur åskådarskaran – vars tygstycke
                bars runt armen eller lansen som en hyllning till skönhet och
                dygd.
              </p>
              <p className="text-text-muted leading-relaxed mb-6">
                När medeltiden övergick till renässansen på 1500-talet hade
                tornerspelen slutgiltigt förlorat sin militära betydelse och
                blivit ren underhållning. Dagens tornerspel är ofta en mix av
                olika tidsepoker, med moment på rännarbanan – bland annat höga
                och låga ringar, quintan och dust – och det som kallas skill at
                arms, där riddaren prövas i vapenhantering med lans, spjut och
                svärd, ofta mot rörliga mål och hinder.
              </p>
              <Button to="/kalender" variant="cta-light">
                Se kommande datum
              </Button>
            </div>
            <div className="w-full min-w-0 lg:flex-1">
              <img
                alt="Riddare rider mot ringarna på rännarbanan"
                src="/web/Ringar-384x216-2-scaled.jpg"
                className="w-full aspect-16/10 object-cover shadow-md photo-frame"
              />
              <span aria-hidden="true" className="flourish-pair">
                <img alt="" src="/sketches/flourish-silver.png" />
                <img alt="" src="/sketches/flourish-silver.png" />
              </span>
            </div>
          </div>
        </div>
      </div>

      <img
        alt=""
        aria-hidden="true"
        className="section-divider paper"
        src="/torn-dividers/2-blue-top-light-bottom.png"
      />

      {/* Klubbmästerskap */}
      <div className="bg-parchment paper flex flex-col items-center pt-3 pb-3">
        <div className="page-content w-full">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <img
              src="/web/tavling.jpg"
              alt="Deltagare i klubbmästerskapet uppställda i Apalle gårds ridhus"
              className="w-full lg:flex-1 min-w-0 aspect-16/10 object-cover photo-frame"
              style={{ objectPosition: "center 72%" }}
            />
            <div className="lg:flex-1">
              <h2 className="section-headline text-dark mb-4">
                Klubbmästerskap
              </h2>
              <p className="text-text-body leading-relaxed mb-6">
                Varje år håller föreningen tillsammans med Apalle gård ett
                klubbmästerskap, öppet för alla ridande medlemmar – oavsett om
                du är page, väpnare eller riddare.
              </p>
              <p className="text-text-body leading-relaxed mb-6">
                Tävlingen består av två deltävlingar: den första på rännarbanan,
                den andra på en skill at arms-bana. Båda måste genomföras för
                att räknas som mästerskapets totalsegrare. Första deltävlingen
                hålls i samband med Apalles hästfest i juni, den andra på
                sensommaren i samband med föreningens sommarfest.
              </p>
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

      {/* Riddaruppvisningar */}
      <div
        id="riddaruppvisningar"
        className="event-anchor paper bg-parchment-mid pt-4 pb-8"
      >
        <div className="page-content">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:flex-1">
              <h2 className="section-headline text-dark mb-4">
                Riddaruppvisningar
              </h2>
              <p className="text-text-body leading-relaxed mb-6">
                Vill du ge ditt evenemang ett medeltida lyft? Genom samarbetet
                med Apalle gård erbjuder vi riddaruppvisningar med tornerspel,
                gycklare och fotsoldater – anpassat efter era önskemål och er
                publik. Vi kan komma till er, eller ta emot er på gården i
                Bålsta.
              </p>
              <Button to="/kontakt" variant="cta">
                Kontakta oss
              </Button>
              <img
                alt=""
                aria-hidden="true"
                src="/sketches/sword-brown.png"
                className="section-emblem emblem-sword"
              />
            </div>
            <img
              alt="Riddare till häst med fanor"
              src="/web/deonda.jpg"
              className="photo-contrast w-full min-w-0 lg:flex-1 aspect-16/10 object-cover shadow-md photo-frame"
            />
          </div>
        </div>
      </div>

      <img
        alt=""
        aria-hidden="true"
        className="section-divider paper"
        src="/torn-dividers/5-dark-top-light-bottom.png"
      />

      {/* Bröllop */}
      <div
        id="brollop"
        className="event-anchor paper bg-parchment flex flex-col items-center pt-3 pb-3"
      >
        <div className="page-content w-full">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <img
              alt="Riddare till häst i blått och gult"
              src="/web/degoda.jpg"
              className="photo-contrast w-full min-w-0 lg:flex-1 aspect-16/10 object-cover object-[center_25%] shadow-md photo-frame"
            />
            <div className="lg:flex-1">
              <div className="title-crest">
                <img
                  alt=""
                  aria-hidden="true"
                  src="/sketches/crown-brown.png"
                  className="emblem-crown"
                />
                <h2 className="section-headline text-dark mb-4">Bröllop</h2>
              </div>
              <p className="text-text-body leading-relaxed mb-6">
                Ge ert bröllop en riddarvärdig inramning. Vi skräddarsyr
                medeltida inslag för just er dag – från en romantisk hyllning i
                tornerspelets anda till en fullskalig uppvisning för alla
                gäster. Kontakta oss så pratar vi igenom vad som passar er.
              </p>
              <Button to="/kontakt" variant="cta">
                Kontakta oss
              </Button>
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

      {/* Svensexor & Möhippor */}
      <div
        id="svensexor-mohippor"
        className="event-anchor paper bg-parchment-mid pt-4 pb-24"
      >
        <div className="page-content">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:flex-1">
              <h2 className="section-headline text-dark mb-4">
                Svensexor & Möhippor
              </h2>
              <p className="text-text-body leading-relaxed mb-6">
                Gör svensexan eller möhippan lite mer episk. Vi erbjuder
                medeltida arrangemang med tornerspel och riddarutmaningar –
                perfekt för ett gäng som vill prova på något utöver det vanliga.
                Hör av er så skräddarsyr vi ett upplägg efter tillfället.
              </p>
              <Button to="/kontakt" variant="cta">
                Kontakta oss
              </Button>
            </div>
            <img
              alt="Riddare Ormvråk höjer en bägare inför publiken"
              src="/web/ormvråk-vin.jpg"
              className="w-full min-w-0 lg:flex-1 aspect-16/10 object-cover shadow-md photo-frame"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
