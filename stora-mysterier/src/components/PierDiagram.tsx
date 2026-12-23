export function PierDiagram() {
  return (
    <svg className="diagram" viewBox="0 0 360 220" role="img" aria-label="Skiss över Grisslehamns brygga">
      <rect x="0" y="0" width="360" height="220" fill="#d7e4ea" />
      <rect x="0" y="118" width="360" height="102" fill="#8fb0a4" />
      <rect x="24" y="28" width="78" height="52" fill="#faf6ee" stroke="#1b4332" />
      <text x="34" y="58" fontSize="12" fill="#1c1917">Hamnkontor</text>
      <rect x="128" y="36" width="62" height="40" fill="#faf6ee" stroke="#a56b2b" />
      <text x="142" y="60" fontSize="12" fill="#1c1917">Kiosk</text>
      <rect x="250" y="24" width="86" height="58" fill="#faf6ee" stroke="#1b4332" />
      <text x="268" y="58" fontSize="12" fill="#1c1917">Sjöbod</text>
      <rect x="150" y="118" width="28" height="78" fill="#c4b49a" />
      <circle cx="164" cy="176" r="8" fill="#7a3b32" />
      <text x="118" y="210" fontSize="12" fill="#1c1917">Fyndplats</text>
      <rect x="210" y="132" width="92" height="28" rx="4" fill="#1b4332" />
      <text x="222" y="151" fontSize="12" fill="#faf6ee">M/S Roslagen</text>
    </svg>
  );
}
