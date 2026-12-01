import Link from "next/link";

export type LegalSection = { title: string; text?: string[]; list?: string[] };

// Czech typography: short prepositions and conjunctions stay with the next
// word, and numbers stay with their units.
const SHORT_WORD =
  /(^|[\s(„ ])(a|i|k|o|s|u|v|z|ve|ze|ke|se|na|do|od|za|po|pro|při|bez|nad|pod|před|přes|ale|nebo|či|že|aby|než|jak|když) (?=\S)/gi;
export function cz(text: string) {
  return text
    .replace(SHORT_WORD, "$1$2 ")
    .replace(SHORT_WORD, "$1$2 ")
    .replace(/(čl\.|odst\.|písm\.|č\.|§) (?=\S)/g, "$1 ")
    .replace(/(\d) (?=\d|měsíc|dn|den|rok|let|Kč|%)/g, "$1 ");
}

// Text in [square brackets] still has to be confirmed before publishing and
// is shown highlighted, so it can't be missed. Links are {label|url}.
export function LegalText({ children }: { children: string }) {
  return cz(children)
    .split(/(\[[^\]]+\]|\{[^|}]+\|[^}]+\})/)
    .map((part, index) => {
      if (part.startsWith("[")) return <mark key={index}>{part}</mark>;
      if (!part.startsWith("{")) return part;
      const [label, href] = part.slice(1, -1).split("|");
      return (
        <a href={href} key={index} rel="noopener noreferrer" target="_blank">
          {label}
        </a>
      );
    });
}

export function LegalPage({
  title,
  intro,
  sections = [],
  children,
}: {
  title: string;
  intro: string;
  sections?: LegalSection[];
  children?: React.ReactNode;
}) {
  return (
    <main className="legal-page">
      <Link className="legal-back" href="/">
        ← Zpět na&nbsp;web
      </Link>
      <h1 className="headline">{cz(title)}</h1>
      <p className="legal-intro">
        <LegalText>{intro}</LegalText>
      </p>
      {children}
      {sections.map((section) => (
        <section key={section.title}>
          <h2>{cz(section.title)}</h2>
          {section.text?.map((paragraph) => (
            <p key={paragraph}>
              <LegalText>{paragraph}</LegalText>
            </p>
          ))}
          {section.list ? (
            <ul>
              {section.list.map((item) => (
                <li key={item}>
                  <LegalText>{item}</LegalText>
                </li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}
    </main>
  );
}
