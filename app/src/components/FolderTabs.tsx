import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useSwipe } from './useSwipe';

export interface TabItem {
  label: string;
  count?: number;
  disabled?: boolean;
  done?: boolean;
}

/**
 * Onglets « intercalaires » : l'onglet actif se prolonge dans le panneau,
 * avec des congés arrondis inversés à sa base.
 */
export function FolderTabs({
  items,
  active,
  onChange,
  children,
}: {
  items: TabItem[];
  active: number;
  onChange: (i: number) => void;
  children: ReactNode;
}) {
  const bar = useRef<HTMLDivElement>(null);
  const page = useRef<HTMLDivElement>(null);
  const canGo = (dir: 1 | -1) => !!items[active + dir] && !items[active + dir].disabled;
  useSwipe(page, canGo, (dir) => onChange(active + dir));
  // Sens d'arrivée de la page, pour l'animer du bon côté (glissement ou appui sur un onglet).
  const [shown, setShown] = useState({ active, from: '' });
  if (shown.active !== active) setShown({ active, from: active > shown.active ? 'from-next' : 'from-prev' });
  // Sur petit écran les onglets défilent : on garde l'onglet actif visible.
  useEffect(() => {
    const el = bar.current?.children[active] as HTMLElement | undefined;
    el?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  }, [active]);
  return (
    <div className="folder">
      <div className="folder-tabs" role="tablist" ref={bar}>
        {items.map((t, i) => (
          <button
            key={t.label}
            role="tab"
            aria-selected={i === active}
            className={`folder-tab ${i === active ? 'active' : ''} ${t.done ? 'done' : ''}`}
            disabled={t.disabled}
            onClick={() => onChange(i)}
          >
            <span className="folder-tab-label">{t.label}</span>
            {t.count !== undefined && <span className="count">{t.count}</span>}
          </button>
        ))}
      </div>
      <div className={`folder-panel ${active === 0 ? 'first-active' : ''}`} role="tabpanel">
        <div key={active} ref={page} className={`folder-page ${shown.from}`}>{children}</div>
      </div>
    </div>
  );
}
