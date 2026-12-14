import { mkdir, writeFile } from "node:fs/promises";
import { GITHUB_USERNAME } from "../src/config.js";
import { sortUpdates, toUpdate } from "../src/lib/gists.js";

const dest = new URL("../public/gists.json", import.meta.url);
const headers = {
  Accept: "application/vnd.github+json",
  "User-Agent": "rosjerry.github.io",
};

try {
  const listResponse = await fetch(
    `https://api.github.com/users/${GITHUB_USERNAME}/gists`,
    { headers }
  );
  if (!listResponse.ok) {
    console.warn(`gists snapshot skipped (${listResponse.status})`);
    process.exit(0);
  }
  const list = await listResponse.json();
  if (!Array.isArray(list)) {
    console.warn("gists snapshot skipped (unexpected payload)");
    process.exit(0);
  }

  const gists = [];
  for (const summary of list) {
    const detailResponse = await fetch(
      `https://api.github.com/gists/${summary.id}`,
      { headers }
    );
    if (!detailResponse.ok) continue;
    gists.push(toUpdate(await detailResponse.json()));
  }

  const updates = sortUpdates(gists);
  await mkdir(new URL(".", dest), { recursive: true });
  await writeFile(dest, JSON.stringify(updates));
  console.log(`wrote ${updates.length} updates to public/gists.json`);
} catch (error) {
  console.warn(`gists snapshot skipped (${error.message})`);
}
