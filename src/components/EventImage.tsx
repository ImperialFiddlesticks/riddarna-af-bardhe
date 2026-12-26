import type { EventItem } from "@/data/events";

type EventImageProps = {
  event: EventItem;
  /** "dark" on navy (silver sketch placeholder), "light" on parchment (brown) */
  tone: "dark" | "light";
  className?: string;
};

/**
 * The event's picture, or a placeholder frame with a faint sketch when the
 * event has no `image` yet.
 */
export function EventImage({ event, tone, className = "" }: EventImageProps) {
  if (event.image) {
    return (
      <img
        src={event.image}
        alt={event.imageAlt ?? event.title}
        loading="lazy"
        className={`event-image ${className}`}
      />
    );
  }
  return (
    <div
      aria-hidden="true"
      className={`event-image event-image-placeholder event-image-placeholder-${tone} ${className}`}
    />
  );
}
