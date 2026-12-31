import { renderToStaticMarkup } from "react-dom/server";
import { ForeignInfoPage } from "./ForeignInfoPage.tsx";
import { OsdkDisclosureProvider } from "./OsdkDisclosureProvider.tsx";
import { OtherDisclosurePage } from "./OtherDisclosurePage.tsx";
import { SendingPage } from "./SendingPage.tsx";
import {
  STRICT_CSP,
  type DisclosureOsdkCatalogRuntime,
  type OtherDisclosureDocument,
} from "./types.mts";

const EXPECTED_CSP_META = `<meta http-equiv="Content-Security-Policy" content="${STRICT_CSP}"`;
const EXPECTED_CSP_META_ESCAPED_SINGLE = `<meta http-equiv="Content-Security-Policy" content="${STRICT_CSP.replaceAll("'", "&#x27;")}"`;

function finalizeStaticHtml(rawMarkup: string): string {
  const withoutLeadingDoctype = rawMarkup.replace(/^<!doctype\s+html>\s*/i, "");
  // React 19 renderToStaticMarkup escapes single quotes in attributes to &#x27;; restore exact CSP header literal
  // only for the canonical compile-time STRICT_CSP meta tag.
  const normalizedCsp = withoutLeadingDoctype.replace(
    EXPECTED_CSP_META_ESCAPED_SINGLE,
    EXPECTED_CSP_META,
  );
  return `<!doctype html>\n${normalizedCsp}\n`;
}

export function assertStaticDisclosureInvariants(
  html: string,
  expectedAnchors: readonly string[],
): void {
  if (!html.startsWith("<!doctype html>\n")) {
    throw new Error("Generated disclosure HTML must begin with <!doctype html>");
  }
  if (/<!doctype\s+html>[\s\S]*<!doctype\s+html>/i.test(html)) {
    throw new Error("Generated disclosure HTML contains duplicate doctype declarations");
  }
  if (/<script\b/i.test(html)) {
    throw new Error("Zero-JS violation: generated disclosure HTML contains a <script> tag");
  }

  const withoutComments = html.replace(/<!--[\s\S]*?-->/g, "");
  const openingTags = withoutComments.match(/<[a-z][^>]*>/gi) ?? [];
  for (const tag of openingTags) {
    if (/\s+on[a-z]+\s*=/i.test(tag)) {
      throw new Error(`Zero-JS violation: inline event handler attribute found in tag ${tag}`);
    }
    if (/\b(?:href|src|action|formaction)\s*=\s*["']?\s*javascript:/i.test(tag)) {
      throw new Error(`Zero-JS violation: javascript: URI found in tag ${tag}`);
    }
  }

  if (!withoutComments.includes(EXPECTED_CSP_META)) {
    throw new Error(`Strict CSP violation: missing exact meta policy ${STRICT_CSP}`);
  }

  const ids = [...withoutComments.matchAll(/\sid\s*=\s*["']([^"']+)["']/g)].map((m) => m[1]);
  const seen = new Set<string>();
  for (const id of ids) {
    if (seen.has(id)) {
      throw new Error(`Duplicate anchor id in generated HTML: #${id}`);
    }
    seen.add(id);
  }
  for (const anchor of expectedAnchors) {
    if (!seen.has(anchor)) {
      throw new Error(`Missing required anchor id in generated HTML: #${anchor}`);
    }
  }
  for (const id of ids) {
    if (!expectedAnchors.includes(id)) {
      throw new Error(`Unexpected unlisted anchor id in generated HTML: #${id}`);
    }
  }
}

export function renderDisclosurePageHtml(
  catalog: DisclosureOsdkCatalogRuntime,
  entityId: string,
): string {
  const entry = catalog.pages.get(entityId);
  if (!entry) {
    throw new Error(`Unknown disclosure page entityId: ${entityId}`);
  }
  const pageElement =
    entry.document.kind === "sending" ? (
      <SendingPage entityId={entityId} />
    ) : entry.document.kind === "other" ? (
      <OtherDisclosurePage entityId={entityId} />
    ) : (
      <ForeignInfoPage entityId={entityId} />
    );

  const rawMarkup = renderToStaticMarkup(
    <OsdkDisclosureProvider catalog={catalog}>{pageElement}</OsdkDisclosureProvider>,
  );
  const html = finalizeStaticHtml(rawMarkup);
  assertStaticDisclosureInvariants(html, entry.anchors);
  return html;
}

export function renderOtherDisclosurePageHtml(
  catalog: DisclosureOsdkCatalogRuntime,
  document: OtherDisclosureDocument,
): string {
  const expectedAnchors = document.sections.map((section) => section.id);
  const rawMarkup = renderToStaticMarkup(
    <OsdkDisclosureProvider catalog={catalog}>
      <OtherDisclosurePage document={document} />
    </OsdkDisclosureProvider>,
  );
  const html = finalizeStaticHtml(rawMarkup);
  assertStaticDisclosureInvariants(html, expectedAnchors);
  return html;
}

export function renderAllDisclosurePages(
  catalog: DisclosureOsdkCatalogRuntime,
): ReadonlyMap<string, string> {
  const rendered = new Map<string, string>();
  for (const entry of catalog.orderedPages) {
    rendered.set(entry.relativePath, renderDisclosurePageHtml(catalog, entry.entityId));
  }
  return rendered;
}
