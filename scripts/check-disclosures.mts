// Each app folder holds the pages and section ids that scripts/app-disclosures.mts lists, and nothing
// unlisted. Links between the pages must lead somewhere.
// usage: node scripts/check-disclosures.mts [root]   (exit 1 and list the problems on failure)
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { APP_DISCLOSURES, type AppDisclosures } from "./app-disclosures.mts";
import { NOT_APPS } from "./check-folders.mts";

const withoutComments = (html: string) => html.replace(/<!--[\s\S]*?-->/g, "");
const idsOf = (html: string) => [...withoutComments(html).matchAll(/\sid\s*=\s*["']([^"']+)["']/g)].map((m) => m[1]);
const linksOf = (html: string) => [...withoutComments(html).matchAll(/\shref\s*=\s*["']([^"']+)["']/g)].map((m) => m[1]);

function appProblems(dir: string, app: AppDisclosures): string[] {
  const problems: string[] = [];
  const pages = new Map(readdirSync(dir).filter((f) => f.endsWith(".html")).map((f) => [f, readFileSync(path.join(dir, f), "utf8")]));

  if (app.countries.length > 0 && !pages.has("foreign-info.html")) problems.push("foreign-info.html is missing: the app sends abroad");
  const countryIds = pages.has("foreign-info.html") ? idsOf(pages.get("foreign-info.html")!) : [];
  for (const country of app.countries) {
    if (!/^[a-z]{2}$/.test(country)) problems.push(`"${country}" is not a two-letter country code`);
    if (pages.has("foreign-info.html") && !countryIds.includes(country)) problems.push(`foreign-info.html has no section #${country}`);
  }

  if (app.sending === "page") {
    if (!pages.has("sending.html")) problems.push("sending.html is missing: the app sends to outside services");
  } else {
    if (pages.has("sending.html")) problems.push('sending.html exists: set sending to "page"');
    if ("notNeeded" in app.sending && app.sending.notNeeded.trim() === "") problems.push("sending.html is marked as not needed without a reason");
    if ("undecided" in app.sending && !/^[A-Z]+-\d+$/.test(app.sending.undecided)) problems.push("an undecided sending.html must name its issue");
  }

  for (const [page, anchors] of Object.entries(app.anchors)) {
    if (!pages.has(page)) { problems.push(`${page} was published and is gone`); continue; }
    const ids = idsOf(pages.get(page)!);
    for (const id of anchors) if (!ids.includes(id)) problems.push(`${page}#${id} was published and is gone`);
  }
  for (const [page, html] of pages) {
    const listed = app.anchors[page];
    if (!listed) problems.push(`${page} is not listed in anchors`);
    const ids = idsOf(html);
    for (const id of ids) {
      if (listed && !listed.includes(id)) problems.push(`${page}#${id} is not listed in anchors`);
    }
    for (const id of new Set(ids.filter((id, i) => ids.indexOf(id) !== i))) problems.push(`${page} uses the id ${id} twice`);
    for (const href of linksOf(html)) {
      if (/^[a-z][a-z0-9+.-]*:/i.test(href)) continue;
      const [file, id] = href.split("#");
      const target = file === "" ? page : path.normalize(file);
      if (!pages.has(target)) problems.push(`${page} links to ${href}, which does not exist`);
      else if (id && !idsOf(pages.get(target)!).includes(id)) problems.push(`${page} links to ${href}, but there is no such section`);
    }
  }
  return problems;
}

export function disclosureProblems(root: string, apps: Readonly<Record<string, AppDisclosures>>): string[] {
  const folders = readdirSync(root, { withFileTypes: true })
    .filter((e) => e.isDirectory() && !e.name.startsWith(".") && !NOT_APPS.has(e.name))
    .map((e) => e.name);
  const problems = folders.filter((f) => !Object.hasOwn(apps, f)).map((f) => `${f}: not listed in scripts/app-disclosures.mts`);
  for (const [name, app] of Object.entries(apps)) {
    const dir = path.join(root, name);
    if (!existsSync(dir)) problems.push(`${name}: the folder was published and is gone`);
    else problems.push(...appProblems(dir, app).map((p) => `${name}: ${p}`));
  }
  return problems;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = path.resolve(process.argv[2] ?? path.join(import.meta.dirname, ".."));
  const problems = disclosureProblems(root, APP_DISCLOSURES);
  for (const p of problems) console.error(p);
  if (problems.length) process.exit(1);
  for (const [name, app] of Object.entries(APP_DISCLOSURES)) {
    if (typeof app.sending === "object" && "undecided" in app.sending) console.log(`undecided: does ${name} need sending.html? (${app.sending.undecided})`);
  }
  console.log(`disclosures: ${Object.keys(APP_DISCLOSURES).length} apps have the pages and sections they list`);
}
