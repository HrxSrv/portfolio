// Deterministic date formatting: dates are stored as `YYYY-MM-DD` and rendered in UTC,
// so the server and client always produce the same string.
const long = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

const short = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

const at = (date: string) => new Date(`${date}T00:00:00Z`);

export const formatDate = (date: string) => short.format(at(date));
export const formatLongDate = (date: string) => long.format(at(date));
