import { test } from "node:test";
import assert from "node:assert/strict";
import { formatUpdateDate, sortUpdates, toUpdate } from "./gists.js";

const gist = {
  id: "e9fea7f055a8659b5c9a7196b6df90df",
  html_url: "https://gist.github.com/rosjerry/e9fea7f055a8659b5c9a7196b6df90df",
  description: "test header",
  created_at: "2026-12-14T03:47:40Z",
  owner: {
    login: "rosjerry",
    avatar_url: "https://avatars.githubusercontent.com/u/36961172?v=4",
  },
  files: {
    "gistfile1.txt": {
      filename: "gistfile1.txt",
      content: "test description",
    },
  },
};

test("an Update uses the gist description as title and the first file as body", () => {
  const update = toUpdate(gist);
  assert.equal(update.id, "e9fea7f055a8659b5c9a7196b6df90df");
  assert.equal(update.title, "test header");
  assert.equal(update.body, "test description");
  assert.equal(
    update.url,
    "https://gist.github.com/rosjerry/e9fea7f055a8659b5c9a7196b6df90df"
  );
  assert.equal(update.login, "rosjerry");
  assert.equal(update.createdAt, "2026-12-14T03:47:40Z");
});

test("an Update uses the first filename as title when the description is empty", () => {
  const update = toUpdate({ ...gist, description: "" });
  assert.equal(update.title, "gistfile1.txt");
});

test("an Update ignores files after the first", () => {
  const update = toUpdate({
    ...gist,
    files: {
      "gistfile1.txt": { filename: "gistfile1.txt", content: "test description" },
      "extra.md": { filename: "extra.md", content: "should not appear" },
    },
  });
  assert.equal(update.body, "test description");
});

test("Updates lists newest first", () => {
  const listed = sortUpdates([
    { id: "old", createdAt: "2026-12-01T00:00:00Z" },
    { id: "new", createdAt: "2026-12-14T03:47:40Z" },
  ]);
  assert.deepEqual(
    listed.map((item) => item.id),
    ["new", "old"]
  );
});

test("Update dates read as today, yesterday, then a calendar date", () => {
  const now = new Date("2026-12-14T12:00:00Z");
  assert.equal(formatUpdateDate("2026-12-14T03:47:40Z", now), "Today");
  assert.equal(formatUpdateDate("2026-12-13T03:47:40Z", now), "Yesterday");
  assert.equal(formatUpdateDate("2026-12-01T03:47:40Z", now), "1 Dec 2026");
});
