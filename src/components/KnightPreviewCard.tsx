import { Card, CardContent, CardHeader } from "./ui/card";
import type { Knight } from "@/data/knights";
import { Link } from "@tanstack/react-router";

export function KnightPreviewCard({ knight }: { readonly knight: Knight }) {
  return (
    <Link
      to="/riddare/$knightId"
      params={{ knightId: knight.id }}
      className="block"
    >
      <Card className="bg-transparent border-0 shadow-none hover:scale-[1.02] transition pb-0">
        <CardContent className="p-0">
          <img
            src={knight.imageSrc}
            // The name below already labels the link; an alt with the
            // same name would be read twice
            alt=""
            style={{ objectPosition: knight.imagePosition }}
            className="knight-arch-frame w-full rounded-t-full max-w-50 sm:max-w-60 lg:max-w-none aspect-4/5 mx-auto object-cover"
          />
          <CardHeader className="px-0">
            <h3 className="leading-none font-semibold text-xl leading-tight font-['Cormorant_SC'] text-text-muted text-center mt-6">
              {knight.title}
            </h3>
          </CardHeader>
        </CardContent>
      </Card>
    </Link>
  );
}
