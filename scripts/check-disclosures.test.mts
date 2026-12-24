import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { test, type TestContext } from "node:test";
import { APP_DISCLOSURES, type AppDisclosures } from "./app-disclosures.mts";
import { disclosureProblems } from "./check-disclosures.mts";

const NAME = "network.example.app";
const APP: AppDisclosures = { countries: ["us"], sending: "page", anchors: { "foreign-info.html": ["us"], "sending.html": ["recipients"] } };
const PAGES = {
  "foreign-info.html": '<section id="us"></section>',
  "sending.html": '<section id="recipients"><a href="./foreign-info.html#us">US</a> <a href="https://example.com/x#y">policy</a></section>',
};

function check(t: TestContext, pages: Record<string, string>, app: AppDisclosures = APP): string[] {
  const root = mkdtempSync(path.join(tmpdir(), "disclosures-"));
  t.after(() => rmSync(root, { recursive: true }));
  mkdirSync(path.join(root, NAME));
  for (const [file, html] of Object.entries(pages)) writeFileSync(path.join(root, NAME, file), html);
  return disclosureProblems(root, { [NAME]: app }).map((p) => p.replace(`${NAME}: `, ""));
}

test("the published pages match the list", () => {
  assert.deepEqual(disclosureProblems(path.join(import.meta.dirname, ".."), APP_DISCLOSURES), []);
});

test("a complete app passes", (t) => {
  assert.deepEqual(check(t, PAGES), []);
});

test("a missing required page is refused", (t) => {
  const none: AppDisclosures = { ...APP, anchors: {} };
  assert.deepEqual(check(t, {}, none), [
    "foreign-info.html is missing: the app sends abroad",
    "sending.html is missing: the app sends to outside services",
  ]);
});

test("a country without its section is refused, also when the section is only in a comment", (t) => {
  const app: AppDisclosures = { ...APP, countries: ["us", "gb"] };
  assert.deepEqual(check(t, PAGES, app), ["foreign-info.html has no section #gb"]);
  assert.deepEqual(check(t, { ...PAGES, "foreign-info.html": '<section id="us"></section><!-- <section id="gb"> -->' }, app), ["foreign-info.html has no section #gb"]);
  assert.deepEqual(check(t, PAGES, { ...APP, countries: ["us", "USA"] }), ['"USA" is not a two-letter country code', "foreign-info.html has no section #USA"]);
});

test("a published page or section cannot disappear", (t) => {
  assert.ok(check(t, { "foreign-info.html": PAGES["foreign-info.html"] }).includes("sending.html was published and is gone"));
  assert.deepEqual(check(t, PAGES, { ...APP, anchors: { ...APP.anchors, "sending.html": ["recipients", "old"] } }), ["sending.html#old was published and is gone"]);
  const root = mkdtempSync(path.join(tmpdir(), "disclosures-"));
  t.after(() => rmSync(root, { recursive: true }));
  assert.deepEqual(disclosureProblems(root, { [NAME]: APP }), [`${NAME}: the folder was published and is gone`]);
});

test("an app, page or section that is not listed is refused", (t) => {
  assert.deepEqual(check(t, { ...PAGES, "extra.html": "" }), ["extra.html is not listed in anchors"]);
  assert.deepEqual(check(t, { ...PAGES, "foreign-info.html": '<p id="us"></p><p id="fr"></p>' }), ["foreign-info.html#fr is not listed in anchors"]);
  const root = mkdtempSync(path.join(tmpdir(), "disclosures-"));
  t.after(() => rmSync(root, { recursive: true }));
  mkdirSync(path.join(root, NAME));
  assert.deepEqual(disclosureProblems(root, {}), [`${NAME}: not listed in scripts/app-disclosures.mts`]);
});

test("no sending page needs a reason or an issue", (t) => {
  const pages = { "foreign-info.html": PAGES["foreign-info.html"] };
  const app = (sending: AppDisclosures["sending"]): AppDisclosures => ({ countries: ["us"], sending, anchors: { "foreign-info.html": ["us"] } });
  assert.deepEqual(check(t, pages, app({ notNeeded: "The app sends nothing to outside services." })), []);
  assert.deepEqual(check(t, pages, app({ undecided: "AWAI-1" })), []);
  assert.deepEqual(check(t, pages, app({ notNeeded: " " })), ["sending.html is marked as not needed without a reason"]);
  assert.deepEqual(check(t, pages, app({ undecided: "later" })), ["an undecided sending.html must name its issue"]);
  assert.deepEqual(check(t, PAGES, { ...APP, sending: { undecided: "AWAI-1" } }), ['sending.html exists: set sending to "page"']);
});

test("a link between pages must lead somewhere, and an id is used once", (t) => {
  const page = (href: string) => ({ ...PAGES, "sending.html": `<p id="recipients"><a href="${href}">x</a></p>` });
  assert.deepEqual(check(t, page("./foreign-info.html#de")), ["sending.html links to ./foreign-info.html#de, but there is no such section"]);
  assert.deepEqual(check(t, page("./other.html")), ["sending.html links to ./other.html, which does not exist"]);
  assert.deepEqual(check(t, page("#nowhere")), ["sending.html links to #nowhere, but there is no such section"]);
  assert.deepEqual(check(t, { ...PAGES, "foreign-info.html": '<p id="us"></p><p id="us"></p>' }), ["foreign-info.html uses the id us twice"]);
});
