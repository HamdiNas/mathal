import { useEffect, useRef } from 'react';
import { Button } from './Button';

/** Question posée avant une action qui fait perdre quelque chose. Échap ou « Rester » annule. */
export function ConfirmDialog({
  title, body, confirm, cancel, onConfirm, onCancel,
}: {
  title: string; body: string; confirm: string; cancel: string; onConfirm: () => void; onCancel: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
  }, []);
  return (
    <dialog ref={ref} className="confirm" onCancel={(e) => { e.preventDefault(); onCancel(); }}>
      <h2>{title}</h2>
      <p>{body}</p>
      <div className="confirm-actions">
        <Button variant="ghost" onClick={onConfirm}>{confirm}</Button>
        <Button variant="primary" onClick={onCancel}>{cancel}</Button>
      </div>
    </dialog>
  );
}
