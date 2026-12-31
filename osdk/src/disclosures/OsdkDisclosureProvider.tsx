import { createContext, Fragment, useContext, useMemo, type ReactNode } from "react";
import type { Client } from "@osdk/client";
import type { ObservableClient } from "@osdk/client/observable";
import { OsdkProvider, useOsdkClient } from "@osdk/react";
import type {
  DisclosureOsdkCatalogRuntime,
  DisclosurePageEntry,
  RichTextSegment,
} from "./types.mts";

const DisclosureCatalogContext = createContext<DisclosureOsdkCatalogRuntime | null>(null);

function rejectLiveSubscription(methodName: string): never {
  throw new Error(
    `Green-Cross static SSG forbids live ObservableClient network subscriptions (${methodName})`,
  );
}

// Providing an ObservableClient adapter causes @osdk/react's OsdkProvider to reuse
// catalog.client directly without calling createObservableClient(), avoiding the
// un-unref'd setInterval timers in @osdk/client@2.96.0 CacheKeys and WeakMapWithEntries.
function createStaticSsgObservableClient(client: Client): ObservableClient {
  return {
    getClient: () => client,
    registerUserAgent: () => () => {},
    getCacheSnapshot: async () => ({
      entries: [],
      stats: { totalEntries: 0, totalSize: 0, totalHits: 0 },
    }),
    observeObject: () => rejectLiveSubscription("observeObject"),
    observeList: () => rejectLiveSubscription("observeList"),
    observeObjectSet: () => rejectLiveSubscription("observeObjectSet"),
    observeLinks: () => rejectLiveSubscription("observeLinks"),
    observeAggregation: () => rejectLiveSubscription("observeAggregation"),
    observeFunction: () => rejectLiveSubscription("observeFunction"),
    observeMediaMetadata: () => rejectLiveSubscription("observeMediaMetadata"),
    applyAction: () => rejectLiveSubscription("applyAction"),
    validateAction: () => rejectLiveSubscription("validateAction"),
    invalidateAll: () => rejectLiveSubscription("invalidateAll"),
    invalidateObjects: () => rejectLiveSubscription("invalidateObjects"),
    invalidateObjectType: () => rejectLiveSubscription("invalidateObjectType"),
    invalidateFunction: () => rejectLiveSubscription("invalidateFunction"),
    invalidateFunctionsByObject: () => rejectLiveSubscription("invalidateFunctionsByObject"),
    canonicalizeWhereClause: () => rejectLiveSubscription("canonicalizeWhereClause"),
    canonicalizeOptions: () => rejectLiveSubscription("canonicalizeOptions"),
  };
}

export interface OsdkDisclosureProviderProps {
  readonly catalog: DisclosureOsdkCatalogRuntime;
  readonly children: ReactNode;
}

export function OsdkDisclosureProvider({ catalog, children }: OsdkDisclosureProviderProps) {
  const observableClient = useMemo(
    () => createStaticSsgObservableClient(catalog.client),
    [catalog.client],
  );
  return (
    <OsdkProvider client={observableClient} enableDevTools={false}>
      <DisclosureCatalogContext.Provider value={catalog}>
        {children}
      </DisclosureCatalogContext.Provider>
    </OsdkProvider>
  );
}

export function useOsdkDisclosureCatalog(): DisclosureOsdkCatalogRuntime {
  const client = useOsdkClient();
  const catalog = useContext(DisclosureCatalogContext);
  if (!client || !catalog) {
    throw new Error("OSDK disclosure components must render inside OsdkDisclosureProvider with an active @osdk/react OsdkProvider client");
  }
  return catalog;
}

export function useOsdkDisclosurePage(entityId: string): DisclosurePageEntry {
  const catalog = useOsdkDisclosureCatalog();
  const entry = catalog.pages.get(entityId);
  if (!entry) {
    throw new Error(`OSDK disclosure page not found in admitted catalog: ${entityId}`);
  }
  return entry;
}

export function RichText({ segments }: { readonly segments: readonly RichTextSegment[] }) {
  return (
    <>
      {segments.map((segment, index) => {
        if (segment.kind === "text") {
          return <Fragment key={index}>{segment.text}</Fragment>;
        }
        if (segment.kind === "strong") {
          return <strong key={index}>{segment.text}</strong>;
        }
        return (
          <a key={index} href={segment.href}>
            {segment.label}
          </a>
        );
      })}
    </>
  );
}
