import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { test, type TestContext } from "node:test";
import { loadSsgModule } from "../osdk/ssg-loader.mts";
import { APP_DISCLOSURES } from "./app-disclosures.mts";
import { disclosureProblems } from "./check-disclosures.mts";
import { generateDisclosures } from "./generate-disclosures.mts";

const REPO_ROOT = path.join(import.meta.dirname, "..");

function copyGeneratedPagesToTmp(t: TestContext): string {
  const tmpRoot = mkdtempSync(path.join(tmpdir(), "disclosures-ssg-"));
  t.after(() => rmSync(tmpRoot, { recursive: true, force: true }));
  for (const pkg of Object.keys(APP_DISCLOSURES)) {
    cpSync(path.join(REPO_ROOT, pkg), path.join(tmpRoot, pkg), { recursive: true });
  }
  return tmpRoot;
}

test("committed disclosure pages match OSDK + @osdk/react SSG output", async () => {
  const result = await generateDisclosures({ root: REPO_ROOT, write: false });
  assert.equal(result.ok, true);
  assert.equal(result.totalPages, 7);
  assert.deepEqual(result.drifted, []);
  assert.deepEqual(result.missing, []);
  assert.deepEqual(result.unexpected, []);
  assert.deepEqual(result.catalogProblems, []);
  assert.equal(disclosureProblems(REPO_ROOT, APP_DISCLOSURES).length, 0);
});

test("OSDK catalog runtime admits all apps, regimes, pages, and consent links fail-closed", async () => {
  const ssg = await loadSsgModule();
  const catalog = ssg.createDisclosureOsdkCatalogRuntime();
  assert.equal(catalog.apps.size, 6);
  assert.equal(catalog.regimes.size, 3);
  assert.equal(catalog.pages.size, 7);
  assert.equal(catalog.consentLinks.size, 8);
  assert.equal(catalog.receiptCount, 6 + 3 + 7 + 8);

  for (const app of catalog.apps.values()) {
    assert.equal(app.egressPermitted, false);
    assert.equal(app.executionMode, "VALIDATE_AND_EXECUTE");
    assert.equal(app.governanceStatus, "recorded");
    assert.match(app.validationDigest ?? "", /^[0-9a-f]{64}$/);
    assert.equal(app.isValidPackage, true);
  }
  for (const page of catalog.pages.values()) {
    assert.equal(page.pageRecord.egressPermitted, false);
    assert.equal(page.pageRecord.executionMode, "VALIDATE_AND_EXECUTE");
    assert.equal(page.pageRecord.governanceStatus, "recorded");
    assert.match(page.pageRecord.validationDigest ?? "", /^[0-9a-f]{64}$/);
    assert.equal(page.pageRecord.isActive, true);
  }
});

test("every generated page preserves zero <script>, strict CSP, anchors, and key legal entities", async () => {
  const ssg = await loadSsgModule();
  const catalog = ssg.createDisclosureOsdkCatalogRuntime();
  const rendered = ssg.renderAllDisclosurePages(catalog);
  assert.equal(rendered.size, 7);

  const requiredSubstrings: Record<string, readonly string[]> = {
    "network.awai.itonami.market/foreign-info.html": [
      "GitHub, Inc.",
      "Cloudflare",
      "Fastly",
      "USA_report.pdf",
      "california_report.pdf",
      "github-subprocessors",
      "2026-11-22",
    ],
    "network.awai.itonami.marketweb/foreign-info.html": [
      "Gecko Labs Pte. Ltd.",
      "CoinGecko",
      "singapore_report.pdf",
      "api.coingecko.com",
      "2026-11-22",
    ],
    "network.awai.murakumo.net/foreign-info.html": [
      "Hugging Face, Inc.",
      "newyork_report.pdf",
      "us.aws.cdn.hf.co",
      "2026-11-22",
    ],
    "network.itonami.koukokuscout/foreign-info.html": [
      "GitHub, Inc.",
      "adnetwork-scout-export",
      "raw.githubusercontent.com",
      "施行規則 17 条 2 項",
      "2026-11-22",
    ],
    "network.itonami.kumade/foreign-info.html": [
      "Common Crawl Foundation",
      "Hugging Face, Inc.",
      "AWAI Network LLC",
      "yataverse.com",
      "api.murakumo.cloud",
      "https://murakumo.cloud/legal-privacy",
      "Volentio JSD Limited",
      "kokuji_1.pdf",
      "20230322_review_report.pdf",
      "2027-01-01",
    ],
    "network.itonami.kumade/sending.html": [
      "Common Crawl Foundation",
      "AWAI Network LLC",
      "yataverse.com",
      "api.murakumo.cloud",
      "https://murakumo.cloud/legal-privacy",
      "Hugging Face, Inc.",
      "Volentio JSD Limited",
      "Sub-Processors.md",
      "2026-12-25",
      "2027-01-01",
    ],
    "network.itonami.registry/foreign-info.html": [
      "Wikimedia Foundation, Inc.",
      "USA_report.pdf",
      "california_report.pdf",
      "2026-11-22",
    ],
  };

  for (const [relPath, html] of rendered) {
    assert.equal(html.match(/<script\b/gi)?.length ?? 0, 0, `${relPath} must contain zero <script> tags`);
    assert.ok(
      html.includes(`<meta http-equiv="Content-Security-Policy" content="${ssg.STRICT_CSP}"`),
      `${relPath} must keep exact strict CSP`,
    );
    for (const expected of requiredSubstrings[relPath] ?? []) {
      assert.ok(html.includes(expected), `${relPath} missing expected legal token: ${expected}`);
    }
  }
});

test("drift detection rejects mutated HTML and CLI --check exits non-zero", async (t) => {
  const tmpRoot = copyGeneratedPagesToTmp(t);
  const target = path.join(tmpRoot, "network.itonami.kumade", "sending.html");
  writeFileSync(target, readFileSync(target, "utf8").replace("2027-01-01", "2027-01-02"), "utf8");

  const result = await generateDisclosures({ root: tmpRoot, write: false });
  assert.equal(result.ok, false);
  assert.deepEqual(result.drifted, ["network.itonami.kumade/sending.html"]);

  assert.throws(
    () =>
      execFileSync(
        process.execPath,
        [path.join(REPO_ROOT, "scripts", "generate-disclosures.mts"), "--check", "--root", tmpRoot],
        { stdio: "pipe" },
      ),
    (err: unknown) => {
      const procErr = err as { status?: number; stderr?: Buffer };
      assert.equal(procErr.status, 1);
      assert.match(procErr.stderr?.toString("utf8") ?? "", /drift: network\.itonami\.kumade\/sending\.html/);
      return true;
    },
  );
});

test("static disclosure invariants fail closed on scripts, handlers, javascript URLs, bad CSP, or bad anchors", async () => {
  const ssg = await loadSsgModule();
  const valid = `<!doctype html>\n<html lang="ja"><head><meta http-equiv="Content-Security-Policy" content="${ssg.STRICT_CSP}"></head><body><section id="us"><p>ok</p></section></body></html>\n`;
  ssg.assertStaticDisclosureInvariants(valid, ["us"]);

  assert.throws(() => ssg.assertStaticDisclosureInvariants(valid.replace("<p>ok</p>", "<script>alert(1)</script>"), ["us"]));
  assert.throws(() => ssg.assertStaticDisclosureInvariants(valid.replace("<p>ok</p>", '<SCRIPT src="x.js"></SCRIPT>'), ["us"]));
  assert.throws(() => ssg.assertStaticDisclosureInvariants(valid.replace("<p>ok</p>", '<p onclick="x()">ok</p>'), ["us"]));
  assert.throws(() => ssg.assertStaticDisclosureInvariants(valid.replace("<p>ok</p>", '<a href="javascript:void(0)">ok</a>'), ["us"]));
  assert.throws(() => ssg.assertStaticDisclosureInvariants(valid.replace("default-src 'none'", "default-src *"), ["us"]));
  assert.throws(() => ssg.assertStaticDisclosureInvariants(valid, ["us", "gb"]));
  assert.throws(() => ssg.assertStaticDisclosureInvariants(valid.replace("</section>", '</section><section id="us"></section>'), ["us"]));
  assert.throws(() => ssg.assertStaticDisclosureInvariants(valid.replace("<!doctype html>\n", ""), ["us"]));
});

test("page components fail closed when rendered outside OsdkDisclosureProvider", async () => {
  const ssg = await loadSsgModule();
  assert.throws(
    () =>
      ssg.renderToStaticMarkup(
        ssg.createElement(ssg.ForeignInfoPage, { entityId: "page:network.awai.itonami.market/foreign-info.html" }),
      ),
    /OsdkDisclosureProvider/,
  );
  assert.throws(
    () =>
      ssg.renderToStaticMarkup(
        ssg.createElement(ssg.SendingPage, { entityId: "page:network.itonami.kumade/sending.html" }),
      ),
    /OsdkDisclosureProvider/,
  );
});

test("OtherDisclosurePage renders valid zero-JS strict-CSP HTML inside OsdkDisclosureProvider", async () => {
  const ssg = await loadSsgModule();
  const catalog = ssg.createDisclosureOsdkCatalogRuntime();
  const html = ssg.renderOtherDisclosurePageHtml(catalog, {
    kind: "other",
    lang: "ja",
    title: "Sample — その他開示",
    styleCss: 'body{font:16px/1.7 system-ui,"Noto Sans JP",sans-serif}',
    appDisplayName: "Sample",
    heading: "その他開示",
    headerParagraphs: ["補足説明です。"],
    sections: [
      {
        id: "overview",
        heading: "概要",
        paragraphs: [[{ kind: "text", text: "参照: " }, { kind: "link", href: "https://example.com/", label: "Example" }]],
      },
    ],
    footerHint: "2027-01-01 時点。",
  });
  assert.ok(html.startsWith("<!doctype html>\n"));
  assert.equal(html.match(/<script\b/gi)?.length ?? 0, 0);
  assert.ok(html.includes('id="overview"'));
  assert.ok(html.includes('"Noto Sans JP"'));
});
