import { Fragment } from "react";
import { DisclosureDocumentShell } from "./DisclosureDocumentShell.tsx";
import { useOsdkDisclosureCatalog, useOsdkDisclosurePage } from "./OsdkDisclosureProvider.tsx";
import type { OtherDisclosureDocument, RichTextSegment } from "./types.mts";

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

function OtherDisclosureView({ doc }: { readonly doc: OtherDisclosureDocument }) {
  return (
    <DisclosureDocumentShell
      lang={doc.lang}
      title={doc.title}
      styleCss={doc.styleCss}
      titleBeforeCsp={doc.titleBeforeCsp}
    >
      {"\n    "}
      <header>
        <p>{doc.appDisplayName}</p>
        <h1>{doc.heading}</h1>
        {doc.headerParagraphs.map((paragraph, index) => (
          <Fragment key={index}>
            {"\n      "}
            <p>{paragraph}</p>
          </Fragment>
        ))}
        {"\n    "}
      </header>
      {doc.sections.map((section) => (
        <Fragment key={section.id}>
          {"\n    "}
          <section id={section.id} lang={section.lang}>
            {"\n      "}
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph, index) => (
              <Fragment key={index}>
                {"\n      "}
                <p>{renderSegmentsInline(paragraph)}</p>
              </Fragment>
            ))}
            {section.items && section.items.length > 0 && (
              <>
                {"\n      "}
                <ul>
                  {section.items.map((item, index) => (
                    <Fragment key={index}>
                      {"\n        "}
                      <li>{renderSegmentsInline(item)}</li>
                    </Fragment>
                  ))}
                  {"\n      "}
                </ul>
              </>
            )}
            {"\n    "}
          </section>
        </Fragment>
      ))}
      {"\n    "}
      <p className="hint">{doc.footerHint}</p>
      {"\n  "}
    </DisclosureDocumentShell>
  );
}

export type OtherDisclosurePageProps =
  | { readonly entityId: string; readonly document?: never }
  | { readonly entityId?: never; readonly document: OtherDisclosureDocument };

export function OtherDisclosurePage(props: OtherDisclosurePageProps) {
  if (props.document) {
    useOsdkDisclosureCatalog();
    return <OtherDisclosureView doc={props.document} />;
  }
  const entry = useOsdkDisclosurePage(props.entityId);
  if (entry.document.kind !== "other") {
    throw new Error(`Expected other disclosure document for ${props.entityId}, got ${entry.document.kind}`);
  }
  return <OtherDisclosureView doc={entry.document} />;
}
