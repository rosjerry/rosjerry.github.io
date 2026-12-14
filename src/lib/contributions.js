import { GITHUB_USERNAME } from "../config.js";

const LIVE_URL = `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`;
const BAKED_URL = "/contributions.json";
const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function parseDate(iso) {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, month - 1, day);
}

async function tryJson(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function loadContributions() {
  const live = await tryJson(LIVE_URL);
  if (Array.isArray(live?.contributions)) return live;
  const baked = await tryJson(BAKED_URL);
  if (Array.isArray(baked?.contributions)) return baked;
  throw new Error("Public contribution data is unavailable.");
}

export function buildCalendar(contributions, now = new Date()) {
  const byDate = new Map(
    contributions.map((day) => [day.date, day])
  );
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const start = new Date(today);
  start.setDate(start.getDate() - 52 * 7);
  start.setDate(start.getDate() - start.getDay());

  const days = [];
  for (
    const cursor = new Date(start);
    cursor <= today;
    cursor.setDate(cursor.getDate() + 1)
  ) {
    const date = formatDate(cursor);
    const found = byDate.get(date);
    days.push({
      date,
      count: found ? found.count : 0,
      level: found ? found.level : 0,
      future: false,
    });
  }

  const trailing = 6 - today.getDay();
  for (let offset = 1; offset <= trailing; offset += 1) {
    const cursor = new Date(today);
    cursor.setDate(cursor.getDate() + offset);
    days.push({
      date: formatDate(cursor),
      count: 0,
      level: 0,
      future: true,
    });
  }

  const weeks = [];
  for (let index = 0; index < days.length; index += 7) {
    weeks.push(days.slice(index, index + 7));
  }

  const labels = [];
  let lastMonth = null;
  for (const week of weeks) {
    const startOfMonth = week.find((day) => parseDate(day.date).getDate() === 1);
    const labelDate = parseDate((startOfMonth ?? week[0]).date);
    const month = labelDate.getMonth();
    if (month !== lastMonth) {
      labels.push(MONTHS[month]);
      lastMonth = month;
    } else {
      labels.push("");
    }
  }

  const visible = days.filter((day) => !day.future);
  const total = visible.reduce((sum, day) => sum + day.count, 0);

  return { weeks, labels, total };
}

export function dayLabel(day) {
  const pretty = parseDate(day.date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
  if (day.count === 0) return `No contributions on ${pretty}`;
  if (day.count === 1) return `1 contribution on ${pretty}`;
  return `${day.count} contributions on ${pretty}`;
}
