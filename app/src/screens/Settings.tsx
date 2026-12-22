import { defaultProgress, type ArSize, type KeyboardMode, type UnlockMode } from '../domain/progress';
import { isTouch, offlineReady, offlineSupported } from '../platform';
import { useEffect, useState } from 'react';
import { useStore } from '../store';
import { desktop } from '../desktop';
import { Backup } from '../components/Backup';
import { Button } from '../components/Button';

export function Settings() {
  const { progress, update } = useStore();
  const s = progress.settings;
  const [autoStart, setAutoStart] = useState<boolean | null>(null);
  useEffect(() => {
    desktop?.getAutoStart().then(setAutoStart);
  }, []);
  const [offline, setOffline] = useState(false);
  useEffect(() => {
    let alive = true;
    offlineReady().then((ok) => alive && setOffline(ok));
    navigator.serviceWorker?.addEventListener('controllerchange', () => offlineReady().then((ok) => alive && setOffline(ok)));
    return () => {
      alive = false;
    };
  }, []);
  const set = (patch: Partial<typeof s>) => update((p) => ({ ...p, settings: { ...p.settings, ...patch } }));

  return (
    <div className="page settings">
      <h1 className="page-title">Réglages</h1>

      {desktop && (
        <section className="setting">
          <h3>Rappel quotidien</h3>
          <p className="muted">L'application s'ouvre à l'allumage de l'ordinateur et une notification te rappelle la séance du jour et les jours à rattraper.</p>
          <label className="toggle">
            <input
              type="checkbox"
              checked={!!autoStart}
              disabled={autoStart === null}
              onChange={async (e) => setAutoStart(await desktop!.setAutoStart(e.target.checked))}
            />
            Ouvrir l'application au démarrage de Windows
          </label>
        </section>
      )}

      {offlineSupported && (
        <section className="setting">
          <h3>Hors connexion</h3>
          <p className="muted">
            {offline
              ? "L'application est enregistrée sur cet appareil : elle s'ouvre sans connexion. Ta progression reste sur cet appareil."
              : "Enregistrement de l'application sur cet appareil… Reste connecté quelques secondes."}
          </p>
          <p className={`offline-state ${offline ? 'on' : ''}`}>{offline ? 'Disponible hors connexion' : 'En préparation'}</p>
        </section>
      )}

      <section className="setting">
        <h3>Voyelles du proverbe</h3>
        <p className="muted">Masque-les pour t'entraîner à lire sans voyelles. Tu peux toujours les réafficher d'un clic dans la leçon.</p>
        <label className="toggle">
          <input type="checkbox" checked={s.harakat} onChange={(e) => set({ harakat: e.target.checked })} />
          Afficher les voyelles par défaut
        </label>
      </section>

      <section className="setting">
        <h3>Taille du texte arabe</h3>
        <div className="segmented">
          {(['m', 'l', 'xl'] as ArSize[]).map((v) => (
            <button key={v} className={s.arSize === v ? 'active' : ''} onClick={() => set({ arSize: v })}>
              {{ m: 'Normale', l: 'Grande', xl: 'Très grande' }[v]}
            </button>
          ))}
        </div>
      </section>

      {isTouch && (
        <section className="setting">
          <h3>Clavier des exercices à taper</h3>
          <p className="muted">Le clavier de l'app donne accès directement aux voyelles. Celui du téléphone demande d'avoir ajouté le clavier arabe dans les réglages de l'iPhone.</p>
          <div className="segmented">
            {(['app', 'systeme'] as KeyboardMode[]).map((v) => (
              <button key={v} className={s.keyboard === v ? 'active' : ''} onClick={() => set({ keyboard: v })}>
                {{ app: "Clavier de l'app", systeme: 'Clavier du téléphone' }[v]}
              </button>
            ))}
          </div>
        </section>
      )}

      <section className="setting">
        <h3>Déblocage des leçons</h3>
        <div className="segmented">
          {(['quotidien', 'libre'] as UnlockMode[]).map((v) => (
            <button key={v} className={s.unlock === v ? 'active' : ''} onClick={() => set({ unlock: v })}>
              {{ quotidien: 'Calendrier (un jour par jour)', libre: 'Tout ouvert' }[v]}
            </button>
          ))}
        </div>
        <p className="muted">Parcours commencé le {new Date(progress.startDate).toLocaleDateString('fr-FR')}.</p>
      </section>

      <Backup />

      <section className="setting danger">
        <h3>Recommencer à zéro</h3>
        <Button onClick={() => {
            if (confirm('Effacer toute ta progression ? Cette action est définitive.')) update(() => defaultProgress());
          }}>Effacer ma progression</Button>
      </section>
    </div>
  );
}
