export default function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <span className="prime-brand">
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <path
          fill="currentColor"
          d="M2 35 12 5h15c9 0 13 5 10 13-2 7-8 11-16 11h-5l3-8h4c3 0 5-1 6-4 .8-3-1-4-4-4h-7l-7 22Z"
        />
        <path fill="currentColor" d="m14 35 1.4-4h8l-1.5 4z" />
      </svg>
      <span className={compact ? 'hidden sm:inline' : undefined}>PrimeCV</span>
    </span>
  );
}
