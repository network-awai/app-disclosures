import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const osdkDir = import.meta.dirname;
const sdkDistEntry = path.join(osdkDir, "sdk", "dist", "index.js");
const HOOK_KEY = Symbol.for("network-awai.app-disclosures.tsx-hook-registered");

export function ensureSdkDistBuilt(): void {
  if (existsSync(sdkDistEntry)) return;
  const tscBin = path.join(osdkDir, "node_modules", "typescript", "bin", "tsc");
  execFileSync(
    process.execPath,
    [
      tscBin,
      "--module",
      "NodeNext",
      "--moduleResolution",
      "NodeNext",
      "--target",
      "ES2022",
      "--strict",
      "--skipLibCheck",
      "--declaration",
      "--outDir",
      "sdk/dist",
      "sdk/index.ts",
    ],
    { cwd: osdkDir, stdio: "inherit" },
  );
}

export function registerTsxHooks(): void {
  const g = globalThis as Record<symbol, boolean | undefined>;
  if (g[HOOK_KEY]) return;
  registerHooks({
    load(url, context, nextLoad) {
      if (url.startsWith("file://") && url.endsWith(".tsx")) {
        const filePath = fileURLToPath(url);
        const source = readFileSync(filePath, "utf8");
        const transpiled = ts.transpileModule(source, {
          fileName: filePath,
          compilerOptions: {
            module: ts.ModuleKind.ESNext,
            target: ts.ScriptTarget.ES2024,
            jsx: ts.JsxEmit.ReactJSX,
            sourceMap: false,
            inlineSourceMap: false,
            esModuleInterop: true,
          },
        });
        return {
          format: "module",
          shortCircuit: true,
          source: transpiled.outputText,
        };
      }
      return nextLoad(url, context);
    },
  });
  g[HOOK_KEY] = true;
}

export interface LoadedSsgModule {
  readonly createDisclosureOsdkCatalogRuntime: typeof import("./src/disclosures/catalog.mts").createDisclosureOsdkCatalogRuntime;
  readonly renderAllDisclosurePages: typeof import("./src/disclosures/render.tsx").renderAllDisclosurePages;
  readonly renderDisclosurePageHtml: typeof import("./src/disclosures/render.tsx").renderDisclosurePageHtml;
  readonly renderOtherDisclosurePageHtml: typeof import("./src/disclosures/render.tsx").renderOtherDisclosurePageHtml;
  readonly assertStaticDisclosureInvariants: typeof import("./src/disclosures/render.tsx").assertStaticDisclosureInvariants;
  readonly STRICT_CSP: typeof import("./src/disclosures/types.mts").STRICT_CSP;
  readonly ForeignInfoPage: typeof import("./src/disclosures/ForeignInfoPage.tsx").ForeignInfoPage;
  readonly SendingPage: typeof import("./src/disclosures/SendingPage.tsx").SendingPage;
  readonly OtherDisclosurePage: typeof import("./src/disclosures/OtherDisclosurePage.tsx").OtherDisclosurePage;
  readonly OsdkDisclosureProvider: typeof import("./src/disclosures/OsdkDisclosureProvider.tsx").OsdkDisclosureProvider;
  readonly createElement: typeof import("react").createElement;
  readonly renderToStaticMarkup: typeof import("react-dom/server").renderToStaticMarkup;
}

export async function loadSsgModule(): Promise<LoadedSsgModule> {
  ensureSdkDistBuilt();
  registerTsxHooks();
  const [typesMod, catalogMod, renderMod, foreignMod, sendingMod, otherMod, providerMod, reactMod, reactDomServerMod] =
    await Promise.all([
      import("./src/disclosures/types.mts"),
      import("./src/disclosures/catalog.mts"),
      import("./src/disclosures/render.tsx"),
      import("./src/disclosures/ForeignInfoPage.tsx"),
      import("./src/disclosures/SendingPage.tsx"),
      import("./src/disclosures/OtherDisclosurePage.tsx"),
      import("./src/disclosures/OsdkDisclosureProvider.tsx"),
      import("react"),
      import("react-dom/server"),
    ]);
  return {
    createDisclosureOsdkCatalogRuntime: catalogMod.createDisclosureOsdkCatalogRuntime,
    renderAllDisclosurePages: renderMod.renderAllDisclosurePages,
    renderDisclosurePageHtml: renderMod.renderDisclosurePageHtml,
    renderOtherDisclosurePageHtml: renderMod.renderOtherDisclosurePageHtml,
    assertStaticDisclosureInvariants: renderMod.assertStaticDisclosureInvariants,
    STRICT_CSP: typesMod.STRICT_CSP,
    ForeignInfoPage: foreignMod.ForeignInfoPage,
    SendingPage: sendingMod.SendingPage,
    OtherDisclosurePage: otherMod.OtherDisclosurePage,
    OsdkDisclosureProvider: providerMod.OsdkDisclosureProvider,
    createElement: reactMod.createElement,
    renderToStaticMarkup: reactDomServerMod.renderToStaticMarkup,
  };
}
