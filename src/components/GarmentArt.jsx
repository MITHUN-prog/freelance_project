import { useId } from 'react';
import { luminance } from '../lib/format';

/**
 * Procedurally drawn garment illustrations (pure SVG).
 * Guarantees zero broken images, works offline, and recolours live
 * when the shopper picks a different colour on the product page.
 */

const TRIM = '#C9A24B';

function Tile({ type, accent }) {
  switch (type) {
    case 'floral':
      return (
        <g>
          <g transform="translate(12 12)" fill={accent} opacity=".92">
            {[0, 72, 144, 216, 288].map((a) => (
              <ellipse key={a} cx="0" cy="-5" rx="2.7" ry="4.3" transform={`rotate(${a})`} />
            ))}
            <circle r="2" fill="#F5D77A" />
          </g>
          <g transform="translate(34 33) scale(.72)" fill={accent} opacity=".85">
            {[0, 72, 144, 216, 288].map((a) => (
              <ellipse key={a} cx="0" cy="-5" rx="2.7" ry="4.3" transform={`rotate(${a})`} />
            ))}
            <circle r="2" fill="#F5D77A" />
          </g>
          <ellipse cx="31" cy="11" rx="1.5" ry="3.6" transform="rotate(40 31 11)" fill={accent} opacity=".55" />
          <ellipse cx="9" cy="34" rx="1.5" ry="3.6" transform="rotate(-40 9 34)" fill={accent} opacity=".55" />
        </g>
      );
    case 'dots':
      return (
        <g fill={accent}>
          <circle cx="11" cy="11" r="2.6" opacity=".92" />
          <circle cx="33" cy="33" r="2.6" opacity=".92" />
          <circle cx="33" cy="11" r="1.4" opacity=".6" />
          <circle cx="11" cy="33" r="1.4" opacity=".6" />
        </g>
      );
    case 'stripes':
      return (
        <g fill={accent}>
          <rect x="6" y="0" width="4" height="44" opacity=".9" />
          <rect x="26" y="0" width="1.6" height="44" opacity=".65" />
          <rect x="31" y="0" width="1.6" height="44" opacity=".65" />
        </g>
      );
    case 'check':
      return (
        <g fill={accent}>
          <rect x="0" y="0" width="44" height="4.5" opacity=".55" />
          <rect x="0" y="0" width="4.5" height="44" opacity=".55" />
          <rect x="0" y="22" width="44" height="1.4" opacity=".4" />
          <rect x="22" y="0" width="1.4" height="44" opacity=".4" />
        </g>
      );
    case 'paisley':
      return (
        <g fill={accent} opacity=".88">
          <path d="M14 4 C25 6 27 19 16 25 C7 29 1 20 8 14 C11 11 16 12 16 16 C16 19 12 19 12 16 C12 15 13 14.5 13.5 15" />
          <circle cx="34" cy="31" r="1.8" />
          <circle cx="36" cy="10" r="1.2" opacity=".7" />
          <circle cx="8" cy="36" r="1.2" opacity=".7" />
        </g>
      );
    case 'leaf':
      return (
        <g fill={accent}>
          <ellipse cx="12" cy="14" rx="2.6" ry="7.5" transform="rotate(-30 12 14)" opacity=".9" />
          <ellipse cx="31" cy="32" rx="2.6" ry="7.5" transform="rotate(30 31 32)" opacity=".9" />
          <circle cx="32" cy="10" r="1.3" opacity=".6" />
          <circle cx="10" cy="36" r="1.3" opacity=".6" />
        </g>
      );
    default:
      return (
        <g fill={accent} opacity=".35">
          <circle cx="6" cy="6" r=".7" />
          <circle cx="28" cy="20" r=".7" />
          <circle cx="14" cy="34" r=".7" />
        </g>
      );
  }
}

/* ---- garment silhouettes (drawn in a 400×500 frame) ---- */
const PATHS = {
  nighties:
    'M168 98 L178 98 L184 134 Q200 152 216 134 L222 98 L232 98 L246 140 L268 300 L304 440 L96 440 L132 300 L154 140 Z',
  tops: 'M152 104 Q200 140 248 104 L322 158 L296 218 L258 194 L262 392 Q200 404 138 392 L142 194 L104 218 L78 158 Z',
  maxis:
    'M166 100 Q200 126 234 100 L258 124 L246 214 L336 456 Q200 482 64 456 L154 214 L142 124 Z',
  pants: 'M144 110 L256 110 L268 160 L300 450 L214 450 L200 240 L186 450 L100 450 L132 160 Z',
  dupatta:
    'M118 100 Q200 76 282 108 L304 164 Q232 200 262 300 Q292 398 252 462 L196 470 Q236 384 208 304 Q176 220 108 172 Z',
  shrug:
    'M150 108 Q200 132 250 108 L324 170 L306 342 L268 332 L258 232 L240 172 Q200 200 160 172 L142 232 L132 332 L94 342 L76 170 Z',
};

function Layers({ d, base, accent, pattern, id, shade = true }) {
  return (
    <g>
      <path d={d} fill={base} />
      <path d={d} fill={`url(#${id}-pat)`} />
      {shade && <path d={d} fill={`url(#${id}-shade)`} />}
      <path d={d} fill="none" stroke="rgba(0,0,0,.14)" strokeWidth="1.2" strokeLinejoin="round" />
    </g>
  );
}

function Scallops({ x1, x2, y, color }) {
  const step = 16;
  let d = `M${x1} ${y}`;
  for (let x = x1; x < x2; x += step) d += ` q${step / 2} 14 ${step} 0`;
  d += ` L${x2} ${y - 4} L${x1} ${y - 4} Z`;
  return <path d={d} fill={color} />;
}

function Nighty({ p }) {
  return (
    <g>
      <Layers d={PATHS.nighties} {...p} />
      {/* yoke lace */}
      <path d="M154 140 Q200 176 246 140 L249 154 Q200 192 151 154 Z" fill="#FFF8EC" opacity=".95" />
      <path d="M154 140 Q200 176 246 140" fill="none" stroke={TRIM} strokeWidth="1.5" />
      {/* gathers */}
      <g stroke="rgba(0,0,0,.10)" strokeWidth="1.4" fill="none">
        <path d="M185 190 L172 436" />
        <path d="M200 192 L200 440" />
        <path d="M215 190 L228 436" />
        <path d="M168 200 L140 436" />
        <path d="M232 200 L260 436" />
      </g>
      <Scallops x1={96} x2={304} y={440} color="#FFF8EC" />
      <path d="M96 440 H304" stroke={TRIM} strokeWidth="1.5" />
    </g>
  );
}

function Top({ p, scale }) {
  return (
    <g>
      <Layers d={PATHS.tops} {...p} />
      {/* neckline & placket */}
      <path d="M170 108 Q200 168 230 108" fill="none" stroke={TRIM} strokeWidth="3" strokeLinecap="round" />
      <path d="M200 156 V392" stroke="rgba(0,0,0,.18)" strokeWidth="1.5" />
      {[176, 212, 248, 284, 320].map((y) => (
        <circle key={y} cx="200" cy={y} r="3.3" fill={TRIM} stroke="rgba(0,0,0,.2)" strokeWidth=".6" />
      ))}
      {/* sleeve & hem trims */}
      <path d="M78 158 L104 218" stroke={TRIM} strokeWidth="3" />
      <path d="M322 158 L296 218" stroke={TRIM} strokeWidth="3" />
      <path d="M138 392 Q200 404 262 392" fill="none" stroke={TRIM} strokeWidth="3" />
    </g>
  );
}

function Maxi({ p }) {
  return (
    <g>
      <Layers d={PATHS.maxis} {...p} />
      <path d="M154 214 L246 214 L244 234 L156 234 Z" fill={TRIM} />
      <path d="M154 214 L246 214" stroke="rgba(0,0,0,.2)" />
      <g fill="none" stroke="rgba(0,0,0,.13)" strokeWidth="1.6">
        <path d="M118 340 Q200 364 282 340" />
        <path d="M92 410 Q200 436 308 410" />
        <path d="M190 236 L130 452" />
        <path d="M210 236 L270 452" />
        <path d="M200 236 V470" />
      </g>
      <path d="M166 100 Q200 126 234 100" fill="none" stroke={TRIM} strokeWidth="3" strokeLinecap="round" />
      <path d="M64 456 Q200 482 336 456" fill="none" stroke={TRIM} strokeWidth="3" />
    </g>
  );
}

function Pants({ p }) {
  return (
    <g>
      <Layers d={PATHS.pants} {...p} />
      <path d="M144 110 L256 110 L260 132 L140 132 Z" fill={TRIM} />
      <path d="M200 240 V132" stroke="rgba(0,0,0,.16)" />
      <path d="M100 450 H186 M214 450 H300" stroke={TRIM} strokeWidth="4" />
    </g>
  );
}

function Dupatta({ p }) {
  return (
    <g>
      <Layers d={PATHS.dupatta} {...p} />
      <path d="M108 172 Q176 220 208 304 Q236 384 196 470" fill="none" stroke={TRIM} strokeWidth="3.5" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <line key={i} x1={186 + i * 6} y1="470" x2={182 + i * 6} y2="492" stroke={TRIM} strokeWidth="2" />
      ))}
    </g>
  );
}

function Shrug({ p }) {
  return (
    <g>
      <Layers d={PATHS.shrug} {...p} />
      <path d="M160 172 L142 232 L132 332" fill="none" stroke={TRIM} strokeWidth="3" />
      <path d="M240 172 L258 232 L268 332" fill="none" stroke={TRIM} strokeWidth="3" />
      <path d="M76 170 L94 342" stroke={TRIM} strokeWidth="3" />
      <path d="M324 170 L306 342" stroke={TRIM} strokeWidth="3" />
    </g>
  );
}

function Hanger() {
  return (
    <g fill="none" stroke={TRIM} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M200 74 V62 Q200 46 214 46 Q227 46 227 58" />
      <path d="M200 74 L128 118 M200 74 L272 118" />
    </g>
  );
}

export default function GarmentArt({
  category = 'tops',
  base = '#D9798F',
  accent = '#FFF4E3',
  bg = '#F6E3E4',
  pattern = 'floral',
  view = 0,
  swatches = [],
  className = '',
}) {
  const id = useId().replace(/:/g, '');
  // keep the pattern visible on light fabrics
  const ink = luminance(base) > 0.7 ? '#8E2447' : accent;
  const patScale = view === 1 ? 2.3 : 1;
  const p = { base, accent: ink, pattern, id };

  const Single = category === 'nighties' ? Nighty : category === 'maxis' ? Maxi : Top;
  const isQuad = category === 'quad-sets';

  const garment = isQuad ? (
    <g>
      <g transform="translate(-6 18) scale(.5)">
        <Top p={p} />
      </g>
      <g transform="translate(176 18) scale(.5)">
        <Pants p={p} />
      </g>
      <g transform="translate(-6 262) scale(.5)">
        <Dupatta p={p} />
      </g>
      <g transform="translate(176 262) scale(.5)">
        <Shrug p={p} />
      </g>
    </g>
  ) : (
    <g>
      <ellipse cx="200" cy="476" rx="120" ry="9" fill="rgba(63,11,29,.10)" />
      <Hanger />
      <Single p={p} />
    </g>
  );

  return (
    <svg
      viewBox="0 0 400 500"
      preserveAspectRatio="xMidYMid slice"
      className={`block h-full w-full ${className}`}
      role="img"
      aria-label={`${category} illustration`}
    >
      <defs>
        <pattern
          id={`${id}-pat`}
          width="44"
          height="44"
          patternUnits="userSpaceOnUse"
          patternTransform={`scale(${patScale})`}
        >
          <Tile type={pattern} accent={ink} />
        </pattern>
        <linearGradient id={`${id}-shade`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity=".18" />
          <stop offset=".32" stopColor="#fff" stopOpacity=".14" />
          <stop offset=".7" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".2" />
        </linearGradient>
        <linearGradient id={`${id}-bg`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".55" />
          <stop offset="1" stopColor="#000" stopOpacity=".05" />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx=".5" cy=".42" r=".6">
          <stop offset="0" stopColor="#fff" stopOpacity=".85" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* backdrop */}
      <rect width="400" height="500" fill={view === 2 ? '#F6EFE6' : bg} />
      {view === 2 && <rect width="400" height="500" fill={base} opacity=".18" />}
      <rect width="400" height="500" fill={`url(#${id}-bg)`} />
      <circle cx="200" cy="230" r={view === 2 ? 190 : 150} fill={`url(#${id}-glow)`} />
      {view === 2 && (
        <g fill={base} opacity=".16">
          <circle cx="60" cy="70" r="46" />
          <circle cx="352" cy="430" r="62" />
        </g>
      )}

      {view === 1 ? (
        /* fabric close-up */
        <g>
          <rect width="400" height="500" fill={base} />
          <rect width="400" height="500" fill={`url(#${id}-pat)`} />
          <path d="M0 120 Q200 60 400 130 V190 Q200 120 0 180 Z" fill="#fff" opacity=".08" />
          <path d="M0 320 Q200 380 400 310 V380 Q200 450 0 390 Z" fill="#000" opacity=".1" />
          <rect width="400" height="500" fill={`url(#${id}-shade)`} />
          <rect x="130" y="206" width="140" height="88" rx="6" fill="#FFF8EC" opacity=".95" />
          <text x="200" y="244" textAnchor="middle" fontFamily="Georgia, serif" fontSize="15" fontWeight="700" fill="#7B1636">
            SHANMUGA SILKS
          </text>
          <text x="200" y="266" textAnchor="middle" fontFamily="sans-serif" fontSize="10" letterSpacing="3" fill="#A8842F">
            FABRIC DETAIL
          </text>
          <path d="M148 276 H252" stroke={TRIM} strokeWidth="1.2" />
        </g>
      ) : (
        <g transform={view === 3 ? 'translate(60 20) scale(.7)' : view === 2 ? 'translate(20 20) scale(.9)' : ''}>
          {garment}
        </g>
      )}

      {/* colour swatches (gallery view 4) */}
      {view === 3 && (
        <g>
          <text x="200" y="448" textAnchor="middle" fontFamily="sans-serif" fontSize="11" letterSpacing="3" fill="#7B1636" fontWeight="700">
            AVAILABLE COLOURS
          </text>
          {swatches.map((s, i) => {
            const total = swatches.length;
            const x = 200 + (i - (total - 1) / 2) * 44;
            return (
              <g key={s.name}>
                <circle cx={x} cy="476" r="15" fill={s.hex} stroke="#fff" strokeWidth="3" />
                <circle cx={x} cy="476" r="16.5" fill="none" stroke="rgba(0,0,0,.18)" />
              </g>
            );
          })}
        </g>
      )}
    </svg>
  );
}
