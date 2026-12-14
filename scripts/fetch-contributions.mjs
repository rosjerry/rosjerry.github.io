import { mkdir, writeFile } from "node:fs/promises";
import { GITHUB_USERNAME } from "../src/config.js";

const dest = new URL("../public/contributions.json", import.meta.url);
const url = `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`;

try {
  const response = await fetch(url);
  if (!response.ok) {
    console.warn(`contributions snapshot skipped (${response.status})`);
    process.exit(0);
  }
  const data = await response.json();
  if (!Array.isArray(data.contributions)) {
    console.warn("contributions snapshot skipped (unexpected payload)");
    process.exit(0);
  }
  await mkdir(new URL(".", dest), { recursive: true });
  await writeFile(dest, JSON.stringify(data));
  console.log(`wrote ${data.contributions.length} days to public/contributions.json`);
} catch (error) {
  console.warn(`contributions snapshot skipped (${error.message})`);
}
