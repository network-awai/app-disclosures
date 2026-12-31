import {
  computeValidationDigest,
  createDomainOsdkRuntime,
} from "../../runtime.mts";
import type {
  AppDisclosurePage,
  AppIdentifier,
  ConsentDialogLink,
  DataTransferRegime,
} from "../../sdk/dist/index.js";
import type { ActionApiName } from "../../constants.mts";
import {
  BILINGUAL_FOREIGN_INFO_STYLE,
  COMPACT_FOREIGN_INFO_STYLE,
  DISCLOSURES_BASE_URL,
  SENDING_PAGE_STYLE,
  type DisclosureOsdkCatalogRuntime,
  type DisclosurePageEntry,
  type ForeignInfoBilingualDocument,
  type ForeignInfoCompactJaDocument,
  type SendingDocument,
} from "./types.mts";

const REPOSITORY_ANCHOR_ID = "network-awai/app-disclosures";
const CANONICAL_TARGET_ID = "oac.SekaiShushuDomain";
const ONTOLOGY_VERIFICATION_STATE = "hypothesis";

const BASE_PUBLISHED_AT = "2026-11-22T00:00:00.000Z";
const KUMADE_YATAVERSE_UPDATED_AT = "2026-12-25T00:00:00.000Z";
const KUMADE_AWAI_LLC_UPDATED_AT = "2027-01-01T00:00:00.000Z";

const JA_HEADER_P1 =
  "このページは、情報を日本の外に送るときの説明です。送り先の国、その国の制度、送り先の措置を書いています。";
const JA_HEADER_P2 =
  "Kotoba Labs と下の送り先の間に、個人情報の取扱いに関する契約はありません。送り先は、それぞれのプライバシーポリシーに従って取り扱います。";
const JA_WITHDRAW_BOTTOM =
  "許可の取下げは、この app の画面の下にある 設定 › 許可した送信 からできます。取下げ前に送ったものには影響しません。";
const JA_WITHDRAW_APP =
  "許可の取下げは、この app の 設定 › 許可した送信 からできます。取下げ前に送ったものには影響しません。";

const EN_INTRO_HEADING = "Transfers outside Japan";
const EN_INTRO_P1 =
  "This page explains transfers of information outside Japan: the destination country, that country's rules, and the safeguards at the recipient.";
const EN_INTRO_P2 =
  "There is no contract on the handling of personal information between Kotoba Labs and the recipients below. Each recipient handles information under its own privacy policy.";
const EN_WITHDRAW_BOTTOM =
  "You can withdraw permission in Settings › Allowed sending, at the bottom of the app. Withdrawing does not affect sending that already took place.";
const EN_WITHDRAW_APP =
  "You can withdraw permission in Settings › Allowed sending in the app. Withdrawing does not affect sending that already took place.";

const JA_SAFEGUARDS =
  "Kotoba Labs と送り先の間に、個人情報の取扱いに関する契約はありません。送り先は、それぞれのプライバシーポリシーに従って取り扱います。";
const EN_SAFEGUARDS =
  "There is no contract on the handling of personal information between Kotoba Labs and the recipients below. Each recipient handles information under its own privacy policy.";

const JA_TABLE_HEADERS = ["送り先", "プライバシーポリシー", "配信の委託先"] as const;
const EN_TABLE_HEADERS = ["Recipient", "Privacy policy", "Delivery provider"] as const;

const PPC_US_FEDERAL_URL = "https://www.ppc.go.jp/files/pdf/USA_report.pdf";
const PPC_US_CALIFORNIA_URL = "https://www.ppc.go.jp/files/pdf/california_report.pdf";
const PPC_US_NEW_YORK_URL = "https://www.ppc.go.jp/files/pdf/newyork_report.pdf";
const PPC_SINGAPORE_URL = "https://www.ppc.go.jp/files/pdf/singapore_report.pdf";
const PPC_FULL_LIST_URL = "https://www.ppc.go.jp/personalinfo/legal/kaiseihogohou/#gaikoku";
const PPC_UK_NOTICE_URL = "https://www.ppc.go.jp/files/pdf/kokuji_1.pdf";
const PPC_UK_FRAMEWORK_URL = "https://www.ppc.go.jp/enforcement/cooperation/cooperation/sougoninshou/";
const PPC_UK_REVIEW_URL = "https://www.ppc.go.jp/files/pdf/20230322_review_report.pdf";

function govBase(updatedAt: string) {
  return {
    repositoryAnchorId: REPOSITORY_ANCHOR_ID,
    canonicalTargetId: CANONICAL_TARGET_ID,
    ontologyVerificationState: ONTOLOGY_VERIFICATION_STATE,
    validationDigest: "",
    executionMode: "VALIDATE_ONLY",
    egressPermitted: false,
    governanceStatus: "admitted",
    createdAt: BASE_PUBLISHED_AT,
    updatedAt,
  };
}

export const DISCLOSURE_APPS: readonly AppIdentifier.Props[] = [
  {
    entityId: "app:network.awai.itonami.market",
    packageName: "network.awai.itonami.market",
    appName: "営 市場情報",
    releaseId: "itonami-market-android",
    isValidPackage: true,
    ...govBase(BASE_PUBLISHED_AT),
  },
  {
    entityId: "app:network.awai.itonami.marketweb",
    packageName: "network.awai.itonami.marketweb",
    appName: "暗号資産市場",
    releaseId: "network.awai.itonami.marketweb",
    isValidPackage: true,
    ...govBase(BASE_PUBLISHED_AT),
  },
  {
    entityId: "app:network.awai.murakumo.net",
    packageName: "network.awai.murakumo.net",
    appName: "Murakumo Net",
    releaseId: "network.awai.murakumo.net",
    isValidPackage: true,
    ...govBase(BASE_PUBLISHED_AT),
  },
  {
    entityId: "app:network.itonami.koukokuscout",
    packageName: "network.itonami.koukokuscout",
    appName: "Koukoku Scout",
    releaseId: "network.itonami.koukokuscout",
    isValidPackage: true,
    ...govBase(BASE_PUBLISHED_AT),
  },
  {
    entityId: "app:network.itonami.kumade",
    packageName: "network.itonami.kumade",
    appName: "Kumade",
    releaseId: "network.itonami.kumade",
    isValidPackage: true,
    ...govBase(KUMADE_AWAI_LLC_UPDATED_AT),
  },
  {
    entityId: "app:network.itonami.registry",
    packageName: "network.itonami.registry",
    appName: "登記",
    releaseId: "network.itonami.registry",
    isValidPackage: true,
    ...govBase(BASE_PUBLISHED_AT),
  },
];

export const DATA_TRANSFER_REGIMES: readonly DataTransferRegime.Props[] = [
  {
    entityId: "regime:us",
    countryCode: "us",
    regimeName: "United States of America (Federal / California / New York survey reports)",
    regulatoryBody: "Personal Information Protection Commission of Japan (PPC)",
    registeredAt: BASE_PUBLISHED_AT,
    ...govBase(BASE_PUBLISHED_AT),
  },
  {
    entityId: "regime:sg",
    countryCode: "sg",
    regimeName: "Republic of Singapore (PPC survey report)",
    regulatoryBody: "Personal Information Protection Commission of Japan (PPC)",
    registeredAt: BASE_PUBLISHED_AT,
    ...govBase(BASE_PUBLISHED_AT),
  },
  {
    entityId: "regime:gb",
    countryCode: "gb",
    regimeName: "United Kingdom (APPI Article 28 equivalent designation; Notice No. 5 of 2019)",
    regulatoryBody: "Personal Information Protection Commission of Japan (PPC)",
    registeredAt: BASE_PUBLISHED_AT,
    ...govBase(BASE_PUBLISHED_AT),
  },
];

const marketForeignInfo: ForeignInfoBilingualDocument = {
  kind: "foreign-info-bilingual",
  lang: "ja",
  title: "営 市場情報 — 送り先の国の情報（外国にある送り先）",
  styleCss: BILINGUAL_FOREIGN_INFO_STYLE,
  appDisplayName: "営 市場情報",
  heading: "送り先の国の情報",
  headerParagraphs: [JA_HEADER_P1, JA_HEADER_P2, JA_WITHDRAW_BOTTOM],
  englishIntroHeading: EN_INTRO_HEADING,
  englishIntroParagraphs: [EN_INTRO_P1, EN_INTRO_P2, EN_WITHDRAW_BOTTOM],
  sections: [
    {
      id: "us",
      lang: "ja",
      heading: "アメリカ合衆国",
      countryLabel: "国名",
      countryValue: "アメリカ合衆国。",
      rulesLabel: "その国の制度",
      rulesSummary:
        "個人情報保護委員会の「外国における個人情報の保護に関する制度等の調査」の報告がある。連邦の報告と、カリフォルニア州の報告が中心になる。",
      referenceLinks: [
        { labelPrefix: "連邦: ", href: PPC_US_FEDERAL_URL, linkText: "USA_report.pdf" },
        { labelPrefix: "カリフォルニア州: ", href: PPC_US_CALIFORNIA_URL, linkText: "california_report.pdf" },
        {
          labelPrefix: "報告の一覧: ",
          href: PPC_FULL_LIST_URL,
          linkText: "外国における個人情報の保護に関する制度等の調査",
        },
      ],
      safeguardsLabel: "送り先の措置",
      safeguardsSummary: JA_SAFEGUARDS,
      tableHeaders: JA_TABLE_HEADERS,
      recipients: [
        {
          recipient: "GitHub, Inc.（カリフォルニア州）",
          privacyPolicyHref:
            "https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement",
          privacyPolicyLabel: "General Privacy Statement",
          deliveryProvider:
            "配信には、GitHub が使う CDN（コンテンツ配信網）の事業者が関わることがあり、IP アドレスが伝わります。GitHub の委託先の一覧（GitHub Subprocessors）には、コンテンツ配信の事業者として Cloudflare と Fastly（どちらも米国）が載っています。",
        },
      ],
      notes: [
        [
          {
            kind: "text",
            text: "GitHub について: プライバシーステートメントは、EEA と英国の利用者について GitHub B.V.（オランダ）も管理者としている。利用規約の相手方は GitHub, Inc. である。委託先の一覧: ",
          },
          {
            kind: "link",
            href: "https://docs.github.com/en/site-policy/privacy-policies/github-subprocessors",
            label: "GitHub Subprocessors",
          },
          { kind: "text", text: "。" },
        ],
      ],
    },
    {
      id: "us-en",
      lang: "en",
      heading: "United States of America",
      countryLabel: "Country",
      countryValue: "United States of America.",
      rulesLabel: "That country's rules",
      rulesSummary:
        "The Personal Information Protection Commission publishes survey reports on foreign data protection systems. The federal report and the California report apply.",
      referenceLinks: [
        { labelPrefix: "Federal: ", href: PPC_US_FEDERAL_URL, linkText: "USA_report.pdf" },
        { labelPrefix: "California: ", href: PPC_US_CALIFORNIA_URL, linkText: "california_report.pdf" },
        {
          labelPrefix: "Full list: ",
          href: PPC_FULL_LIST_URL,
          linkText: "Survey on data protection systems in foreign countries",
        },
      ],
      safeguardsLabel: "Safeguards at the recipients",
      safeguardsSummary: EN_SAFEGUARDS,
      tableHeaders: EN_TABLE_HEADERS,
      recipients: [
        {
          recipient: "GitHub, Inc. (California)",
          privacyPolicyHref:
            "https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement",
          privacyPolicyLabel: "General Privacy Statement",
          deliveryProvider:
            "Delivery may involve the CDN (content delivery network) providers GitHub uses, and your IP address reaches them. GitHub's list of subprocessors (GitHub Subprocessors) names Cloudflare and Fastly (both United States) as content delivery services.",
        },
      ],
      notes: [
        [
          {
            kind: "text",
            text: "On GitHub: its privacy statement also names GitHub B.V. (Netherlands) as a controller for EEA and UK users. The counterparty of its terms of service is GitHub, Inc. List of subprocessors: ",
          },
          {
            kind: "link",
            href: "https://docs.github.com/en/site-policy/privacy-policies/github-subprocessors",
            label: "GitHub Subprocessors",
          },
          { kind: "text", text: "." },
        ],
      ],
    },
  ],
  footerHint: "2026-11-22 時点。As of 2026-11-22.",
};

const marketwebForeignInfo: ForeignInfoBilingualDocument = {
  kind: "foreign-info-bilingual",
  lang: "ja",
  title: "暗号資産市場 — 送り先の国の情報（外国にある送り先）",
  styleCss: BILINGUAL_FOREIGN_INFO_STYLE,
  appDisplayName: "暗号資産市場",
  heading: "送り先の国の情報",
  headerParagraphs: [JA_HEADER_P1, JA_HEADER_P2, JA_WITHDRAW_BOTTOM],
  englishIntroHeading: EN_INTRO_HEADING,
  englishIntroParagraphs: [EN_INTRO_P1, EN_INTRO_P2, EN_WITHDRAW_BOTTOM],
  sections: [
    {
      id: "sg",
      lang: "ja",
      heading: "シンガポール",
      countryLabel: "国名",
      countryValue: "シンガポール共和国。",
      rulesLabel: "その国の制度",
      rulesSummary:
        "個人情報保護委員会の「外国における個人情報の保護に関する制度等の調査」の報告がある。",
      referenceLinks: [
        { labelPrefix: "シンガポール: ", href: PPC_SINGAPORE_URL, linkText: "singapore_report.pdf" },
        {
          labelPrefix: "報告の一覧: ",
          href: PPC_FULL_LIST_URL,
          linkText: "外国における個人情報の保護に関する制度等の調査",
        },
      ],
      safeguardsLabel: "送り先の措置",
      safeguardsSummary: JA_SAFEGUARDS,
      tableHeaders: JA_TABLE_HEADERS,
      recipients: [
        {
          recipient: "Gecko Labs Pte. Ltd.（シンガポール。CoinGecko の運営者）",
          privacyPolicyHref: "https://www.coingecko.com/en/privacy",
          privacyPolicyLabel: "Privacy Policy",
          deliveryProvider: "Cloudflare, Inc.（api.coingecko.com の応答で観測）",
        },
      ],
      notes: [],
    },
    {
      id: "sg-en",
      lang: "en",
      heading: "Republic of Singapore",
      countryLabel: "Country",
      countryValue: "Republic of Singapore.",
      rulesLabel: "That country's rules",
      rulesSummary:
        "The Personal Information Protection Commission publishes a survey report on Singapore's data protection system.",
      referenceLinks: [
        { labelPrefix: "Singapore: ", href: PPC_SINGAPORE_URL, linkText: "singapore_report.pdf" },
        {
          labelPrefix: "Full list: ",
          href: PPC_FULL_LIST_URL,
          linkText: "Survey on data protection systems in foreign countries",
        },
      ],
      safeguardsLabel: "Safeguards at the recipients",
      safeguardsSummary: EN_SAFEGUARDS,
      tableHeaders: EN_TABLE_HEADERS,
      recipients: [
        {
          recipient: "Gecko Labs Pte. Ltd. (Singapore; operator of CoinGecko)",
          privacyPolicyHref: "https://www.coingecko.com/en/privacy",
          privacyPolicyLabel: "Privacy Policy",
          deliveryProvider: "Cloudflare, Inc. (observed in api.coingecko.com responses)",
        },
      ],
      notes: [],
    },
  ],
  footerHint: "2026-11-22 時点。As of 2026-11-22.",
};

const murakumoForeignInfo: ForeignInfoBilingualDocument = {
  kind: "foreign-info-bilingual",
  lang: "ja",
  title: "Murakumo Net — 送り先の国の情報（外国にある送り先）",
  styleCss: BILINGUAL_FOREIGN_INFO_STYLE,
  appDisplayName: "Murakumo Net",
  heading: "送り先の国の情報",
  headerParagraphs: [JA_HEADER_P1, JA_HEADER_P2, JA_WITHDRAW_APP],
  englishIntroHeading: EN_INTRO_HEADING,
  englishIntroParagraphs: [EN_INTRO_P1, EN_INTRO_P2, EN_WITHDRAW_APP],
  sections: [
    {
      id: "us",
      lang: "ja",
      heading: "アメリカ合衆国",
      countryLabel: "国名",
      countryValue: "アメリカ合衆国。",
      rulesLabel: "その国の制度",
      rulesSummary:
        "個人情報保護委員会の「外国における個人情報の保護に関する制度等の調査」の報告がある。連邦の報告が中心になる。ニューヨーク州の報告もある（Hugging Face の利用規約の準拠法はニューヨーク州法）。",
      referenceLinks: [
        { labelPrefix: "連邦: ", href: PPC_US_FEDERAL_URL, linkText: "USA_report.pdf" },
        { labelPrefix: "ニューヨーク州: ", href: PPC_US_NEW_YORK_URL, linkText: "newyork_report.pdf" },
        {
          labelPrefix: "報告の一覧: ",
          href: PPC_FULL_LIST_URL,
          linkText: "外国における個人情報の保護に関する制度等の調査",
        },
      ],
      safeguardsLabel: "送り先の措置",
      safeguardsSummary: JA_SAFEGUARDS,
      tableHeaders: JA_TABLE_HEADERS,
      recipients: [
        {
          recipient: "Hugging Face, Inc.（米国。準拠法はニューヨーク州法）",
          privacyPolicyHref: "https://huggingface.co/privacy",
          privacyPolicyLabel: "Privacy Policy",
          deliveryProvider: "Amazon Web Services, Inc.（配信は CloudFront。us.aws.cdn.hf.co を使う）",
        },
      ],
      notes: [],
    },
    {
      id: "us-en",
      lang: "en",
      heading: "United States of America",
      countryLabel: "Country",
      countryValue: "United States of America.",
      rulesLabel: "That country's rules",
      rulesSummary:
        "The Personal Information Protection Commission publishes survey reports on foreign data protection systems. The federal report applies. A New York report is also available (Hugging Face's terms are governed by New York law).",
      referenceLinks: [
        { labelPrefix: "Federal: ", href: PPC_US_FEDERAL_URL, linkText: "USA_report.pdf" },
        { labelPrefix: "New York: ", href: PPC_US_NEW_YORK_URL, linkText: "newyork_report.pdf" },
        {
          labelPrefix: "Full list: ",
          href: PPC_FULL_LIST_URL,
          linkText: "Survey on data protection systems in foreign countries",
        },
      ],
      safeguardsLabel: "Safeguards at the recipients",
      safeguardsSummary: EN_SAFEGUARDS,
      tableHeaders: EN_TABLE_HEADERS,
      recipients: [
        {
          recipient: "Hugging Face, Inc. (USA; governed by New York law)",
          privacyPolicyHref: "https://huggingface.co/privacy",
          privacyPolicyLabel: "Privacy Policy",
          deliveryProvider: "Amazon Web Services, Inc. (delivery via CloudFront; uses us.aws.cdn.hf.co)",
        },
      ],
      notes: [],
    },
  ],
  footerHint: "2026-11-22 時点。As of 2026-11-22.",
};

const koukokuScoutForeignInfo: ForeignInfoCompactJaDocument = {
  kind: "foreign-info-compact-ja",
  lang: "ja",
  title: "Koukoku Scout — 送り先の国の情報（外国にある送り先）",
  styleCss: COMPACT_FOREIGN_INFO_STYLE,
  appDisplayName: "Koukoku Scout",
  heading: "送り先の国の情報",
  headerParagraph:
    "Koukoku Scout が日本の外にある送り先へ情報を送るときの、送り先の国の個人情報の保護に関する制度と、送り先が講じている措置です（個人情報の保護に関する法律施行規則 17 条 2 項）。",
  sections: [
    {
      id: "us",
      heading: "アメリカ合衆国",
      lead: "送り先: GitHub, Inc.（adnetwork-scout-export。公開された広告主の一覧を raw.githubusercontent.com から読むとき）。送る情報は、端末の IP アドレス、送信の時刻、ブラウザの種類と版です。",
      subsections: [
        {
          heading: "この国の制度",
          body: [
            {
              kind: "text",
              text: "アメリカ合衆国には、連邦の包括的な個人情報の保護に関する法令はなく、州法と、分野ごとの連邦法があります。個人情報保護委員会の調査: ",
            },
            {
              kind: "link",
              href: PPC_US_FEDERAL_URL,
              label: "アメリカ合衆国（連邦）",
            },
            { kind: "text", text: "。" },
          ],
        },
        {
          heading: "送り先が講じている措置",
          body: [
            {
              kind: "text",
              text: "Kotoba Labs と送り先の間に、個人情報の取扱いに関する契約はありません。送り先は、そのプライバシーポリシーに従って取り扱います。",
            },
          ],
          items: [
            [
              { kind: "text", text: "GitHub, Inc.: " },
              {
                kind: "link",
                href: "https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement",
                label: "プライバシーポリシー（GitHub General Privacy Statement）",
              },
            ],
            [
              {
                kind: "text",
                text: "EEA・英国の利用者については GitHub B.V. も管理者とされています。",
              },
            ],
          ],
        },
      ],
    },
  ],
  footerHint:
    "2026-11-22 時点。Koukoku Scout が送るのは、利用者が操作したときの 1 回だけです。この app は許可を保存しません。送るたびに確認します。",
};

const kumadeForeignInfo: ForeignInfoBilingualDocument = {
  kind: "foreign-info-bilingual",
  lang: "ja",
  title: "Kumade — 送り先の国の情報（外国にある送り先）",
  styleCss: BILINGUAL_FOREIGN_INFO_STYLE,
  appDisplayName: "Kumade",
  heading: "送り先の国の情報",
  headerParagraphs: [JA_HEADER_P1, JA_HEADER_P2, JA_WITHDRAW_APP],
  englishIntroHeading: EN_INTRO_HEADING,
  englishIntroParagraphs: [EN_INTRO_P1, EN_INTRO_P2, EN_WITHDRAW_APP],
  sections: [
    {
      id: "us",
      lang: "ja",
      heading: "アメリカ合衆国",
      countryLabel: "国名",
      countryValue: "アメリカ合衆国。",
      rulesLabel: "その国の制度",
      rulesSummary:
        "個人情報保護委員会の「外国における個人情報の保護に関する制度等の調査」の報告がある。連邦の報告と、カリフォルニア州の報告が中心になる。ニューヨーク州の報告もある（Hugging Face の利用規約の準拠法はニューヨーク州法）。",
      referenceLinks: [
        { labelPrefix: "連邦: ", href: PPC_US_FEDERAL_URL, linkText: "USA_report.pdf" },
        { labelPrefix: "カリフォルニア州: ", href: PPC_US_CALIFORNIA_URL, linkText: "california_report.pdf" },
        { labelPrefix: "ニューヨーク州: ", href: PPC_US_NEW_YORK_URL, linkText: "newyork_report.pdf" },
        {
          labelPrefix: "報告の一覧: ",
          href: PPC_FULL_LIST_URL,
          linkText: "外国における個人情報の保護に関する制度等の調査",
        },
      ],
      safeguardsLabel: "送り先の措置",
      safeguardsSummary: JA_SAFEGUARDS,
      tableHeaders: JA_TABLE_HEADERS,
      recipients: [
        {
          recipient: "Common Crawl Foundation（カリフォルニア州）",
          privacyPolicyHref: "https://commoncrawl.org/privacy-policy",
          privacyPolicyLabel: "Privacy Policy",
          deliveryProvider:
            "Amazon Web Services, Inc.（同社のポリシーに「data repositories are hosted by Amazon Web Services」とある）",
        },
        {
          recipient: "Hugging Face, Inc.（米国。準拠法はニューヨーク州法）",
          privacyPolicyHref: "https://huggingface.co/privacy",
          privacyPolicyLabel: "Privacy Policy",
          deliveryProvider:
            "Amazon Web Services, Inc.（配信は CloudFront。us.aws.cdn.hf.co を使う）",
        },
        {
          recipient: "AWAI Network LLC（米国デラウェア州。yataverse.com、api.murakumo.cloud の運営者）",
          privacyPolicyHref: "https://murakumo.cloud/legal-privacy",
          privacyPolicyLabel: "Murakumo Privacy Policy",
          privacyPolicySuffix:
            "（murakumo.cloud / api.murakumo.cloud 向け。yataverse.com 個別のプライバシーポリシー URL は未公開）",
          deliveryProvider:
            "Cloudflare, Inc.（murakumo.cloud のポリシーに公開ゲートウェイとネットワークの提供とあり、api.murakumo.cloud と yataverse.com の応答でも観測。murakumo.cloud の主な計算基盤は日本のノードを含む Murakumo fleet で、モデルと経路の設定によっては Hugging Face、Modal、OpenRouter 経由の外部提供者が処理する場合があるとポリシーに記載。yataverse.com の個別の委託先一覧は未公開）",
        },
      ],
      notes: [],
    },
    {
      id: "us-en",
      lang: "en",
      heading: "United States of America",
      countryLabel: "Country",
      countryValue: "United States of America.",
      rulesLabel: "That country's rules",
      rulesSummary:
        "The Personal Information Protection Commission publishes survey reports on foreign data protection systems. The federal report and the California report apply. A New York report is also available (Hugging Face's terms are governed by New York law).",
      referenceLinks: [
        { labelPrefix: "Federal: ", href: PPC_US_FEDERAL_URL, linkText: "USA_report.pdf" },
        { labelPrefix: "California: ", href: PPC_US_CALIFORNIA_URL, linkText: "california_report.pdf" },
        { labelPrefix: "New York: ", href: PPC_US_NEW_YORK_URL, linkText: "newyork_report.pdf" },
        {
          labelPrefix: "Full list: ",
          href: PPC_FULL_LIST_URL,
          linkText: "Survey on data protection systems in foreign countries",
        },
      ],
      safeguardsLabel: "Safeguards at the recipients",
      safeguardsSummary: EN_SAFEGUARDS,
      tableHeaders: EN_TABLE_HEADERS,
      recipients: [
        {
          recipient: "Common Crawl Foundation (California)",
          privacyPolicyHref: "https://commoncrawl.org/privacy-policy",
          privacyPolicyLabel: "Privacy Policy",
          deliveryProvider:
            'Amazon Web Services, Inc. (its policy states "data repositories are hosted by Amazon Web Services")',
        },
        {
          recipient: "Hugging Face, Inc. (USA; governed by New York law)",
          privacyPolicyHref: "https://huggingface.co/privacy",
          privacyPolicyLabel: "Privacy Policy",
          deliveryProvider:
            "Amazon Web Services, Inc. (delivery via CloudFront; uses us.aws.cdn.hf.co)",
        },
        {
          recipient: "AWAI Network LLC (Delaware, USA; operator of yataverse.com and api.murakumo.cloud)",
          privacyPolicyHref: "https://murakumo.cloud/legal-privacy",
          privacyPolicyLabel: "Murakumo Privacy Policy",
          privacyPolicySuffix:
            " (for murakumo.cloud / api.murakumo.cloud; no separate privacy policy URL is published for yataverse.com)",
          deliveryProvider:
            "Cloudflare, Inc. (stated in the murakumo.cloud policy as providing the public gateway and network services, and observed in api.murakumo.cloud and yataverse.com responses; the murakumo.cloud policy states primary compute is the Murakumo fleet including nodes in Japan, and depending on model and route, Hugging Face, Modal, or external providers via OpenRouter may process inputs; no separate subprocessor list is published for yataverse.com)",
        },
      ],
      notes: [],
    },
    {
      id: "gb",
      lang: "ja",
      heading: "英国",
      countryLabel: "国名",
      countryValue: "英国（グレートブリテン及び北アイルランド連合王国）。",
      rulesLabel: "その国の制度",
      rulesSummary:
        "英国は、個人情報保護法 28 条の「我が国と同等の水準にあると認められる個人情報の保護に関する制度を有している外国」に指定されている。EU 離脱後も指定は続いている。2023 年 3 月 22 日の第 237 回委員会で、指定の継続を決めた。国別の調査報告はない。",
      referenceLinks: [
        {
          labelPrefix: "指定の根拠: ",
          href: PPC_UK_NOTICE_URL,
          linkText: "平成 31 年個人情報保護委員会告示第 5 号",
        },
        {
          labelPrefix: "日英の枠組み: ",
          href: PPC_UK_FRAMEWORK_URL,
          linkText: "日 EU 間・日英間のデータ越境移転について",
        },
        {
          labelPrefix: "見直しの報告（第 237 回）: ",
          href: PPC_UK_REVIEW_URL,
          linkText: "EU 及び英国の指定の見直しに関する報告書",
        },
      ],
      safeguardsLabel: "送り先の措置",
      safeguardsSummary: JA_SAFEGUARDS,
      tableHeaders: JA_TABLE_HEADERS,
      recipients: [
        {
          recipient: "Volentio JSD Limited（イングランド及びウェールズで登記。jsDelivr の運営者）",
          privacyPolicyHref: "https://www.jsdelivr.com/terms/privacy-policy",
          privacyPolicyLabel: "Privacy Policy",
          deliveryProvider:
            "Cloudflare, Inc.、Fastly ほか（同社の Sub-Processors に載る。Gcore、Bunny を含む）",
        },
      ],
      notes: [
        [
          {
            kind: "text",
            text: "旧 URL（https://www.jsdelivr.com/terms/privacy-policy-jsdelivr-net）は新しい URL に転送される（301）。上の表は転送先の URL を使う。",
          },
        ],
        [
          {
            kind: "text",
            text: "委託先の CDN は米国の会社を含む。米国の制度は、「アメリカ合衆国」の節を見る。",
          },
        ],
      ],
    },
    {
      id: "gb-en",
      lang: "en",
      heading: "United Kingdom",
      countryLabel: "Country",
      countryValue: "United Kingdom of Great Britain and Northern Ireland.",
      rulesLabel: "That country's rules",
      rulesSummary:
        "The UK is designated under Article 28 of the Act as a foreign country with an equivalent level of data protection. The designation continues after Brexit. The 237th Commission meeting (22 March 2023) decided to continue it. There is no country survey report for the UK.",
      referenceLinks: [
        {
          labelPrefix: "Basis of designation: ",
          href: PPC_UK_NOTICE_URL,
          linkText: "PPC Public Notice No. 5 of 2019",
          labelSuffix: " (Japanese only)",
        },
        {
          labelPrefix: "Japan-UK framework: ",
          href: PPC_UK_FRAMEWORK_URL,
          linkText: "Cross-border data transfers between Japan and the EU / UK",
          labelSuffix: " (Japanese only)",
        },
        {
          labelPrefix: "Review report (237th meeting): ",
          href: PPC_UK_REVIEW_URL,
          linkText: "Report on the review of the EU and UK designations",
          labelSuffix: " (Japanese only)",
        },
      ],
      safeguardsLabel: "Safeguards at the recipients",
      safeguardsSummary: EN_SAFEGUARDS,
      tableHeaders: EN_TABLE_HEADERS,
      recipients: [
        {
          recipient: "Volentio JSD Limited (registered in England and Wales; operator of jsDelivr)",
          privacyPolicyHref: "https://www.jsdelivr.com/terms/privacy-policy",
          privacyPolicyLabel: "Privacy Policy",
          deliveryProvider:
            "Cloudflare, Inc., Fastly, and others listed in its Sub-Processors (including Gcore and Bunny)",
        },
      ],
      notes: [
        [
          {
            kind: "text",
            text: "The old URL (https://www.jsdelivr.com/terms/privacy-policy-jsdelivr-net) redirects (301) to the URL in the table above.",
          },
        ],
        [
          {
            kind: "text",
            text: 'Its CDN providers include US companies. For US rules, see the "United States" section.',
          },
        ],
      ],
    },
  ],
  footerHint:
    "2026-11-22 時点。AWAI Network LLC の記載は 2027-01-01 に追加しました。As of 2026-11-22. AWAI Network LLC entry added on 2027-01-01.",
};

const kumadeSending: SendingDocument = {
  kind: "sending",
  lang: "ja",
  title: "Kumade — 外部への送信の公表",
  titleBeforeCsp: true,
  styleCss: SENDING_PAGE_STYLE,
  appDisplayName: "Kumade",
  heading: "外部への送信の公表",
  audienceId: "audience",
  audience: [
    { kind: "strong", text: "日本の利用者向け" },
    { kind: "text", text: "の公表です。" },
  ],
  introParagraph:
    "Kumade が、利用者の端末から外部へ送る情報と、その送り先です。どの送信も、送る前に確認の画面を出し、利用者が許可したときだけ、その 1 回を送ります。許可は Kumade の 設定 › 許可した送信 から、いつでも取り消せます。取り消す前に送ったものには影響しません。",
  headerLinks: [
    { href: "./foreign-info.html", label: "送り先の国の情報" },
    { href: "https://itonami-kumade.pages.dev/", label: "Kumade を開く" },
  ],
  recipientsSectionId: "recipients",
  recipientsHeading: "送り先",
  tableHeaders: ["送り先", "国", "送る情報", "目的", "回数", "撤回先"],
  recipients: [
    {
      id: "commoncrawl-index",
      recipient: [
        { kind: "text", text: "Common Crawl Foundation（" },
        { kind: "link", href: "https://commoncrawl.org/privacy-policy", label: "プライバシーポリシー" },
        { kind: "text", text: "）" },
      ],
      countryHref: "./foreign-info.html#us",
      countryLabel: "アメリカ合衆国",
      dataSent: "調べる URL、調べる collection の名前、端末の IP アドレス、送信の時刻、ブラウザの種類と版",
      purpose: "指定した URL の過去の保存記録を Common Crawl で調べるため",
      frequency: "1 回ごとに確認（送る前に毎回確認の画面を出し、許可したときだけ、その 1 回を送る）",
      withdrawalTarget: "Kumade の 設定 › 許可した送信",
    },
    {
      id: "commoncrawl-data",
      recipient: [
        { kind: "text", text: "Common Crawl Foundation（" },
        { kind: "link", href: "https://commoncrawl.org/privacy-policy", label: "プライバシーポリシー" },
        { kind: "text", text: "）" },
      ],
      countryHref: "./foreign-info.html#us",
      countryLabel: "アメリカ合衆国",
      dataSent: "取り出す記録の位置（ファイルとバイトの範囲）、端末の IP アドレス、送信の時刻、ブラウザの種類と版",
      purpose: "Common Crawl の保存記録から、指定したページを取り出すため",
      frequency: "1 回ごとに確認（送る前に毎回確認の画面を出し、許可したときだけ、その 1 回を送る）",
      withdrawalTarget: "Kumade の 設定 › 許可した送信",
    },
    {
      id: "yataverse",
      recipient: [{ kind: "text", text: "AWAI Network LLC（yataverse.com）" }],
      countryHref: "./foreign-info.html#us",
      countryLabel: "アメリカ合衆国",
      dataSent: "取得するファイルの識別子（CID）、端末の IP アドレス、送信の時刻、ブラウザの種類と版",
      purpose: "共有された索引ファイルを yataverse.com から取得するため",
      frequency: "1 回ごとに確認（送る前に毎回確認の画面を出し、許可したときだけ、その 1 回を送る）",
      withdrawalTarget: "Kumade の 設定 › 許可した送信",
    },
    {
      id: "murakumo-inference",
      recipient: [
        { kind: "text", text: "AWAI Network LLC（api.murakumo.cloud、" },
        { kind: "link", href: "https://murakumo.cloud/legal-privacy", label: "プライバシーポリシー" },
        { kind: "text", text: "）" },
      ],
      countryHref: "./foreign-info.html#us",
      countryLabel: "アメリカ合衆国",
      dataSent:
        "利用者が選んだ本文や検索語・候補の抜粋（構造化抽出・検索語展開・並べ替えに使う入力。個人情報の送信は不要・非意図）、端末の IP アドレス、送信の時刻、ブラウザの種類と版",
      purpose:
        "利用者が任意で選んだ本文からの構造化抽出、検索語の展開、または検索結果の並べ替え（rerank）を api.murakumo.cloud（Murakumo 推論）で行うため",
      frequency: "1 回ごとに確認（任意機能。送る前に毎回確認の画面を出し、許可したときだけ、その 1 回を送る）",
      withdrawalTarget: "Kumade の 設定 › 許可した送信",
    },
    {
      id: "huggingface-model",
      recipient: [
        { kind: "text", text: "Hugging Face, Inc.（" },
        { kind: "link", href: "https://huggingface.co/privacy", label: "プライバシーポリシー" },
        { kind: "text", text: "）" },
      ],
      countryHref: "./foreign-info.html#us",
      countryLabel: "アメリカ合衆国",
      dataSent: "取得するモデルのファイルの名前、端末の IP アドレス、送信の時刻、ブラウザの種類と版",
      purpose: "端末内で使う AI モデルを Hugging Face から取得するため",
      frequency: "1 回ごとに確認（送る前に毎回確認の画面を出し、許可したときだけ、その 1 回を送る）",
      withdrawalTarget: "Kumade の 設定 › 許可した送信",
    },
    {
      id: "jsdelivr-runtime",
      recipient: [
        { kind: "text", text: "Volentio JSD Limited（" },
        { kind: "link", href: "https://www.jsdelivr.com/terms/privacy-policy", label: "プライバシーポリシー" },
        { kind: "text", text: "）" },
      ],
      countryHref: "./foreign-info.html#gb",
      countryLabel: "英国",
      dataSent: "取得するファイル（AI モデルを動かす部品の wasm）、端末の IP アドレス、送信の時刻、ブラウザの種類と版",
      purpose: "端末内で AI モデルを動かす部品を jsDelivr から取得するため",
      frequency: "1 回ごとに確認（送る前に毎回確認の画面を出し、許可したときだけ、その 1 回を送る）",
      withdrawalTarget: "Kumade の 設定 › 許可した送信",
    },
  ],
  recipientHints: [
    "調べる URL に、病歴などの機微な情報を含めないでください。",
    "Murakumo 推論（api.murakumo.cloud）は任意の機能です。送信する本文や検索語に個人情報や機微な情報を含めないでください。",
  ],
  processorsSectionId: "processors",
  processorsHeading: "配信の委託先",
  processorsIntro:
    "次の事業者は、送り先の配信を受け持ち、端末の IP アドレスが伝わります。Kumade の送り先ではありません。",
  processors: [
    [
      {
        kind: "text",
        text: "Amazon Web Services（アメリカ合衆国）: Common Crawl の索引と保存記録、Hugging Face のファイルの配信。Hugging Face の配信は、アメリカ合衆国以外の国の基盤を通ることがあります。",
      },
    ],
    [
      {
        kind: "text",
        text: "Cloudflare・Fastly・Gcore などの CDN（アメリカ合衆国などの会社）: jsDelivr の配信（",
      },
      {
        kind: "link",
        href: "https://github.com/jsdelivr/jsdelivr/blob/master/Sub-Processors.md",
        label: "jsDelivr の委託先",
      },
      { kind: "text", text: "）。" },
    ],
    [
      {
        kind: "text",
        text: "Cloudflare, Inc.（アメリカ合衆国）: api.murakumo.cloud の公開ゲートウェイとネットワーク（",
      },
      {
        kind: "link",
        href: "https://murakumo.cloud/legal-privacy",
        label: "Murakumo Privacy Policy",
      },
      {
        kind: "text",
        text: " に記載。日本のノードを含む Murakumo fleet が主な計算基盤で、モデルや経路の設定により Hugging Face・Modal・OpenRouter 経由の外部提供者が処理する場合があると記載）。yataverse.com の応答でも Cloudflare を観測しています。",
      },
    ],
  ],
  notSendingSectionId: "not-sending",
  notSendingHeading: "いま送っていないもの",
  notSendingParagraph:
    "URL を指定したページの取得とクロール（capture service）は、送り先の運営者が確定していないため、宣言しておらず、送りません。",
  footerHint:
    "2026-11-22 時点。Yataverse についての記載は 2026-12-25 に直し、Murakumo 推論（api.murakumo.cloud）の記載は 2027-01-01 に追加しました。",
};

const registryForeignInfo: ForeignInfoBilingualDocument = {
  kind: "foreign-info-bilingual",
  lang: "ja",
  title: "登記 — 送り先の国の情報（外国にある送り先）",
  styleCss: BILINGUAL_FOREIGN_INFO_STYLE,
  appDisplayName: "登記",
  heading: "送り先の国の情報",
  headerParagraphs: [JA_HEADER_P1, JA_HEADER_P2, JA_WITHDRAW_BOTTOM],
  englishIntroHeading: EN_INTRO_HEADING,
  englishIntroParagraphs: [EN_INTRO_P1, EN_INTRO_P2, EN_WITHDRAW_BOTTOM],
  sections: [
    {
      id: "us",
      lang: "ja",
      heading: "アメリカ合衆国",
      countryLabel: "国名",
      countryValue: "アメリカ合衆国。",
      rulesLabel: "その国の制度",
      rulesSummary:
        "個人情報保護委員会の「外国における個人情報の保護に関する制度等の調査」の報告がある。連邦の報告と、カリフォルニア州の報告が中心になる。",
      referenceLinks: [
        { labelPrefix: "連邦: ", href: PPC_US_FEDERAL_URL, linkText: "USA_report.pdf" },
        { labelPrefix: "カリフォルニア州: ", href: PPC_US_CALIFORNIA_URL, linkText: "california_report.pdf" },
        {
          labelPrefix: "報告の一覧: ",
          href: PPC_FULL_LIST_URL,
          linkText: "外国における個人情報の保護に関する制度等の調査",
        },
      ],
      safeguardsLabel: "送り先の措置",
      safeguardsSummary: JA_SAFEGUARDS,
      tableHeaders: JA_TABLE_HEADERS,
      recipients: [
        {
          recipient: "Wikimedia Foundation, Inc.（カリフォルニア州）",
          privacyPolicyHref: "https://foundation.wikimedia.org/wiki/Policy:Privacy_policy",
          privacyPolicyLabel: "Privacy Policy",
          deliveryProvider: "外部の委託先は確かめられていない",
        },
      ],
      notes: [],
    },
    {
      id: "us-en",
      lang: "en",
      heading: "United States of America",
      countryLabel: "Country",
      countryValue: "United States of America.",
      rulesLabel: "That country's rules",
      rulesSummary:
        "The Personal Information Protection Commission publishes survey reports on foreign data protection systems. The federal report and the California report apply.",
      referenceLinks: [
        { labelPrefix: "Federal: ", href: PPC_US_FEDERAL_URL, linkText: "USA_report.pdf" },
        { labelPrefix: "California: ", href: PPC_US_CALIFORNIA_URL, linkText: "california_report.pdf" },
        {
          labelPrefix: "Full list: ",
          href: PPC_FULL_LIST_URL,
          linkText: "Survey on data protection systems in foreign countries",
        },
      ],
      safeguardsLabel: "Safeguards at the recipients",
      safeguardsSummary: EN_SAFEGUARDS,
      tableHeaders: EN_TABLE_HEADERS,
      recipients: [
        {
          recipient: "Wikimedia Foundation, Inc. (California)",
          privacyPolicyHref: "https://foundation.wikimedia.org/wiki/Policy:Privacy_policy",
          privacyPolicyLabel: "Privacy Policy",
          deliveryProvider: "No outside delivery provider confirmed",
        },
      ],
      notes: [],
    },
  ],
  footerHint: "2026-11-22 時点。As of 2026-11-22.",
};

function makePageEntry(params: {
  packageName: string;
  fileName: string;
  regimeEntityIds: readonly string[];
  anchors: readonly string[];
  publishedAt: string;
  updatedAt: string;
  document: DisclosurePageEntry["document"];
}): DisclosurePageEntry {
  const relativePath = `${params.packageName}/${params.fileName}`;
  const entityId = `page:${relativePath}`;
  return {
    entityId,
    appEntityId: `app:${params.packageName}`,
    packageName: params.packageName,
    fileName: params.fileName,
    relativePath,
    regimeEntityIds: params.regimeEntityIds,
    anchors: params.anchors,
    pageRecord: {
      entityId,
      pageUrl: `${DISCLOSURES_BASE_URL}/${relativePath}`,
      folderName: params.packageName,
      publishedAt: params.publishedAt,
      isActive: true,
      ...govBase(params.updatedAt),
    },
    document: params.document,
  };
}

export const DISCLOSURE_PAGES: readonly DisclosurePageEntry[] = [
  makePageEntry({
    packageName: "network.awai.itonami.market",
    fileName: "foreign-info.html",
    regimeEntityIds: ["regime:us"],
    anchors: ["us", "us-en"],
    publishedAt: BASE_PUBLISHED_AT,
    updatedAt: BASE_PUBLISHED_AT,
    document: marketForeignInfo,
  }),
  makePageEntry({
    packageName: "network.awai.itonami.marketweb",
    fileName: "foreign-info.html",
    regimeEntityIds: ["regime:sg"],
    anchors: ["sg", "sg-en"],
    publishedAt: BASE_PUBLISHED_AT,
    updatedAt: BASE_PUBLISHED_AT,
    document: marketwebForeignInfo,
  }),
  makePageEntry({
    packageName: "network.awai.murakumo.net",
    fileName: "foreign-info.html",
    regimeEntityIds: ["regime:us"],
    anchors: ["us", "us-en"],
    publishedAt: BASE_PUBLISHED_AT,
    updatedAt: BASE_PUBLISHED_AT,
    document: murakumoForeignInfo,
  }),
  makePageEntry({
    packageName: "network.itonami.koukokuscout",
    fileName: "foreign-info.html",
    regimeEntityIds: ["regime:us"],
    anchors: ["us"],
    publishedAt: BASE_PUBLISHED_AT,
    updatedAt: BASE_PUBLISHED_AT,
    document: koukokuScoutForeignInfo,
  }),
  makePageEntry({
    packageName: "network.itonami.kumade",
    fileName: "foreign-info.html",
    regimeEntityIds: ["regime:us", "regime:gb"],
    anchors: ["us", "us-en", "gb", "gb-en"],
    publishedAt: BASE_PUBLISHED_AT,
    updatedAt: KUMADE_AWAI_LLC_UPDATED_AT,
    document: kumadeForeignInfo,
  }),
  makePageEntry({
    packageName: "network.itonami.kumade",
    fileName: "sending.html",
    regimeEntityIds: ["regime:us", "regime:gb"],
    anchors: [
      "audience",
      "recipients",
      "commoncrawl-index",
      "commoncrawl-data",
      "yataverse",
      "murakumo-inference",
      "huggingface-model",
      "jsdelivr-runtime",
      "processors",
      "not-sending",
    ],
    publishedAt: BASE_PUBLISHED_AT,
    updatedAt: KUMADE_AWAI_LLC_UPDATED_AT,
    document: kumadeSending,
  }),
  makePageEntry({
    packageName: "network.itonami.registry",
    fileName: "foreign-info.html",
    regimeEntityIds: ["regime:us"],
    anchors: ["us", "us-en"],
    publishedAt: BASE_PUBLISHED_AT,
    updatedAt: BASE_PUBLISHED_AT,
    document: registryForeignInfo,
  }),
];

export const CONSENT_DIALOG_LINKS: readonly ConsentDialogLink.Props[] = [
  {
    entityId: "consent:network.awai.itonami.market/us",
    linkUrl: `${DISCLOSURES_BASE_URL}/network.awai.itonami.market/foreign-info.html#us`,
    dialogType: "foreign-info-url",
    activatedAt: BASE_PUBLISHED_AT,
    isActive: true,
    ...govBase(BASE_PUBLISHED_AT),
  },
  {
    entityId: "consent:network.awai.itonami.marketweb/sg",
    linkUrl: `${DISCLOSURES_BASE_URL}/network.awai.itonami.marketweb/foreign-info.html#sg`,
    dialogType: "foreign-info-url",
    activatedAt: BASE_PUBLISHED_AT,
    isActive: true,
    ...govBase(BASE_PUBLISHED_AT),
  },
  {
    entityId: "consent:network.awai.murakumo.net/us",
    linkUrl: `${DISCLOSURES_BASE_URL}/network.awai.murakumo.net/foreign-info.html#us`,
    dialogType: "foreign-info-url",
    activatedAt: BASE_PUBLISHED_AT,
    isActive: true,
    ...govBase(BASE_PUBLISHED_AT),
  },
  {
    entityId: "consent:network.itonami.koukokuscout/us",
    linkUrl: `${DISCLOSURES_BASE_URL}/network.itonami.koukokuscout/foreign-info.html#us`,
    dialogType: "foreign-info-url",
    activatedAt: BASE_PUBLISHED_AT,
    isActive: true,
    ...govBase(BASE_PUBLISHED_AT),
  },
  {
    entityId: "consent:network.itonami.kumade/us",
    linkUrl: `${DISCLOSURES_BASE_URL}/network.itonami.kumade/foreign-info.html#us`,
    dialogType: "foreign-info-url",
    activatedAt: BASE_PUBLISHED_AT,
    isActive: true,
    ...govBase(KUMADE_AWAI_LLC_UPDATED_AT),
  },
  {
    entityId: "consent:network.itonami.kumade/gb",
    linkUrl: `${DISCLOSURES_BASE_URL}/network.itonami.kumade/foreign-info.html#gb`,
    dialogType: "foreign-info-url",
    activatedAt: BASE_PUBLISHED_AT,
    isActive: true,
    ...govBase(KUMADE_YATAVERSE_UPDATED_AT),
  },
  {
    entityId: "consent:network.itonami.kumade/sending",
    linkUrl: `${DISCLOSURES_BASE_URL}/network.itonami.kumade/sending.html`,
    dialogType: "sending-disclosure-url",
    activatedAt: BASE_PUBLISHED_AT,
    isActive: true,
    ...govBase(KUMADE_AWAI_LLC_UPDATED_AT),
  },
  {
    entityId: "consent:network.itonami.registry/us",
    linkUrl: `${DISCLOSURES_BASE_URL}/network.itonami.registry/foreign-info.html#us`,
    dialogType: "foreign-info-url",
    activatedAt: BASE_PUBLISHED_AT,
    isActive: true,
    ...govBase(BASE_PUBLISHED_AT),
  },
];

function admitRecord(
  runtime: ReturnType<typeof createDomainOsdkRuntime>,
  actionApiName: ActionApiName,
  payload: Record<string, unknown>,
): Record<string, unknown> {
  const basePayload: Record<string, unknown> = {
    ...payload,
    egressPermitted: false,
    executionMode: "VALIDATE_ONLY",
    governanceStatus: "admitted",
  };
  const digest = computeValidationDigest(basePayload);
  const validatePayload = { ...basePayload, validationDigest: digest };
  const validated = runtime.executeAction(actionApiName, "VALIDATE_ONLY", validatePayload);
  if (!validated.ok) {
    throw new Error(`OSDK VALIDATE_ONLY failed for ${actionApiName}: ${validated.reason ?? "unknown"}`);
  }
  const executed = runtime.executeAction(actionApiName, "VALIDATE_AND_EXECUTE", {
    ...validatePayload,
    executionMode: "VALIDATE_AND_EXECUTE",
  });
  if (!executed.ok || !executed.record) {
    throw new Error(`OSDK VALIDATE_AND_EXECUTE failed for ${actionApiName}: ${executed.reason ?? "unknown"}`);
  }
  return executed.record;
}

export function createDisclosureOsdkCatalogRuntime(): DisclosureOsdkCatalogRuntime {
  const runtime = createDomainOsdkRuntime();
  const apps = new Map<string, AppIdentifier.Props>();
  const regimes = new Map<string, DataTransferRegime.Props>();
  const consentLinks = new Map<string, ConsentDialogLink.Props>();
  const pages = new Map<string, DisclosurePageEntry>();

  for (const app of DISCLOSURE_APPS) {
    const admitted = admitRecord(runtime, "validate-app-identifier", {
      ...app,
    }) as unknown as AppIdentifier.Props;
    apps.set(app.entityId, admitted);
  }

  for (const regime of DATA_TRANSFER_REGIMES) {
    const admitted = admitRecord(runtime, "register-data-transfer-regime", {
      ...regime,
    }) as unknown as DataTransferRegime.Props;
    regimes.set(regime.entityId, admitted);
  }

  for (const entry of DISCLOSURE_PAGES) {
    if (!apps.has(entry.appEntityId)) {
      throw new Error(`Disclosure page ${entry.entityId} references missing app ${entry.appEntityId}`);
    }
    for (const regimeId of entry.regimeEntityIds) {
      if (!regimes.has(regimeId)) {
        throw new Error(`Disclosure page ${entry.entityId} references missing regime ${regimeId}`);
      }
    }
    const admittedPage = admitRecord(runtime, "publish-disclosure-page", {
      ...entry.pageRecord,
    }) as unknown as AppDisclosurePage.Props;
    pages.set(entry.entityId, { ...entry, pageRecord: admittedPage });
  }

  for (const link of CONSENT_DIALOG_LINKS) {
    const admittedLink = admitRecord(runtime, "activate-consent-dialog-link", {
      ...link,
    }) as unknown as ConsentDialogLink.Props;
    consentLinks.set(link.entityId, admittedLink);
  }

  return {
    client: runtime.client,
    ontologyRid: runtime.ontologyRid,
    apps,
    regimes,
    consentLinks,
    pages,
    orderedPages: DISCLOSURE_PAGES.map((entry) => pages.get(entry.entityId)!),
    receiptCount: runtime.getReceipts().length,
  };
}
