// Only display observations from the dashboard's successfully generated snapshot.
const DAY_MS = 86_400_000;

export function readSnapshot(snapshot) {
  if (snapshot?.schemaVersion !== 1 || snapshot.user !== 'Jun516'
      || typeof snapshot.generatedAt !== 'string'
      || !Number.isFinite(Date.parse(snapshot.generatedAt))
      || !Array.isArray(snapshot.prs)
      || !Array.isArray(snapshot.calendar) || !snapshot.calendar.length) return null;

  const merged = new Set();
  const repositories = new Set();
  for (const pr of snapshot.prs) {
    if (!['open', 'merged', 'closed'].includes(pr?.state)) return null;
    if (pr.state !== 'merged') continue;
    if (typeof pr.repo !== 'string' || !pr.repo || !Number.isSafeInteger(pr.number)
        || pr.number < 1) return null;
    const name = pr.repo.toLowerCase();
    merged.add(name + '#' + pr.number);
    repositories.add(name);
  }

  const days = [...snapshot.calendar];
  for (const day of days) {
    if (typeof day?.date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(day.date)
        || !Number.isFinite(Date.parse(day.date))
        || new Date(day.date).toISOString().slice(0, 10) !== day.date
        || !Number.isSafeInteger(day.count) || day.count < 0) return null;
  }
  days.sort((a, b) => a.date.localeCompare(b.date));
  // Do not invent activity (even zeros) for gaps or duplicate observations.
  if (days.some((day, i) => i && Date.parse(day.date) - Date.parse(days[i - 1].date) !== DAY_MS)) return null;

  return {
    days,
    asOf: new Date(snapshot.generatedAt).toISOString().slice(0, 10),
    merged: merged.size,
    repos: repositories.size
  };
}

// GitHub returns a variable-length year, including partial boundary weeks.
// Use UTC and leave cells before the first observed date empty.
export function calendarWindow(days, weeks) {
  const endWeekday = new Date(days.at(-1).date).getUTCDay();
  const window = weeks === 26 ? days.slice(-(25 * 7 + endWeekday + 1)) : days;
  const leading = new Date(window[0].date).getUTCDay();
  return {
    leading,
    columns: Math.ceil((leading + window.length) / 7),
    dates: window.map(day => day.date),
    counts: window.map(day => day.count)
  };
}
