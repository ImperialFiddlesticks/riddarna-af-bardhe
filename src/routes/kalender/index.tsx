import { createFileRoute } from "@tanstack/react-router";
import Calendar from "react-calendar";
import type { Value } from "react-calendar/dist/shared/types.js";
import "react-calendar/dist/Calendar.css";
import { useMemo, useState } from "react";
import { Swords } from "lucide-react";
import {
  Card,
  CardHeader,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { EVENTS, type ISODateString, type EventItem } from "@/data/events";
import { EventImage } from "@/components/EventImage";
import { PageHero } from "@/components/PageHero";

export const Route = createFileRoute("/kalender/")({
  component: RouteComponent,
});

function toISO(date: Date): ISODateString {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}` as ISODateString;
}
function parseISO(s: ISODateString): Date {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function RouteComponent() {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());

  const eventsByDay = useMemo(() => {
    const map = new Map<ISODateString, EventItem[]>();

    for (const e of EVENTS) {
      const start = parseISO(e.start);
      const end = parseISO(e.end ?? e.start);

      for (let dt = new Date(start); dt <= end; dt.setDate(dt.getDate() + 1)) {
        const key = toISO(dt);
        map.set(key, [...(map.get(key) ?? []), e]);
      }
    }
    return map;
  }, []);

  const selectedKey = toISO(selectedDate);
  const selectedEvents = eventsByDay.get(selectedKey) ?? [];

  return (
    <div className="main-container">
      <PageHero title="Kalender" />
      <div className="relative bg-parchment paper after-header z-0 flex flex-col items-center">
        <div className="px-10 py-10 w-full max-w-[500px] flex flex-col items-center text-dark text-center mb-14 mt-13">
          <h2 className="section-headline mb-2">Upplev Medeltiden med oss!</h2>
          <p className="leading-relaxed">
            Följ med oss in i medeltiden! Här hittar du alla kommande
            tornerspel, uppvisningar och föreningsaktiviteter – välj ett datum i
            kalendern för att se vad som är på gång.
          </p>
        </div>
        <div className="w-full flex flex-col lg:flex-row gap-8 items-center lg:items-start justify-center page-content pb-10">
          {/* Calendar column */}
          <div className="calendar calendar-theme w-full max-w-[420px]">
            <Calendar
              locale="sv-SE"
              value={selectedDate}
              onChange={(value: Value) => {
                if (value instanceof Date) setSelectedDate(value);
                else if (Array.isArray(value) && value[0] instanceof Date)
                  setSelectedDate(value[0]);
              }}
              tileClassName={({ date, view }) => {
                if (view !== "month") return null;
                return eventsByDay.has(toISO(date)) ? "has-event" : null;
              }}
              tileContent={({ date, view }) => {
                if (view !== "month") return null;
                return eventsByDay.has(toISO(date)) ? (
                  <Swords className="mx-auto size-4" aria-label="Evenemang" />
                ) : null;
              }}
            />
          </div>

          {/* Event info column */}
          <div className="w-full max-w-[420px]">
            <h2 className="mb-3 text-xl font-semibold font-['Cormorant_SC'] text-dark">
              Evenemang den{" "}
              {selectedDate.toLocaleDateString("sv-SE", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </h2>

            {selectedEvents.length === 0 ? (
              <Card className="bg-parchment-light text-dark shadow-lg border-2 border-navy/35">
                <CardHeader>
                  <h3 className="leading-none font-semibold text-lg font-['Cormorant_SC']">
                    Inga evenemang
                  </h3>
                  <CardDescription className="text-dark/80">
                    Det finns inga planerade evenemang för detta datum.
                  </CardDescription>
                </CardHeader>
              </Card>
            ) : (
              <Card className="bg-parchment-light text-dark shadow-lg border-2 border-navy/35">
                <div className="px-6">
                  <EventImage event={selectedEvents[0]} tone="light" />
                </div>
                <CardHeader>
                  <h3 className="leading-none font-semibold text-lg font-['Cormorant_SC']">
                    {selectedEvents[0].title}
                  </h3>
                  {selectedEvents[0].location && (
                    <CardDescription className="text-dark/80">
                      Plats: {selectedEvents[0].location}
                    </CardDescription>
                  )}
                </CardHeader>
                <CardContent className="leading-relaxed">
                  {selectedEvents[0].description && (
                    <p>{selectedEvents[0].description}</p>
                  )}
                  {selectedEvents[0].url && (
                    <a
                      href={selectedEvents[0].url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block mt-3 underline underline-offset-4"
                    >
                      Läs mer om evenemanget
                    </a>
                  )}
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
