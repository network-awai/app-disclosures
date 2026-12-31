// Generates and drift-checks all static disclosure HTML pages from the OSDK catalog + @osdk/react SSG.
// Zero runtime JavaScript is emitted; every generated page enforces strict CSP and permanent anchors.
// usage:
//   node scripts/generate-disclosures.mts --write [--root <dir>]
//   node scripts/generate-disclosures.mts --check [--root <dir>]
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadSsgModule } from "../osdk/ssg-loader.mts";
import { APP_DISCLOSURES, type AppDisclosures } from "./app-disclosures.mts";

export interface GenerateDisclosuresOptions {
  readonly root: string;
  readonly write: boolean;
  readonly apps?: Readonly<Record<string, AppDisclosures>>;
}

export interface GenerateDisclosuresResult {
  readonly ok: boolean;
  readonly totalPages: number;
  readonly written: string[];
  readonly drifted: string[];
  readonly missing: string[];
  readonly unexpected: string[];
  readonly catalogProblems: string[];
  readonly receiptCount: number;
  readonly ontologyRid: string;
}

function expectedPagesFromManifest(apps: Readonly<Record<string, AppDisclosures>>): Map<string, readonly string[]> {
  const map = new Map<string, readonly string[]>();
  for (const [pkg, app] of Object.entries(apps)) {
    for (const [fileName, anchors] of Object.entries(app.anchors)) {
      map.set(`${pkg}/${fileName}`, anchors);
    }
  }
  return map;
}

export async function generateDisclosures(
  options: GenerateDisclosuresOptions,
): Promise<GenerateDisclosuresResult> {
  const root = path.resolve(options.root);
  const apps = options.apps ?? APP_DISCLOSURES;
  const ssg = await loadSsgModule();
  const catalog = ssg.createDisclosureOsdkCatalogRuntime();
  const rendered = ssg.renderAllDisclosurePages(catalog);
  const expected = expectedPagesFromManifest(apps);

  const catalogProblems: string[] = [];
  const unexpected: string[] = [];

  for (const [relPath, expectedAnchors] of expected) {
    const entry = catalog.orderedPages.find((page) => page.relativePath === relPath);
    if (!entry) {
      catalogProblems.push(`Manifest page missing from OSDK catalog: ${relPath}`);
      continue;
    }
    const missingAnchors = expectedAnchors.filter((anchor) => !entry.anchors.includes(anchor));
    const extraAnchors = entry.anchors.filter((anchor) => !expectedAnchors.includes(anchor));
    if (missingAnchors.length > 0 || extraAnchors.length > 0) {
      catalogProblems.push(
        `Anchor mismatch for ${relPath}: missing=[${missingAnchors.join(",")}] extra=[${extraAnchors.join(",")}]`,
      );
    }
  }

  for (const relPath of rendered.keys()) {
    if (!expected.has(relPath)) {
      unexpected.push(relPath);
      catalogProblems.push(`OSDK catalog page not listed in scripts/app-disclosures.mts: ${relPath}`);
    }
  }

  const written: string[] = [];
  const drifted: string[] = [];
  const missing: string[] = [];

  for (const [relPath, html] of rendered) {
    const absPath = path.join(root, relPath);
    if (options.write) {
      mkdirSync(path.dirname(absPath), { recursive: true });
      const prev = existsSync(absPath) ? readFileSync(absPath, "utf8") : undefined;
      if (prev !== html) {
        writeFileSync(absPath, html, "utf8");
        written.push(relPath);
      }
    } else {
      if (!existsSync(absPath)) {
        missing.push(relPath);
      } else {
        const current = readFileSync(absPath, "utf8");
        if (current !== html) {
          drifted.push(relPath);
        }
      }
    }
  }

  const ok =
    catalogProblems.length === 0 &&
    unexpected.length === 0 &&
    missing.length === 0 &&
    drifted.length === 0;

  return {
    ok,
    totalPages: rendered.size,
    written,
    drifted,
    missing,
    unexpected,
    catalogProblems,
    receiptCount: catalog.receiptCount,
    ontologyRid: catalog.ontologyRid,
  };
}

function parseArgs(argv: readonly string[]): { write: boolean; check: boolean; root: string } {
  let write = false;
  let check = false;
  let root = path.join(import.meta.dirname, "..");
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--write") {
      write = true;
    } else if (arg === "--check") {
      check = true;
    } else if (arg === "--root") {
      const next = argv[i + 1];
      if (!next) {
        throw new Error("--root requires a directory argument");
      }
      root = next;
      i += 1;
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }
  if (write && check) {
    throw new Error("Pass either --write or --check, not both");
  }
  if (!write && !check) {
    check = true;
  }
  return { write, check, root };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = parseArgs(process.argv.slice(2));
  const result = await generateDisclosures({ root: args.root, write: args.write });

  for (const problem of result.catalogProblems) {
    console.error(`catalog: ${problem}`);
  }
  for (const relPath of result.missing) {
    console.error(`missing: ${relPath}`);
  }
  for (const relPath of result.drifted) {
    console.error(`drift: ${relPath}`);
  }

  if (!result.ok) {
    process.exit(1);
  }

  if (args.write) {
    console.log(
      `generated: ${result.totalPages} disclosure pages (${result.written.length} updated, ${result.receiptCount} OSDK receipts, ${result.ontologyRid})`,
    );
  } else {
    console.log(
      `disclosures-ssg: ${result.totalPages} pages match OSDK React SSG output (${result.receiptCount} OSDK receipts, zero <script>, strict CSP)`,
    );
  }
}
