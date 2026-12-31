// What each app must publish here. scripts/check-disclosures.mts compares this list with the files.
//
// - countries: the countries the app sends information to. Each one needs a section with that id
//   in foreign-info.html.
// - sending: the public list of external sending (sending.html).
//     "page"                  the app sends to outside services, and the page is here
//     { notNeeded: reason }   Legal decided that this app needs no page
//     { undecided: issue }    Legal has not decided yet; the check reports these every time
// - anchors: every section id that has been published. Apps ship these addresses in signed builds,
//   so an entry is never taken out.

export type Sending = "page" | { readonly notNeeded: string } | { readonly undecided: string };

export interface AppDisclosures {
  readonly countries: readonly string[];
  readonly sending: Sending;
  readonly anchors: Readonly<Record<string, readonly string[]>>;
}

export const APP_DISCLOSURES: Readonly<Record<string, AppDisclosures>> = {
  "network.awai.itonami.market": {
    countries: ["us"],
    sending: { undecided: "AWAI-4193" },
    anchors: { "foreign-info.html": ["us", "us-en"] },
  },
  "network.awai.itonami.marketweb": {
    countries: ["sg"],
    sending: { undecided: "AWAI-4193" },
    anchors: { "foreign-info.html": ["sg", "sg-en"] },
  },
  "network.awai.murakumo.net": {
    countries: ["us"],
    sending: { undecided: "AWAI-4193" },
    anchors: { "foreign-info.html": ["us", "us-en"] },
  },
  "network.itonami.koukokuscout": {
    countries: ["us"],
    sending: { undecided: "AWAI-4193" },
    anchors: { "foreign-info.html": ["us"] },
  },
  "network.itonami.kumade": {
    countries: ["us", "gb"],
    sending: "page",
    anchors: {
      "foreign-info.html": ["us", "us-en", "gb", "gb-en"],
      "sending.html": [
        "audience", "recipients", "commoncrawl-index", "commoncrawl-data", "yataverse", "murakumo-inference",
        "huggingface-model", "jsdelivr-runtime", "processors", "not-sending",
      ],
    },
  },
  "network.itonami.registry": {
    countries: ["us"],
    sending: { undecided: "AWAI-4193" },
    anchors: { "foreign-info.html": ["us", "us-en"] },
  },
};
