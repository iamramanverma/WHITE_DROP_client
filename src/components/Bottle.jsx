export default function Bottle({ size = '500 ml', label = 'A little joy', names, date, message, tone = 'mint', template = 'classic', logoDataUrl = '', className = '' }) {
  const colors = { mint: '#dcefe5', blue: '#dbeaf0', sand: '#f1e8d5', rose: '#f2e0dc', lilac: '#e9e2f1' };
  const dateLabel = date && /^\d{4}-\d{2}-\d{2}$/.test(date)
    ? new Date(`${date}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
    : '';
  const heading = String(names || label || 'A little joy').slice(0, 25);
  const caption = String(message || (!dateLabel ? 'PURE · PERSONAL · YOURS' : '')).slice(0, 25);
  const headingSize = heading.length > 19 ? 8 : heading.length > 14 ? 10 : 13;
  return (
    <div className={`bottle-wrap ${className}`} aria-label={`${size} personalised water bottle`}>
      <svg viewBox="0 0 170 330" role="img" aria-label={`${size} WHITE DROP water bottle`}>
        <defs>
          <linearGradient id="glass" x1="0" x2="1"><stop offset="0" stopColor="#fff" stopOpacity=".96"/><stop offset=".48" stopColor="#fff" stopOpacity=".72"/><stop offset="1" stopColor="#d3e8e3" stopOpacity=".94"/></linearGradient>
          <linearGradient id="water" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#bfe7df"/><stop offset="1" stopColor="#80c7be"/></linearGradient>
          <filter id="shadow" x="-30%" y="-20%" width="160%" height="160%"><feDropShadow dx="0" dy="13" stdDeviation="10" floodColor="#294f4b" floodOpacity=".16"/></filter>
          <clipPath id="bottle"><path d="M66 31h38v25c0 12 4 22 13 34 8 10 12 23 12 38v155c0 15-12 27-27 27H68c-15 0-27-12-27-27V128c0-15 4-28 12-38 9-12 13-22 13-34Z"/></clipPath>
        </defs>
        <g filter="url(#shadow)">
          <rect x="67" y="12" width="36" height="27" rx="6" fill="#126b70"/>
          <path d="M66 31h38v25c0 12 4 22 13 34 8 10 12 23 12 38v155c0 15-12 27-27 27H68c-15 0-27-12-27-27V128c0-15 4-28 12-38 9-12 13-22 13-34Z" fill="url(#glass)" stroke="#b5d5ce" strokeWidth="2"/>
          <g clipPath="url(#bottle)">
            <path d="M38 169c27-11 60 10 99-2v151H38Z" fill="url(#water)" opacity=".8"/>
            <rect x="40" y="144" width="91" height="82" rx={template === 'minimal' ? '1' : '8'} fill={colors[tone] || colors.mint}/>
            {template === 'minimal' && <rect x="44" y="148" width="83" height="74" fill="none" stroke="#a9bdaa" strokeWidth=".7" />}
            {template === 'botanical' && <path d="M53 157c5-7 10-7 14 0m-7-6v10m49-4c-5-7-10-7-14 0m7-6v10" fill="none" stroke="#8ba58f" strokeWidth="1"/>}
            <text x="85" y="165" textAnchor="middle" fill="#47706a" fontFamily="Arial,sans-serif" fontSize="7" letterSpacing="2">A CELEBRATION BY</text>
            {logoDataUrl && <image href={logoDataUrl} x="78" y="150" width="14" height="12" preserveAspectRatio="xMidYMid meet" aria-label="Your uploaded logo" />}
            <text x="85" y="184" textAnchor="middle" fill="#173c3d" fontFamily="Georgia,serif" fontSize={headingSize}>{heading}</text>
            {(dateLabel || caption) && <path d="M72 190q13-8 26 0" fill="none" stroke="#c3a66e" strokeWidth="1"/>}
            {dateLabel && <text x="85" y="202" textAnchor="middle" fill="#47706a" fontFamily="Arial,sans-serif" fontSize="6">{dateLabel}</text>}
            {caption && <text x="85" y={dateLabel ? '216' : '207'} textAnchor="middle" fill="#47706a" fontFamily="Arial,sans-serif" fontSize="6" letterSpacing=".5">{caption}</text>}
            <path d="M57 71v57" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".8"/>
          </g>
        </g>
      </svg>
    </div>
  );
}
