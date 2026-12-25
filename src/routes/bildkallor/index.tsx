import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";

export const Route = createFileRoute("/bildkallor/")({
  component: RouteComponent,
});

/** Credits required by the licences of images we didn't take ourselves. */
const CREDITS = [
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
] as const;

function RouteComponent() {
  return (
    <div className="main-container">
      <PageHero title="Bildkällor" />

      <div className="relative bg-parchment paper after-header z-0 flex flex-col items-center">
        <div className="page-content pt-24 pb-24 w-full max-w-3xl">
          <h2 className="section-headline text-dark mb-8">Bildkällor</h2>
          <ul className="flex flex-col gap-4">
            {CREDITS.map((c) => (
              <li key={c.href} className="text-text-body">
                <span className="font-semibold text-dark">{c.what}: </span>
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:text-dark"
                >
                  {c.text}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
