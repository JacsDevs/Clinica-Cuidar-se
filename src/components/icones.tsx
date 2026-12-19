type Props = { className?: string };

export function IconeWhatsapp({ className = "" }: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={`shrink-0 ${className}`}>
      <path d="M3.5 20.5l1.3-4.4A8.8 8.8 0 1 1 8 19.3z" />
      <path d="M9 8.2c-.6 3.4 3.3 7.3 6.8 6.7l.5-1.6-2-1.2-1 .9c-1-.4-1.9-1.3-2.3-2.3l.9-1-1.2-2z" />
    </svg>
  );
}

export function IconeLocal({ className }: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden className={className}>
      <path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  );
}
