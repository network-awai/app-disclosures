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

export interface SendingPageProps {
  readonly entityId: string;
}

export function SendingPage({ entityId }: SendingPageProps) {
  const entry = useOsdkDisclosurePage(entityId);
  const doc = entry.document;

  if (doc.kind !== "sending") {
    throw new Error(`Expected sending document for ${entityId}, got ${doc.kind}`);
  }

  return (
    <DisclosureDocumentShell
      lang={doc.lang}
      title={doc.title}
      styleCss={doc.styleCss}
      titleBeforeCsp={doc.titleBeforeCsp}
    >
      {"\n    "}
      <header>
        <p className="eyebrow">{doc.appDisplayName}</p>
        <h1>{doc.heading}</h1>
        {"\n      "}
        <p id={doc.audienceId}>{renderSegmentsInline(doc.audience)}</p>
        {"\n      "}
        <p>{doc.introParagraph}</p>
        {"\n      "}
        <p>
          {doc.headerLinks.map((link, index) => (
            <Fragment key={link.href}>
              {index > 0 ? " · " : null}
              <a href={link.href}>{link.label}</a>
            </Fragment>
          ))}
        </p>
        {"\n    "}
      </header>
      {"\n\n    "}
      <section id={doc.recipientsSectionId}>
        {"\n      "}
        <h2>{doc.recipientsHeading}</h2>
        {"\n      "}
        <table>
          {"\n        "}
          <thead>
            <tr>
              {doc.tableHeaders.map((header) => (
                <th key={header}>{header}</th>
              ))}
            </tr>
          </thead>
          {"\n        "}
          <tbody>
            {doc.recipients.map((row) => (
              <Fragment key={row.id}>
                {"\n          "}
                <tr id={row.id}>
                  <td>{renderSegmentsInline(row.recipient)}</td>
                  <td>
                    <a href={row.countryHref}>{row.countryLabel}</a>
                  </td>
                  <td>{row.dataSent}</td>
                  <td>{row.purpose}</td>
                  <td>{row.frequency}</td>
                  <td>{row.withdrawalTarget}</td>
                </tr>
              </Fragment>
            ))}
            {"\n        "}
          </tbody>
          {"\n      "}
        </table>
        {doc.recipientHints.map((hint, index) => (
          <Fragment key={index}>
            {"\n      "}
            <p className="hint">{hint}</p>
          </Fragment>
        ))}
        {"\n    "}
      </section>
      {"\n\n    "}
      <section id={doc.processorsSectionId}>
        {"\n      "}
        <h2>{doc.processorsHeading}</h2>
        {"\n      "}
        <p>{doc.processorsIntro}</p>
        {"\n      "}
        <ul>
          {doc.processors.map((processor, index) => (
            <Fragment key={index}>
              {"\n        "}
              <li>{renderSegmentsInline(processor)}</li>
            </Fragment>
          ))}
          {"\n      "}
        </ul>
        {"\n    "}
      </section>
      {"\n\n    "}
      <section id={doc.notSendingSectionId}>
        {"\n      "}
        <h2>{doc.notSendingHeading}</h2>
        {"\n      "}
        <p>{doc.notSendingParagraph}</p>
        {"\n    "}
      </section>
      {"\n\n    "}
      <p className="hint">{doc.footerHint}</p>
      {"\n  "}
    </DisclosureDocumentShell>
  );
}
