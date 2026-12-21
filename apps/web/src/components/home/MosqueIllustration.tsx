/** Decorative architecture for the hero frame. Not a photograph of an ALIF building. */
export function MosqueIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 800 560" className={className} aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="alif-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7EB8DC" />
          <stop offset="40%" stopColor="#C5E0F0" />
          <stop offset="72%" stopColor="#F5E6CF" />
          <stop offset="100%" stopColor="#E8C9A0" />
        </linearGradient>
        <linearGradient id="alif-dome" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F6D4A8" />
          <stop offset="55%" stopColor="#E36A32" />
          <stop offset="100%" stopColor="#8E2E10" />
        </linearGradient>
        <linearGradient id="alif-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF9F3" />
          <stop offset="100%" stopColor="#EAD7C0" />
        </linearGradient>
        <radialGradient id="alif-glow" cx="50%" cy="35%" r="45%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
        <pattern id="alif-geom" width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M14 2 L26 14 L14 26 L2 14 Z" fill="none" stroke="#C4471C" strokeOpacity="0.08" strokeWidth="1" />
        </pattern>
      </defs>

      <rect width="800" height="560" fill="url(#alif-sky)" />
      <rect width="800" height="560" fill="url(#alif-glow)" />
      <circle cx="640" cy="110" r="42" fill="#FFF6E8" fillOpacity="0.85" />
      <circle cx="655" cy="110" r="42" fill="url(#alif-sky)" />

      {/* Soft dunes / ground */}
      <path d="M0 430 C120 400 220 450 360 425 C500 400 620 445 800 420 L800 560 L0 560 Z" fill="#D4B089" />
      <path d="M0 460 C180 440 320 480 480 455 C620 435 720 470 800 450 L800 560 L0 560 Z" fill="#C49A6C" />

      {/* Side minarets */}
      <rect x="95" y="235" width="78" height="230" rx="6" fill="url(#alif-wall)" />
      <rect x="627" y="205" width="78" height="260" rx="6" fill="url(#alif-wall)" />
      <rect x="108" y="205" width="52" height="36" rx="4" fill="#C4471C" />
      <rect x="640" y="175" width="52" height="36" rx="4" fill="#C4471C" />
      <circle cx="134" cy="200" r="18" fill="#E36A32" />
      <circle cx="666" cy="170" r="18" fill="#E36A32" />
      <rect x="131" y="155" width="6" height="30" fill="#8E2E10" />
      <rect x="663" y="125" width="6" height="30" fill="#8E2E10" />
      <circle cx="134" cy="152" r="7" fill="#D4A017" />
      <circle cx="666" cy="122" r="7" fill="#D4A017" />

      {/* Central dome */}
      <path d="M210 430 V275 Q400 70 590 275 V430 Z" fill="url(#alif-dome)" />
      <path d="M250 275 Q400 145 550 275" fill="none" stroke="#FFF6F1" strokeOpacity="0.35" strokeWidth="6" />
      <rect x="245" y="310" width="310" height="120" fill="url(#alif-wall)" />
      <rect x="245" y="310" width="310" height="120" fill="url(#alif-geom)" />
      <path d="M245 310 Q400 235 555 310" fill="#C4471C" />
      <rect x="365" y="345" width="70" height="85" rx="4" fill="#8E2E10" />
      <path d="M365 345 Q400 300 435 345" fill="#8E2E10" />
      <rect x="278" y="355" width="36" height="48" rx="18" fill="#4C9BC4" fillOpacity="0.55" />
      <rect x="486" y="355" width="36" height="48" rx="18" fill="#4C9BC4" fillOpacity="0.55" />

      {/* Crescent finial */}
      <rect x="397" y="78" width="6" height="28" fill="#D4A017" />
      <path d="M412 72 A14 14 0 1 1 400 54" fill="none" stroke="#D4A017" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}
