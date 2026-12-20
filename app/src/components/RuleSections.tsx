import type { RuleSection } from '../domain/types';
import { ArabicBlock, Rich } from './Rich';

export function RuleSections({ sections }: { sections: RuleSection[] }) {
  return (
    <>
      {sections.map((s, i) => (
        <section key={i} className="rule-section">
          {s.heading && (
            <h3>
              <Rich text={s.heading} />
            </h3>
          )}
          {s.body.map((p, j) => (
            <p key={j}>
              <Rich text={p} />
            </p>
          ))}
          {s.table && (
            <div className="table-scroll">
            <table className="rule-table">
              <thead>
                <tr>
                  {s.table[0].map((c, k) => (
                    <th key={k}>
                      <Rich text={c} />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {s.table.slice(1).map((row, r) => (
                  <tr key={r}>
                    {row.map((c, k) => (
                      <td key={k}>
                        <Rich text={c} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            </div>
          )}
          {s.examples && (
            <ul className="examples">
              {s.examples.map((ex, k) => (
                <li key={k}>
                  <ArabicBlock text={ex.ar} className="example-ar" />
                  <div className="example-fr">
                    {ex.fr}
                    {ex.note && (
                      <span className="example-note">
                        {' '}
                        — <Rich text={ex.note} />
                      </span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </>
  );
}
