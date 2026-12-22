import { useState } from 'react';
import { exportProgress, importProgress } from '../domain/progress';
import { useStore } from '../store';
import { Button } from './Button';

/** Copier sa progression en texte, puis la coller sur un autre appareil (ou après une réinstallation). */
export function Backup() {
  const { progress, update } = useStore();
  const [mode, setMode] = useState<'repos' | 'copie' | 'restauration'>('repos');
  const [text, setText] = useState('');
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const done = Object.keys(progress.completed).length;

  const copy = async () => {
    const code = exportProgress(progress);
    setText(code);
    setMode('copie');
    try {
      await navigator.clipboard.writeText(code);
      setMsg({ ok: true, text: 'Sauvegarde copiée. Colle-la dans une note pour la garder.' });
    } catch {
      setMsg({ ok: false, text: 'Copie automatique impossible : sélectionne le texte ci-dessous et copie-le.' });
    }
  };

  const restore = () => {
    const p = importProgress(text);
    if (!p) return setMsg({ ok: false, text: "Ce texte n'est pas une sauvegarde Mathal complète. Ta progression n'a pas changé." });
    const n = Object.keys(p.completed).length;
    if (!confirm(`Remplacer la progression de cet appareil (jours faits : ${done}) par la sauvegarde (jours faits : ${n}) ?`)) return;
    update(() => p);
    setText('');
    setMode('repos');
    setMsg({ ok: true, text: `Progression restaurée. Jours faits : ${n}.` });
  };

  return (
    <section className="setting">
      <h3>Sauvegarde de la progression</h3>
      <p className="muted">Copie ta progression avant de réinstaller l'application ou pour la reprendre sur un autre appareil.</p>
      <div className="backup-actions">
        <Button onClick={copy}>Copier ma sauvegarde</Button>
        <Button variant="ghost" onClick={() => { setMode('restauration'); setText(''); setMsg(null); }}>Restaurer une sauvegarde</Button>
      </div>
      {mode !== 'repos' && (
        <textarea
          className="backup-text"
          aria-label={mode === 'copie' ? 'Ta sauvegarde' : 'Sauvegarde à restaurer'}
          placeholder="Colle ta sauvegarde ici"
          value={text}
          readOnly={mode === 'copie'}
          onFocus={(e) => mode === 'copie' && e.currentTarget.select()}
          onChange={(e) => setText(e.target.value)}
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
        />
      )}
      {mode === 'restauration' && (
        <div className="backup-actions">
          <Button disabled={!text.trim()} onClick={restore}>Restaurer</Button>
        </div>
      )}
      {msg && <p role="status" className={`backup-msg ${msg.ok ? 'ok' : 'ko'}`}>{msg.text}</p>}
    </section>
  );
}
