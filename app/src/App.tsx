import { useEffect, useState } from 'react';
import { remindIfDue } from './desktop';
import { dayByNumber } from './content';
import { Home } from './screens/Home';
import { Path } from './screens/Path';
import { LessonView } from './screens/LessonView';
import { ReviewView } from './screens/ReviewView';
import { Notebook } from './screens/Notebook';
import { Settings } from './screens/Settings';
import { IconButton } from './components/Button';
import { Flame, Gear } from './components/Icons';
import { streak } from './domain/progress';
import { useStore } from './store';

export type View = { name: 'home' } | { name: 'path' } | { name: 'notebook' } | { name: 'settings' } | { name: 'day'; day: number };
export type Go = (v: View) => void;

const LINKS: { view: View; label: string }[] = [
  { view: { name: 'home' }, label: "Aujourd'hui" },
  { view: { name: 'path' }, label: 'Calendrier' },
  { view: { name: 'notebook' }, label: 'Carnet' },
];

/** Dans Electron, la barre de navigation sert aussi de barre de titre (fenêtre sans cadre). */
const isDesktop = navigator.userAgent.includes('Electron');

export function App() {
  const { progress } = useStore();
  const [view, setView] = useState<View>({ name: 'home' });
  const go: Go = (v) => {
    setView(v);
    document.querySelector('.main')?.scrollTo(0, 0);
  };
  const s = streak(progress);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => remindIfDue(progress), []);

  let page;
  if (view.name === 'day') {
    const content = dayByNumber(view.day);
    page = !content ? (
      <Home go={go} />
    ) : content.kind === 'lecon' ? (
      <LessonView key={content.day} lesson={content} go={go} />
    ) : (
      <ReviewView key={content.day} review={content} go={go} />
    );
  } else if (view.name === 'path') page = <Path go={go} />;
  else if (view.name === 'notebook') page = <Notebook />;
  else if (view.name === 'settings') page = <Settings />;
  else page = <Home go={go} />;

  const activeName = view.name === 'day' ? 'home' : view.name;

  return (
    <div className={`app ar-${progress.settings.arSize} ${isDesktop ? 'is-desktop' : ''}`}>
      <header className="topbar">
        <button className="logo" aria-label="Mathal — accueil" onClick={() => go({ name: 'home' })}>
          <span className="logo-ar" lang="ar">مَثَل</span>
        </button>
        <nav className="topnav">
          {LINKS.map((l) => (
            <button key={l.label} className={activeName === l.view.name ? 'active' : ''} onClick={() => go(l.view)}>
              {l.label}
            </button>
          ))}
        </nav>
        <div className="topbar-right">
          <span className={`streak ${s > 0 ? 'on' : ''}`} title="Jours consécutifs">
            <Flame width={16} height={16} /> {s}
          </span>
          <IconButton label="Réglages" className={activeName === 'settings' ? 'active' : ''} onClick={() => go({ name: 'settings' })}>
            <Gear />
          </IconButton>
        </div>
      </header>
      <main className="main">{page}</main>
    </div>
  );
}
