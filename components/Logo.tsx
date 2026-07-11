export function LogoMark({ size = 32 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="nexo-g" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#6D5CFF" />
          <stop offset="1" stopColor="#00D4FF" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="14" fill="#0A0E1A" />
      <g stroke="url(#nexo-g)" strokeWidth="4.5" strokeLinecap="round" fill="none">
        <line x1="20" y1="46" x2="20" y2="18" />
        <line x1="20" y1="18" x2="44" y2="46" />
        <line x1="44" y1="46" x2="44" y2="18" />
      </g>
      <circle cx="20" cy="18" r="5" fill="#6D5CFF" />
      <circle cx="20" cy="46" r="5" fill="#8D7FFF" />
      <circle cx="44" cy="18" r="5" fill="#4EE1FF" />
      <circle cx="44" cy="46" r="5" fill="#00D4FF" />
    </svg>
  );
}

export function Logo({ size = 32 }: { size?: number }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark size={size} />
      <span className="text-xl font-bold tracking-tight text-white">
        Nexoz <span className="font-medium text-ink-300">Studio</span>
      </span>
    </span>
  );
}
