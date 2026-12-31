import { Fragment } from "react";
import { DisclosureDocumentShell } from "./DisclosureDocumentShell.tsx";
import { useOsdkDisclosurePage } from "./OsdkDisclosureProvider.tsx";
import type { RichTextSegment } from "./types.mts";

function renderSegmentsInline(segments: readonly RichTextSegment[]) {
  return segments.map((segment, index) => {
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
  });
}

export interface ForeignInfoPageProps {
  readonly entityId: string;
}

export function ForeignInfoPage({ entityId }: ForeignInfoPageProps) {
  const entry = useOsdkDisclosurePage(entityId);
  const doc = entry.document;

  if (doc.kind === "foreign-info-bilingual") {
    return (
      <DisclosureDocumentShell lang={doc.lang} title={doc.title} styleCss={doc.styleCss}>
        {"\n    "}
        <header>
          <p>{doc.appDisplayName}</p>
          <h1>{doc.heading}</h1>
          {"\n      "}
          {doc.headerParagraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
          {"\n    "}
        </header>
        {"\n    "}
        <section lang="en">
          <h2>{doc.englishIntroHeading}</h2>
          {doc.englishIntroParagraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </section>
        {doc.sections.map((section) => (
          <Fragment key={section.id}>
            {"\n"}
            <section id={section.id} lang={section.lang}>
              {"\n"}
              <h2>{section.heading}</h2>
              {"\n"}
              <p>
                <strong>{section.countryLabel}</strong>
                {`: ${section.countryValue}`}
              </p>
              {"\n"}
              <p>
                <strong>{section.rulesLabel}</strong>
                {`: ${section.rulesSummary}`}
              </p>
              {"\n"}
              <ul>
                {section.referenceLinks.map((ref) => (
                  <li key={ref.href}>
                    {ref.labelPrefix}
                    <a href={ref.href}>{ref.linkText}</a>
                    {ref.labelSuffix ?? ""}
                  </li>
                ))}
              </ul>
              {"\n"}
              <p>
                <strong>{section.safeguardsLabel}</strong>
                {`: ${section.safeguardsSummary}`}
              </p>
              {"\n"}
              <table>
                <tbody>
                  <tr>
                    {section.tableHeaders.map((header) => (
                      <th key={header}>{header}</th>
                    ))}
                  </tr>
                  {section.recipients.map((row) => (
                    <tr key={row.recipient}>
                      <td>{row.recipient}</td>
                      <td>
                        <a href={row.privacyPolicyHref}>{row.privacyPolicyLabel}</a>
                        {row.privacyPolicySuffix ?? ""}
                      </td>
                      <td>{row.deliveryProvider}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {section.notes.map((note, noteIndex) => (
                <Fragment key={noteIndex}>
                  {"\n"}
                  <p>{renderSegmentsInline(note)}</p>
                </Fragment>
              ))}
              {"\n"}
            </section>
          </Fragment>
        ))}
        {"\n    "}
        <p className="hint">{doc.footerHint}</p>
        {"\n  "}
      </DisclosureDocumentShell>
    );
  }

  if (doc.kind === "foreign-info-compact-ja") {
    return (
      <DisclosureDocumentShell lang={doc.lang} title={doc.title} styleCss={doc.styleCss}>
        {"\n    "}
        <header>
          <p>{doc.appDisplayName}</p>
          <h1>{doc.heading}</h1>
          {"\n      "}
          <p>{doc.headerParagraph}</p>
          {"\n    "}
        </header>
        {doc.sections.map((section) => (
          <Fragment key={section.id}>
            {"\n\n    "}
            <section id={section.id}>
              {"\n      "}
              <h2>{section.heading}</h2>
              {"\n      "}
              <p>{section.lead}</p>
              {section.subsections.map((sub) => (
                <Fragment key={sub.heading}>
                  {"\n      "}
                  <h3>{sub.heading}</h3>
                  {"\n      "}
                  <p>{renderSegmentsInline(sub.body)}</p>
                  {sub.items && sub.items.length > 0 && (
                    <>
                      {"\n      "}
                      <ul>
                        {sub.items.map((item, itemIndex) => (
                          <Fragment key={itemIndex}>
                            {"\n        "}
                            <li>{renderSegmentsInline(item)}</li>
                          </Fragment>
                        ))}
                        {"\n      "}
                      </ul>
                    </>
                  )}
                </Fragment>
              ))}
              {"\n    "}
            </section>
          </Fragment>
        ))}
        {"\n\n    "}
        <p className="hint">{doc.footerHint}</p>
        {"\n  "}
      </DisclosureDocumentShell>
    );
  }

  throw new Error(`Expected foreign-info document for ${entityId}, got ${doc.kind}`);
}
