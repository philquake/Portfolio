// Run with: npm test. Catches broken references in the demo site data.
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import * as build from "../data/demos/construction.ts";
import * as law from "../data/demos/law.ts";

test("attorneys and practice areas reference each other", () => {
  for (const person of law.attorneys) for (const slug of person.areas) assert.ok(law.getArea(slug), `${person.slug}: ${slug}`);
  for (const area of law.practiceAreas) assert.ok(law.attorneysIn(area.slug).length, `${area.slug} has no attorney`);
});

test("builder projects use a known category and their images exist", () => {
  for (const project of build.projects) assert.ok((build.categories as readonly string[]).includes(project.category), project.slug);
  for (const src of [...build.services.map((s) => s.image), ...build.projects.map((p) => p.cover)])
    assert.ok(existsSync(new URL(`../public${src}`, import.meta.url)), src);
});
