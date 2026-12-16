export default function PaperWaves({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 1600 1000" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="apricot" x2=".2" y2="1">
          <stop stopColor="#ffebcc" />
          <stop offset=".5" stopColor="#ffa253" />
          <stop offset="1" stopColor="#ff6022" />
        </linearGradient>
        <linearGradient id="saffron" x1=".1" x2=".9" y2=".2">
          <stop stopColor="#ff892f" />
          <stop offset=".45" stopColor="#ffbc5d" />
          <stop offset=".84" stopColor="#ff8230" />
          <stop offset="1" stopColor="#ffae67" />
        </linearGradient>
        <linearGradient id="fire" x1=".1" y1=".1" x2=".3" y2=".85">
          <stop stopColor="#ff6715" />
          <stop offset=".65" stopColor="#ea3700" />
          <stop offset="1" stopColor="#aa1700" />
        </linearGradient>
        <linearGradient id="shade" x1="0" y1=".3" x2="1" y2=".6">
          <stop stopColor="#ce2600" />
          <stop offset=".24" stopColor="#ff6611" />
          <stop offset=".73" stopColor="#ff992c" />
          <stop offset="1" stopColor="#e63100" />
        </linearGradient>
        <filter id="noise">
          <feTurbulence type="fractalNoise" baseFrequency=".69" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <path id="contour" d="M-30 125C240 185 300 510 805 517S1375 226 1650 80" />
        <path id="lower" d="M-30 330C318 378 247 735 716 747S1351 577 1660 298" />
      </defs>
      <g>
        <path fill="url(#apricot)" d="M-30 70C230 130 357 463 810 471S1400 145 1660 15V1050H-30Z" />
        <path fill="url(#saffron)" d="M-30 125C240 185 300 510 805 517S1375 226 1650 80V1050H-30Z" />
        <g fill="none" stroke="white" strokeWidth=".85" opacity=".34">
          {Array.from({ length: 34 }, (_, i) => (
            <use key={i} href="#contour" y={i * 4} />
          ))}
        </g>
      </g>
      <g>
        <path fill="url(#fire)" d="M-30 218C300 330 392 674 810 674S1280 312 1660 171V1050H-30Z" />
        <path fill="url(#shade)" d="M-30 330C318 378 247 735 716 747S1351 577 1660 298V1050H-30Z" />
        <g fill="none" stroke="#ffd89b" strokeWidth=".8" opacity=".31">
          {Array.from({ length: 44 }, (_, i) => (
            <use key={i} href="#lower" y={i * 5} />
          ))}
        </g>
        <path fill="url(#fire)" d="M-30 537Q80 582 164 707T721 943Q1260 850 1660 466V1050H-30Z" />
      </g>
      <rect
        width="100%"
        height="100%"
        opacity=".065"
        filter="url(#noise)"
        style={{ mixBlendMode: 'multiply' }}
      />
    </svg>
  );
}
