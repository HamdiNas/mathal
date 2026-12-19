import { useRef, type RefObject } from 'react';

// Disposition du clavier arabe standard de Windows : l'apprendre ici aide à taper ensuite sur un vrai clavier.
const ROWS = [
  ['ض', 'ص', 'ث', 'ق', 'ف', 'غ', 'ع', 'ه', 'خ', 'ح', 'ج', 'د'],
  ['ش', 'س', 'ي', 'ب', 'ل', 'ا', 'ت', 'ن', 'م', 'ك', 'ط'],
  ['ئ', 'ء', 'ؤ', 'ر', 'ى', 'ة', 'و', 'ز', 'ظ', 'ذ'],
  ['أ', 'إ', 'آ'],
];
const MARKS: { c: string; name: string }[] = [
  { c: 'َ', name: 'fatḥa' },
  { c: 'ُ', name: 'ḍamma' },
  { c: 'ِ', name: 'kasra' },
  { c: 'ً', name: 'tanwīn a' },
  { c: 'ٌ', name: 'tanwīn u' },
  { c: 'ٍ', name: 'tanwīn i' },
  { c: 'ْ', name: 'sukūn' },
  { c: 'ّ', name: 'shadda' },
];

/** Champ de saisie arabe + clavier virtuel (les lettres s'insèrent à l'emplacement du curseur). */
export function ArabicInput({
  value,
  onChange,
  onSubmit,
  disabled,
}: {
  value: string;
  onChange: (v: string) => void;
  onSubmit: () => void;
  disabled?: boolean;
}) {
  const ref = useRef<HTMLInputElement>(null);

  const insert = (txt: string) => {
    const el = ref.current;
    const start = el?.selectionStart ?? value.length;
    const end = el?.selectionEnd ?? value.length;
    const next = value.slice(0, start) + txt + value.slice(end);
    onChange(next);
    requestAnimationFrame(() => {
      el?.focus();
      el?.setSelectionRange(start + txt.length, start + txt.length);
    });
  };

  const backspace = () => {
    const el = ref.current;
    const start = el?.selectionStart ?? value.length;
    const end = el?.selectionEnd ?? value.length;
    if (start !== end) return onChange(value.slice(0, start) + value.slice(end));
    if (start === 0) return;
    // Supprime le dernier point de code (une voyelle ou une lettre).
    const before = Array.from(value.slice(0, start));
    before.pop();
    const b = before.join('');
    onChange(b + value.slice(end));
    requestAnimationFrame(() => {
      el?.focus();
      el?.setSelectionRange(b.length, b.length);
    });
  };

  return (
    <div className="ar-input">
      <input
        ref={ref as RefObject<HTMLInputElement>}
        className="ar-field"
        dir="rtl"
        lang="ar"
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && onSubmit()}
        placeholder="اُكْتُبْ هُنَا"
        autoComplete="off"
        spellCheck={false}
      />
      {!disabled && (
        <div className="kbd" dir="ltr">
          {ROWS.map((row, i) => (
            <div key={i} className="kbd-row">
              {row.map((k) => (
                <button key={k} type="button" className="key" onMouseDown={(e) => e.preventDefault()} onClick={() => insert(k)}>
                  {k}
                </button>
              ))}
            </div>
          ))}
          <div className="kbd-row">
            {MARKS.map((m) => (
              <button key={m.name} type="button" className="key mark" title={m.name} onMouseDown={(e) => e.preventDefault()} onClick={() => insert(m.c)}>
                {'◌' + m.c}
              </button>
            ))}
          </div>
          <div className="kbd-row">
            <button type="button" className="key wide" onMouseDown={(e) => e.preventDefault()} onClick={backspace}>effacer</button>
            <button type="button" className="key space" onMouseDown={(e) => e.preventDefault()} onClick={() => insert(' ')}>espace</button>
          </div>
        </div>
      )}
    </div>
  );
}
