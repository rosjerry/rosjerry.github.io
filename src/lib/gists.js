import { GITHUB_USERNAME } from "../config.js";

const LIVE_URL = `https://api.github.com/users/${GITHUB_USERNAME}/gists`;
const BAKED_URL = "/gists.json";

export function sortUpdates(updates) {
  return [...updates].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );
}

function utcDay(value) {
  const date = new Date(value);
  return Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
}

export function formatUpdateDate(iso, now = new Date()) {
  const diffDays = Math.round((utcDay(now) - utcDay(iso)) / 86400000);
  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Yesterday";
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function toUpdate(gist) {
  const files = Object.values(gist.files ?? {});
  const first = files[0];
  return {
    id: gist.id,
    url: gist.html_url,
    title: gist.description?.trim() || first?.filename || "Gist",
    body: first?.content ?? "",
    createdAt: gist.created_at,
    login: gist.owner?.login,
    avatarUrl: gist.owner?.avatar_url ?? "",
  };
}

async function tryFetch(url, asJson) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const headers = {};
    if (url.includes("api.github.com")) {
      headers.Accept = "application/vnd.github+json";
    }
    const response = await fetch(url, { signal: controller.signal, headers });
    if (!response.ok) return null;
    return asJson ? await response.json() : await response.text();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function withFirstFileBody(gist) {
  const files = Object.values(gist.files ?? {});
  const first = files[0];
  if (!first) return gist;
  if (first.content) return gist;
  if (!first.raw_url) return gist;
  const content = (await tryFetch(first.raw_url, false)) ?? "";
  return {
    ...gist,
    files: {
      [first.filename]: { ...first, content },
    },
  };
}

async function loadLiveUpdates() {
  const list = await tryFetch(LIVE_URL, true);
  if (!Array.isArray(list)) return null;
  const filled = await Promise.all(list.map(withFirstFileBody));
  return sortUpdates(filled.map(toUpdate));
}

export async function loadUpdates() {
  const live = await loadLiveUpdates();
  if (live) return live;
  const baked = await tryFetch(BAKED_URL, true);
  if (Array.isArray(baked)) return sortUpdates(baked);
  return [];
}
