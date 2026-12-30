import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { usePageTitle } from "@/lib/usePageTitle";

export const Route = createFileRoute("/kontakt/")({
  component: RouteComponent,
});

const CONTACTS = [
  {
    name: "Sandra Åhl",
    role: "Kontaktperson",
    email: "ahl_sandra@hotmail.com",
    phone: "073-503 73 17",
  },
  {
    name: "Peter Ekendahl",
    role: "Ordförande",
    email: "peter_ekendahl@hotmail.com",
    phone: "070-836 42 39",
  },
  {
    name: "Susanne Henriksson",
    role: "Kassör",
    email: "Sanne.hatuna@hotmail.se",
    phone: "070-674 30 12",
  },
] as const;

function RouteComponent() {
  usePageTitle("Kontakt");
  return (
    <div className="main-container">
      <PageHero title="Kontakt" />

      <div className="relative bg-parchment paper after-header z-0 flex flex-col items-center">
        <div className="page-content pt-24 pb-17 w-full sketch-bg sketch-gauntlet">
          <h2 className="section-headline text-dark mb-8 text-center">
            Kontaktpersoner
          </h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {CONTACTS.map((c) => (
              <div key={c.email} className="flex flex-col gap-1">
                <span className="subsection-headline text-dark">{c.name}</span>
                <span className="text-text-body">{c.role}</span>
                <a
                  href={`mailto:${c.email}`}
                  className="text-text-body hover:text-gold transition-colors"
                >
                  {c.email}
                </a>
                <a
                  href={`tel:${c.phone.replace(/\s|-/g, "")}`}
                  className="text-text-body hover:text-gold transition-colors"
                >
                  {c.phone}
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
