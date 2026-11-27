const TZ = "Europe/London";

export function formatEventDate(startsAt: string, endsAt: string | null) {
  const start = new Date(startsAt);
  const date = new Intl.DateTimeFormat("en-GB", {
    weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: TZ,
  }).format(start);
  const time = (d: Date) =>
    new Intl.DateTimeFormat("en-GB", { hour: "numeric", minute: "2-digit", timeZone: TZ }).format(d);

  if (!endsAt) return { date, time: time(start) };

  const end = new Date(endsAt);
  const sameDay =
    new Intl.DateTimeFormat("en-GB", { dateStyle: "short", timeZone: TZ }).format(start) ===
    new Intl.DateTimeFormat("en-GB", { dateStyle: "short", timeZone: TZ }).format(end);
  if (sameDay) return { date, time: `${time(start)} – ${time(end)}` };

  const endDate = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", timeZone: TZ }).format(end);
  return { date, time: `${time(start)} until ${endDate}, ${time(end)}` };
}

export function dateBadge(startsAt: string) {
  const d = new Date(startsAt);
  return {
    day: new Intl.DateTimeFormat("en-GB", { day: "numeric", timeZone: TZ }).format(d),
    month: new Intl.DateTimeFormat("en-GB", { month: "short", timeZone: TZ }).format(d),
  };
}

/** Splits plain text into paragraphs on blank lines (no HTML is ever rendered). */
export function paragraphs(text: string) {
  return text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}

// ---------------------------------------------------------------------------
// Admin date inputs: <input type="datetime-local"> values are UK wall-clock time
// ("YYYY-MM-DDTHH:mm"). These convert to/from UTC regardless of where the
// server runs, handling GMT/BST correctly.
// ---------------------------------------------------------------------------
function londonParts(ms: number) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: TZ, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit",
  }).formatToParts(new Date(ms));
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  return { y: get("year"), mo: get("month"), d: get("day"), h: get("hour"), mi: get("minute") };
}

function londonOffsetMs(utcMs: number) {
  const p = londonParts(utcMs);
  return Date.UTC(p.y, p.mo - 1, p.d, p.h, p.mi) - Math.floor(utcMs / 60000) * 60000;
}

export function londonLocalToIso(local: string): string | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/.exec(local.trim());
  if (!m) return null;
  const naive = Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]);
  let utc = naive - londonOffsetMs(naive);
  const second = londonOffsetMs(utc);
  if (naive - second !== utc) utc = naive - second;
  return new Date(utc).toISOString();
}

export function isoToLondonLocal(iso: string | null | undefined) {
  if (!iso) return "";
  const p = londonParts(Date.parse(iso));
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${p.y}-${pad(p.mo)}-${pad(p.d)}T${pad(p.h)}:${pad(p.mi)}`;
}
