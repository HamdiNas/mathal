import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { ArrowLeft, ArrowRight } from './Icons';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'md' | 'lg';
  /** Flèche de fin (vers l'avant) ou de début (retour) : elle glisse au survol. */
  arrow?: 'next' | 'back';
  children: ReactNode;
};

/** Bouton pilule. Primaire = encre noire ; secondaire = contour ; ghost = texte seul. */
export function Button({ variant = 'secondary', size = 'md', arrow, className = '', children, ...rest }: Props) {
  return (
    <button className={`btn btn-${variant} btn-${size} ${arrow ? `has-arrow arrow-${arrow}` : ''} ${className}`} {...rest}>
      {arrow === 'back' && <ArrowLeft className="btn-arrow" />}
      <span>{children}</span>
      {arrow === 'next' && <ArrowRight className="btn-arrow" />}
    </button>
  );
}

/** Bouton rond, icône seule (réglages, fermer…). */
export function IconButton({ label, children, className = '', ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { label: string }) {
  return (
    <button className={`icon-btn ${className}`} aria-label={label} title={label} {...rest}>
      {children}
    </button>
  );
}
