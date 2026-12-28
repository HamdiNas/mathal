import { newTermsOn } from '../content/terms';
import { Rich } from './Rich';

/** Encadré « nouveaux mots de grammaire » : affiché le jour où un terme apparaît pour la première fois. */
export function NewTerms({ day, compact = false }: { day: number; compact?: boolean }) {
  const terms = newTermsOn(day);
  if (!terms.length) return null;
  if (compact)
    return (
      <div className="new-terms compact">
        <span className="new-terms-label">Termes de grammaire vus aujourd'hui</span>
        <ul>
          {terms.map((t) => (
            <li key={t.id}>
              <strong>{t.term}</strong> <bdi className="ar-inline" dir="rtl" lang="ar">{t.ar}</bdi>
              <span className="muted"> — <Rich text={t.fr} terms={false} /></span>
            </li>
          ))}
        </ul>
      </div>
    );
  return (
    <div className="new-terms">
      <span className="new-terms-label">Nouveaux termes de grammaire</span>
      <dl>
        {terms.map((t) => (
          <div key={t.id} className="new-term">
            <dt>
              <strong>{t.term}</strong>
              <bdi className="ar-inline" dir="rtl" lang="ar">{t.ar}</bdi>
              <span className="muted"><Rich text={t.fr} terms={false} /></span>
            </dt>
            <dd><Rich text={t.def} terms={false} /></dd>
          </div>
        ))}
      </dl>
      <p className="new-terms-hint">Partout dans l'application, les termes <span className="term-demo">soulignés en pointillé</span> s'expliquent au survol.</p>
    </div>
  );
}
