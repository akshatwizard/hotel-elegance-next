const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

// The backend sends dates as "25 Dec 2026" or as ISO text. Returns a Date, or
// undefined when there is no usable date. "25 Dec 2026" is read as UTC so the
// day never shifts with the server's time zone.
export function toDate(value) {
  if (!value) return undefined;
  const dmy = /^(\d{1,2}) ([A-Za-z]{3})[a-z]* (\d{4})$/.exec(String(value).trim());
  const date = dmy
    ? new Date(Date.UTC(Number(dmy[3]), MONTHS.indexOf(dmy[2].toLowerCase()), Number(dmy[1])))
    : new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

export function blogLastModified(blog) {
  return toDate(blog.updated_at) || toDate(blog.created_at);
}
