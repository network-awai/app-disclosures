import type { ReactNode } from "react";
import { STRICT_CSP } from "./types.mts";

export interface DisclosureDocumentShellProps {
  readonly lang: "ja" | "en";
  readonly title: string;
  readonly styleCss: string;
  readonly titleBeforeCsp?: boolean;
  readonly children: ReactNode;
}

export function DisclosureDocumentShell({
  lang,
  title,
  styleCss,
  titleBeforeCsp = false,
  children,
}: DisclosureDocumentShellProps) {
  const cspMeta = <meta httpEquiv="Content-Security-Policy" content={STRICT_CSP} />;
  const titleEl = <title>{title}</title>;
  return (
    <html lang={lang}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="color-scheme" content="light dark" />
        {titleBeforeCsp ? (
          <>
            {titleEl}
            {cspMeta}
          </>
        ) : (
          <>
            {cspMeta}
            {titleEl}
          </>
        )}
        <style dangerouslySetInnerHTML={{ __html: styleCss }} />
      </head>
      <body>
        <main>{children}</main>
        {"\n"}
      </body>
    </html>
  );
}
