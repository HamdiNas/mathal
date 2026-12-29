// Écoute de l'arabe avec la voix de l'appareil (synthèse vocale) : gratuit, sans connexion, rien n'est envoyé.

const synth = typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null;
// Les voix se chargent en différé sur certains appareils : on les demande dès le lancement.
synth?.getVoices();

/** Lecture « en pause » : la dernière voyelle brève s'écrit mais ne se prononce pas en fin de phrase (وَقْف). */
export const pausal = (ar: string) => ar.trim().replace(/[ً-ْ]+$/, (m) => (m.includes('ّ') ? 'ّ' : ''));

const isArabic = (v: SpeechSynthesisVoice) => /^ar([-_]|$)/i.test(v.lang) && v.localService;
/** Préfère les voix de meilleure qualité, puis l'arabe littéraire. */
const rank = (v: SpeechSynthesisVoice) =>
  (/premium|enhanced|améliorée|natural/i.test(v.name + v.voiceURI) ? 2 : 0) + (/^ar[-_](001|SA)$/i.test(v.lang) ? 1 : 0);

// Référence gardée volontairement : sans elle, certains navigateurs coupent la lecture en cours.
let current: SpeechSynthesisUtterance | null = null;

export function stopSpeaking() {
  current = null;
  synth?.cancel();
}

/** Lit le texte ; `onEnd(false)` signale qu'aucune voix arabe n'a pu le lire. */
export function speakArabic(ar: string, onEnd: (ok: boolean) => void) {
  stopSpeaking();
  if (!synth) return onEnd(false);
  const all = synth.getVoices();
  const voice = all.filter(isArabic).sort((a, b) => rank(b) - rank(a))[0];
  if (all.length && !voice) return onEnd(false);

  const u = new SpeechSynthesisUtterance(pausal(ar));
  u.lang = voice?.lang ?? 'ar-SA';
  if (voice) u.voice = voice;
  u.rate = 0.8;
  current = u;
  let started = false;
  const finish = (ok: boolean) => {
    if (current !== u) return; // lecture arrêtée ou remplacée entre-temps
    current = null;
    onEnd(ok);
  };
  u.onstart = () => { started = true; };
  u.onend = () => finish(true);
  u.onerror = () => finish(false);
  setTimeout(() => {
    if (!started && current === u) {
      synth.cancel();
      finish(false);
    }
  }, 4000);
  synth.speak(u);
}
