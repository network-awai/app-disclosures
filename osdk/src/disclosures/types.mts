import type { Client } from "@osdk/client";
import type {
  AppDisclosurePage,
  AppIdentifier,
  ConsentDialogLink,
  DataTransferRegime,
} from "../../sdk/dist/index.js";

export const STRICT_CSP =
  "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'" as const;

export const DISCLOSURES_BASE_URL = "https://disclosures.awai.network" as const;

export const BILINGUAL_FOREIGN_INFO_STYLE =
  'body{font:16px/1.7 system-ui,"Noto Sans JP",sans-serif;max-width:46rem;margin:0 auto;padding:24px 20px}h1{font-size:1.5rem}h2{font-size:1.25rem;margin-top:2rem}table{border-collapse:collapse;width:100%}th,td{border:1px solid GrayText;padding:.4rem;text-align:start;vertical-align:top}.hint{color:GrayText}' as const;

export const COMPACT_FOREIGN_INFO_STYLE =
  'body{font:16px/1.7 system-ui,"Noto Sans JP",sans-serif;max-width:46rem;margin:0 auto;padding:24px 20px}h1{font-size:1.5rem}h2{font-size:1.25rem;margin-top:2rem}h3{font-size:1rem}.hint{color:GrayText}' as const;

export const SENDING_PAGE_STYLE =
  'body{font:16px/1.7 system-ui,"Noto Sans JP",sans-serif;max-width:60rem;margin:0 auto;padding:24px 20px}h1{font-size:1.5rem}h2{font-size:1.25rem;margin-top:2rem}table{border-collapse:collapse;width:100%}th,td{border:1px solid GrayText;padding:.4rem;text-align:start;vertical-align:top}.hint,.eyebrow{color:GrayText}' as const;

export type RichTextSegment =
  | { readonly kind: "text"; readonly text: string }
  | { readonly kind: "strong"; readonly text: string }
  | { readonly kind: "link"; readonly href: string; readonly label: string };

export interface RegimeReferenceLink {
  readonly labelPrefix: string;
  readonly href: string;
  readonly linkText: string;
  readonly labelSuffix?: string;
}

export interface RecipientTableRow {
  readonly recipient: string;
  readonly privacyPolicyHref: string;
  readonly privacyPolicyLabel: string;
  readonly privacyPolicySuffix?: string;
  readonly deliveryProvider: string;
}

export interface ForeignInfoBilingualSection {
  readonly id: string;
  readonly lang: "ja" | "en";
  readonly heading: string;
  readonly countryLabel: string;
  readonly countryValue: string;
  readonly rulesLabel: string;
  readonly rulesSummary: string;
  readonly referenceLinks: readonly RegimeReferenceLink[];
  readonly safeguardsLabel: string;
  readonly safeguardsSummary: string;
  readonly tableHeaders: readonly [string, string, string];
  readonly recipients: readonly RecipientTableRow[];
  readonly notes: readonly (readonly RichTextSegment[])[];
}

export interface ForeignInfoBilingualDocument {
  readonly kind: "foreign-info-bilingual";
  readonly lang: "ja";
  readonly title: string;
  readonly styleCss: string;
  readonly appDisplayName: string;
  readonly heading: string;
  readonly headerParagraphs: readonly string[];
  readonly englishIntroHeading: string;
  readonly englishIntroParagraphs: readonly string[];
  readonly sections: readonly ForeignInfoBilingualSection[];
  readonly footerHint: string;
}

export interface ForeignInfoCompactJaSubsection {
  readonly heading: string;
  readonly body: readonly RichTextSegment[];
  readonly items?: readonly (readonly RichTextSegment[])[];
}

export interface ForeignInfoCompactJaSection {
  readonly id: string;
  readonly heading: string;
  readonly lead: string;
  readonly subsections: readonly ForeignInfoCompactJaSubsection[];
}

export interface ForeignInfoCompactJaDocument {
  readonly kind: "foreign-info-compact-ja";
  readonly lang: "ja";
  readonly title: string;
  readonly styleCss: string;
  readonly appDisplayName: string;
  readonly heading: string;
  readonly headerParagraph: string;
  readonly sections: readonly ForeignInfoCompactJaSection[];
  readonly footerHint: string;
}

export interface SendingRecipientRow {
  readonly id: string;
  readonly recipient: readonly RichTextSegment[];
  readonly countryHref: string;
  readonly countryLabel: string;
  readonly dataSent: string;
  readonly purpose: string;
  readonly frequency: string;
  readonly withdrawalTarget: string;
}

export interface SendingDocument {
  readonly kind: "sending";
  readonly lang: "ja";
  readonly title: string;
  readonly titleBeforeCsp: true;
  readonly styleCss: string;
  readonly appDisplayName: string;
  readonly heading: string;
  readonly audienceId: string;
  readonly audience: readonly RichTextSegment[];
  readonly introParagraph: string;
  readonly headerLinks: readonly { readonly href: string; readonly label: string }[];
  readonly recipientsSectionId: string;
  readonly recipientsHeading: string;
  readonly tableHeaders: readonly [string, string, string, string, string, string];
  readonly recipients: readonly SendingRecipientRow[];
  readonly recipientHints: readonly string[];
  readonly processorsSectionId: string;
  readonly processorsHeading: string;
  readonly processorsIntro: string;
  readonly processors: readonly (readonly RichTextSegment[])[];
  readonly notSendingSectionId: string;
  readonly notSendingHeading: string;
  readonly notSendingParagraph: string;
  readonly footerHint: string;
}

export interface OtherDisclosureSection {
  readonly id: string;
  readonly lang?: "ja" | "en";
  readonly heading: string;
  readonly paragraphs: readonly (readonly RichTextSegment[])[];
  readonly items?: readonly (readonly RichTextSegment[])[];
}

export interface OtherDisclosureDocument {
  readonly kind: "other";
  readonly lang: "ja" | "en";
  readonly title: string;
  readonly styleCss: string;
  readonly appDisplayName: string;
  readonly heading: string;
  readonly headerParagraphs: readonly string[];
  readonly sections: readonly OtherDisclosureSection[];
  readonly footerHint: string;
  readonly titleBeforeCsp?: boolean;
}

export type DisclosureDocument =
  | ForeignInfoBilingualDocument
  | ForeignInfoCompactJaDocument
  | SendingDocument
  | OtherDisclosureDocument;

export interface DisclosurePageEntry {
  readonly entityId: string;
  readonly appEntityId: string;
  readonly packageName: string;
  readonly fileName: string;
  readonly relativePath: string;
  readonly regimeEntityIds: readonly string[];
  readonly anchors: readonly string[];
  readonly pageRecord: AppDisclosurePage.Props;
  readonly document: DisclosureDocument;
}

export interface DisclosureOsdkCatalogRuntime {
  readonly client: Client;
  readonly ontologyRid: string;
  readonly apps: ReadonlyMap<string, AppIdentifier.Props>;
  readonly regimes: ReadonlyMap<string, DataTransferRegime.Props>;
  readonly consentLinks: ReadonlyMap<string, ConsentDialogLink.Props>;
  readonly pages: ReadonlyMap<string, DisclosurePageEntry>;
  readonly orderedPages: readonly DisclosurePageEntry[];
  readonly receiptCount: number;
}
