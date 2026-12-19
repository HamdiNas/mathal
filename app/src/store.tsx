import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { loadProgress, saveProgress, type Progress } from './domain/progress';

interface Store {
  progress: Progress;
  update: (fn: (p: Progress) => Progress) => void;
}

const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<Progress>(loadProgress);
  useEffect(() => saveProgress(progress), [progress]);
  return <Ctx.Provider value={{ progress, update: setProgress }}>{children}</Ctx.Provider>;
}

export function useStore(): Store {
  const s = useContext(Ctx);
  if (!s) throw new Error('StoreProvider manquant');
  return s;
}
