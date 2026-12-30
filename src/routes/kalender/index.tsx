import { createFileRoute } from "@tanstack/react-router";
import Calendar from "react-calendar";
import type { Value } from "react-calendar/dist/shared/types.js";
import "react-calendar/dist/Calendar.css";
import { useMemo, useState } from "react";
import { Swords } from "lucide-react";
import {
  EVENTS,
  formatEventDate,
  getNextEvent,
  type ISODateString,
  type EventItem,
} from "@/data/events";
import { EventImage } from "@/components/EventImage";
import { PageHero } from "@/components/PageHero";
import { FletchedArrow } from "@/components/icons/FletchedArrow";
import { usePageTitle } from "@/lib/usePageTitle";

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
  usePageTitle("Kalender");
  // Open on the next upcoming event, so the page doesn't start on an empty
  // day; today if nothing is planned
  const [selectedDate, setSelectedDate] = useState<Date>(() => {
    const next = getNextEvent();
    return next ? parseISO(next.start) : new Date();
  });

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
  const event = selectedEvents[0];

  // Header row of the event card, like the calendar's month row
  const dateHeading = (
    <h2 className="calendar-details-date">
      {selectedDate.toLocaleDateString("sv-SE", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      })}
    </h2>
  );

  return (
    <div className="main-container">
      <PageHero title="Kalender" />
      <div className="relative bg-parchment paper after-header z-0 flex flex-col items-center">
        <div className="calendar-intro">
          <h2 className="section-headline">Upplev Medeltiden med oss!</h2>
          <p>
            Följ med oss in i medeltiden! Här hittar du alla kommande
            tornerspel, uppvisningar och föreningsaktiviteter – välj ett datum i
            kalendern för att se vad som är på gång.
          </p>
        </div>
        <div className="calendar-layout page-content">
          {/* Calendar column */}
          <div className="calendar-theme">
            <Calendar
              locale="sv-SE"
              value={selectedDate}
              prev2Label={null}
              next2Label={null}
              prevLabel={
                <FletchedArrow
                  className="calendar-arrow calendar-arrow-back"
                  size={26}
                />
              }
              nextLabel={<FletchedArrow className="calendar-arrow" size={26} />}
              prevAriaLabel="Föregående månad"
              nextAriaLabel="Nästa månad"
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
                  <Swords className="calendar-event-mark" aria-label="Evenemang" />
                ) : null;
              }}
            />
          </div>

          {/* Event info column */}
          {/* aria-live: screen readers read out the new event when a day is picked */}
          <div className="calendar-details" aria-live="polite">
            {event ? (
              <article className="calendar-event">
                {dateHeading}
                <EventImage event={event} tone="light" />
                <h3 className="calendar-event-title">{event.title}</h3>
                <p className="calendar-event-when">
                  {formatEventDate(event)}
                  {event.location && <> · {event.location}</>}
                </p>
                {event.description && (
                  <p className="calendar-event-text">{event.description}</p>
                )}
                {event.url && (
                  <a
                    href={event.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="calendar-event-link"
                  >
                    Läs mer om evenemanget
                    <FletchedArrow className="calendar-arrow" size={26} />
                  </a>
                )}
              </article>
            ) : (
              <div className="calendar-event calendar-event-empty">
                {dateHeading}
                <div
                  className="event-image event-image-placeholder event-image-placeholder-light"
                  aria-hidden="true"
                />
                <h3 className="calendar-event-title">Inga evenemang</h3>
                <p className="calendar-event-text">
                  Det finns inga planerade evenemang den här dagen. Dagar med
                  evenemang är markerade med svärd i kalendern.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
