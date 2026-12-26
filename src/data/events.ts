export type ISODateString = `${number}-${number}-${number}`;

export type EventItem = {
  id: string;
  title: string;
  start: ISODateString;
  end?: ISODateString;
  location?: string;
  description?: string;
  /** Link to the event organiser's page */
  url?: string;
  /** Picture for the event, e.g. "/web/my-photo.jpg". Without one, a
   *  placeholder frame with a sketch is shown. */
  image?: string;
  /** Description of the picture for screen readers (defaults to the title) */
  imageAlt?: string;
};

export const EVENTS: readonly EventItem[] = [
  {
    id: "3",
    title: "Tornerspel på Ängsö Medeltidsdagar",
    start: "2026-05-29",
    end: "2026-05-31",
    location: "Ängsö Slott",
    description: "Intern turnering med publik. Rustning krävs.",
  },
  {
    id: "4",
    title: "Tornerspel på Salsta Slott",
    start: "2026-06-26",
    end: "2026-06-28",
    location: "Salsta Slott",
    description: "Intern turnering med publik. Rustning krävs.",
  },
  {
    id: "5",
    title: "Årsmöte",
    start: "2026-02-28",
    location: "Apalle Gård",
    description: "Intern turnering med publik. Rustning krävs.",
  },
  {
    id: "6",
    title: "Riddarkamp på Masarna Pair Cup",
    start: "2027-01-15",
    location: "Avesta",
    description:
      "Riddare till fots strider med svärd och eld under isracing i speedway.",
    url: "https://masarnapaircup.se/",
  },
];

/** Today's date in local time, as YYYY-MM-DD */
function todayISO(): ISODateString {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}` as ISODateString;
}

/**
 * The next event that hasn't ended yet (an event running today counts),
 * or undefined if there is none.
 */
export function getNextEvent(
  today: ISODateString = todayISO(),
): EventItem | undefined {
  return [...EVENTS]
    .filter((e) => (e.end ?? e.start) >= today)
    .sort((a, b) => a.start.localeCompare(b.start))[0];
}

const MONTHS = [
  "januari", "februari", "mars", "april", "maj", "juni",
  "juli", "augusti", "september", "oktober", "november", "december",
];

/** "28 februari 2026", "29–31 maj 2026", "30 maj – 2 juni 2026" */
export function formatEventDate(event: EventItem): string {
  const [sy, sm, sd] = event.start.split("-").map(Number);
  if (!event.end || event.end === event.start) {
    return `${sd} ${MONTHS[sm - 1]} ${sy}`;
  }
  const [ey, em, ed] = event.end.split("-").map(Number);
  if (sy === ey && sm === em) return `${sd}–${ed} ${MONTHS[sm - 1]} ${sy}`;
  if (sy === ey) {
    return `${sd} ${MONTHS[sm - 1]} – ${ed} ${MONTHS[em - 1]} ${sy}`;
  }
  return `${sd} ${MONTHS[sm - 1]} ${sy} – ${ed} ${MONTHS[em - 1]} ${ey}`;
}
