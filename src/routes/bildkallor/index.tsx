import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { usePageTitle } from "@/lib/usePageTitle";

export const Route = createFileRoute("/bildkallor/")({
  component: RouteComponent,
});

/** Credits for images we didn't take ourselves: licence credits and
 *  photographers. `href` is optional; without it the credit shows as text. */
const CREDITS: { what: string; text: string; href?: string }[] = [
  {
    what: "Pappersstruktur i bakgrunden",
    text: "Image by rawpixel.com on Magnific",
    href: "https://www.magnific.com/free-photo/pastel-yellow-vignette-concrete-textured-background_17118471.htm",
  },
  {
    what: "Sammetsstruktur i de blå sektionerna",
    text: "Image by rawpixel.com on Magnific",
    href: "https://www.magnific.com/free-photo/bronze-pattern-background_3686916.htm",
  },
  {
    what: "Skisserna av hjälm, sköld, dolk, handske och harnesk",
    text: "Image by freepik on Magnific",
    href: "https://www.magnific.com/free-vector/sketchy-pack-medieval-elements_1357566.htm",
  },
  {
    what: "Heraldiska skisser",
    text: "Image by macrovector on Magnific",
    href: "https://www.magnific.com/free-vector/heraldic-symbols-set-black-doodle-sketch_3888772.htm",
  },
  {
    what: "Foton av Riddaren af Apalle och Riddare Korp Enöga i galleriet",
    text: "Foto: Cattis Öhman",
  },
  {
    what: "Porträttet av Järn Ladyn",
    text: "Foto: Jenny Modée",
  },
  {
    what: "Foto av Storman Åhl i galleriet",
    text: "Foto: Agnes Hjelm",
  },
  {
    what: "Porträttet av Lejonet från Norden, foto av Riddare Stormgrip i galleriet och två foton i Föreningens galleri",
    text: "Foto: Raimo Nurmi",
  },
];

function RouteComponent() {
  usePageTitle("Bildkällor");
  return (
    <div className="main-container">
      <PageHero title="Bildkällor" />

      <div className="relative bg-parchment paper after-header z-0 flex flex-col items-center">
        <div className="page-content pt-24 pb-24 w-full max-w-3xl">
          <h2 className="section-headline text-dark mb-8">Bildkällor</h2>
          <ul className="flex flex-col gap-4">
            {CREDITS.map((c) => (
              <li key={c.what} className="text-text-body">
                <span className="font-semibold text-dark">{c.what}: </span>
                {c.href ? (
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:text-dark"
                >
                  {c.text}
                </a>
                ) : (
                  c.text
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
