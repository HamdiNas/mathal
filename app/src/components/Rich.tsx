import { Fragment, type ReactNode } from 'react';
import { ARABIC_RUN, VOWEL_SIGN, stripHarakat } from '../domain/arabic';
import { TERM_RE, termFor } from '../content/glossary';
import type { GlossaryTerm } from '../domain/types';

/** Terme de grammaire souligné en pointillé ; sa définition s'affiche au survol ou au focus. */
export function Term({ term, children }: { term: GlossaryTerm; children: ReactNode }) {
  return (
    <span className="term" tabIndex={0} onClick={(e) => e.currentTarget.focus()}>
      {children}
      <span className="term-tip" role="tooltip">
        <span className="term-tip-head">
          <strong>{term.term}</strong>
          <bdi className="ar-inline" dir="rtl" lang="ar">{term.ar}</bdi>
        </span>
        <span className="term-tip-fr">{withArabic(term.fr, 'fr', false)}</span>
        <span className="term-tip-def">{withArabic(term.def, 'def', false)}</span>
      </span>
    </span>
  );
}

/** Isole chaque passage arabe d'un texte (sens d'écriture, police) ; repère les termes du lexique. */
function withArabic(text: string, keyBase: string, terms = true): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  const pushLatin = (s: string, k: string) => {
    if (!terms) return out.push(s);
    let l = 0;
    for (const m of s.matchAll(TERM_RE)) {
      const i = m.index ?? 0;
      const t = termFor(m[1]);
      if (!t) continue;
      if (i > l) out.push(s.slice(l, i));
      out.push(<Term key={`${k}-t${i}`} term={t}>{m[1]}</Term>);
      l = i + m[1].length;
    }
    if (l < s.length) out.push(s.slice(l));
  };
  for (const m of text.matchAll(ARABIC_RUN)) {
    const i = m.index ?? 0;
    if (i > last) pushLatin(text.slice(last, i), `${keyBase}-${last}`);
    const signs = m[0].split(/\s+/);
    if (signs.every((s) => VOWEL_SIGN.test(s))) {
      signs.forEach((s, n) => {
        if (n) out.push(' ');
        out.push(
          <bdi key={`${keyBase}-${i}-${n}`} className="ar-inline ar-sign" dir="rtl" lang="ar">{`ـ${s}ـ`}</bdi>,
        );
      });
      last = i + m[0].length;
      continue;
    }
    out.push(
      <bdi key={`${keyBase}-${i}`} className="ar-inline" dir="rtl" lang="ar">
        {m[0]}
      </bdi>,
    );
    last = i + m[0].length;
  }
  if (last < text.length) pushLatin(text.slice(last), `${keyBase}-${last}`);
  return out;
}

/** Texte enrichi : **gras**, *italique*, arabe détecté automatiquement, termes du lexique expliqués. */
export function Rich({ text, terms = true }: { text: string; terms?: boolean }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**'))
          return <strong key={i}>{withArabic(part.slice(2, -2), `b${i}`, terms)}</strong>;
        if (part.startsWith('*') && part.endsWith('*') && part.length > 2)
          return <em key={i}>{withArabic(part.slice(1, -1), `i${i}`, terms)}</em>;
        return <Fragment key={i}>{withArabic(part, `t${i}`, terms)}</Fragment>;
      })}
    </>
  );
}

/** Bloc entièrement arabe (exemples, proverbe). */
export function ArabicBlock({
  text,
  className = '',
  harakat = true,
}: {
  text: string;
  className?: string;
  harakat?: boolean;
}) {
  return (
    <div className={`ar-block ${className}`} dir="rtl" lang="ar">
      {harakat ? text : stripHarakat(text)}
    </div>
  );
}
