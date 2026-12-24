export function PierDiagram() {
  return (
    <svg className="diagram" viewBox="0 0 360 220" role="img" aria-label="Skiss över Grisslehamns färjeläge, marina och södra pir">
      <rect x="0" y="0" width="360" height="220" fill="#1b2833" />
      <rect x="0" y="118" width="360" height="102" fill="#243844" />
      <rect x="24" y="28" width="78" height="52" fill="#efe2c4" stroke="#c4a15a" />
      <text x="30" y="58" fontSize="11" fill="#1a1612">Hamnkontor</text>
      <rect x="128" y="36" width="62" height="40" fill="#efe2c4" stroke="#c4a15a" />
      <text x="142" y="60" fontSize="12" fill="#1a1612">Kiosk</text>
      <rect x="250" y="24" width="86" height="58" fill="#efe2c4" stroke="#c4a15a" />
      <text x="262" y="52" fontSize="11" fill="#1a1612">Södra piren</text>
      <text x="268" y="68" fontSize="10" fill="#1a1612">B-14</text>
      <rect x="150" y="118" width="28" height="78" fill="#8a7350" />
      <circle cx="164" cy="176" r="8" fill="#9a4034" />
      <text x="108" y="210" fontSize="12" fill="#f3e6c8">Fyndplats</text>
      <rect x="210" y="132" width="108" height="28" rx="4" fill="#c4a15a" />
      <text x="218" y="151" fontSize="11" fill="#1a1612">M/S Väddöfjord</text>
      <text x="18" y="112" fontSize="11" fill="#e2c27a">Färjeläge</text>
      <text x="268" y="112" fontSize="11" fill="#e2c27a">Marina</text>
    </svg>
  );
}
