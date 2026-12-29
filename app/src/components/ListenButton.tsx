import { useEffect, useRef, useState } from 'react';
import { speakArabic, stopSpeaking } from '../speech';
import { Speaker, Stop } from './Icons';

const isWindows = /Windows/.test(navigator.userAgent);

/** Bouton « Écouter » : lit le texte arabe avec la voix de l'appareil ; un second appui arrête. */
export function ListenButton({ text }: { text: string }) {
  const [state, setState] = useState<'pret' | 'lecture' | 'sans-voix'>('pret');
  const playing = useRef(false);
  useEffect(() => () => { if (playing.current) stopSpeaking(); }, []);

  const toggle = () => {
    if (playing.current) {
      playing.current = false;
      stopSpeaking();
      return setState('pret');
    }
    playing.current = true;
    setState('lecture');
    speakArabic(text, (ok) => {
      playing.current = false;
      setState(ok ? 'pret' : 'sans-voix');
    });
  };

  return (
    <>
      <button type="button" className="chip" onClick={toggle}>
        {state === 'lecture' ? <Stop width={15} height={15} /> : <Speaker width={15} height={15} />}
        {state === 'lecture' ? 'Arrêter' : 'Écouter'}
      </button>
      {state === 'sans-voix' && (
        <p className="listen-help muted small" role="status">
          Aucune voix arabe n'est installée sur cet appareil.{' '}
          {isWindows
            ? 'Dans Windows : Paramètres → Heure et langue → Voix → Ajouter des voix → Arabe. Relance ensuite Mathal.'
            : "Ajoute une voix arabe dans les réglages de synthèse vocale de l'appareil, puis rouvre Mathal."}
        </p>
      )}
    </>
  );
}
