import { useId } from 'react';
import { PALETTES } from '../lib/palettes';

/**
 * TextileArt renders an illustrated fabric swatch with a garment silhouette.
 * Every product can use one of eight palettes, six weaves and six silhouettes.
 * If a product has an uploaded image, the storefront shows that instead.
 */

function Motif({ id, motif, accent }) {
  if (motif === 'weave') {
    return (
      <pattern id={id} width="12" height="12" patternUnits="userSpaceOnUse">
        <path d="M0 6 H12 M6 0 V12" stroke={accent} strokeWidth="0.6" opacity="0.2" />
      </pattern>
    );
  }
  if (motif === 'stripe') {
    return (
      <pattern id={id} width="64" height="8" patternUnits="userSpaceOnUse">
        <rect width="26" height="8" fill={accent} opacity="0.09" />
        <path d="M52 0 V8" stroke={accent} strokeWidth="1" opacity="0.18" />
      </pattern>
    );
  }
  if (motif === 'zari') {
    return (
      <pattern
        id={id}
        width="34"
        height="34"
        patternUnits="userSpaceOnUse"
        patternTransform="rotate(0)"
      >
        <path d="M0 34 L34 0" stroke={accent} strokeWidth="0.7" opacity="0.22" />
        <circle cx="8" cy="8" r="1.2" fill={accent} opacity="0.5" />
        <path d="M24 24 l3 -3 3 3 -3 3 z" fill={accent} opacity="0.3" />
      </pattern>
    );
  }
  if (motif === 'floral') {
    return (
      <pattern
        id={id}
        width="88"
        height="88"
        patternUnits="userSpaceOnUse"
        patternTransform="rotate(12)"
      >
        <g fill="none" stroke={accent} strokeWidth="0.9" opacity="0.42">
          <g transform="translate(22 22)">
            <circle cx="0" cy="-8" r="3.4" />
            <circle cx="7.6" cy="-2.5" r="3.4" />
            <circle cx="4.7" cy="6.5" r="3.4" />
            <circle cx="-4.7" cy="6.5" r="3.4" />
            <circle cx="-7.6" cy="-2.5" r="3.4" />
          </g>
          <g transform="translate(66 66) scale(.72)">
            <circle cx="0" cy="-8" r="3.4" />
            <circle cx="7.6" cy="-2.5" r="3.4" />
            <circle cx="4.7" cy="6.5" r="3.4" />
            <circle cx="-4.7" cy="6.5" r="3.4" />
            <circle cx="-7.6" cy="-2.5" r="3.4" />
          </g>
          <circle cx="66" cy="18" r="1.2" fill={accent} />
          <circle cx="18" cy="70" r="1.2" fill={accent} />
          <circle cx="46" cy="42" r="1.6" fill={accent} />
        </g>
      </pattern>
    );
  }
  return null;
}

function Silhouette({ type, accent }) {
  const line = {
    fill: 'none',
    stroke: accent,
    strokeWidth: 1.5,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    opacity: 0.78,
  };
  const fill = { fill: accent, opacity: 0.05 };
  const detail = { ...line, strokeWidth: 0.9, opacity: 0.38 };
  const dot = { fill: accent, opacity: 0.7 };

  if (type === 'kurta') {
    return (
      <g>
        <path
          d="M300 178 C322 178 340 188 346 204 L392 218 L438 342 L404 358 L374 286 L374 596 Q300 620 226 596 L226 286 L196 358 L162 342 L208 218 L254 204 C260 188 278 178 300 178 Z"
          {...fill}
          {...line}
        />
        <path d="M270 184 Q300 222 330 184" {...detail} />
        <path d="M268 182 Q300 166 332 182" {...detail} />
        <path d="M300 218 L300 586" {...detail} />
        <path d="M226 470 L226 570 M374 470 L374 570" {...detail} />
        <path d="M238 562 Q300 582 362 562" {...detail} />
        {[252, 300, 348, 396, 444].map((y) => (
          <circle key={y} cx="300" cy={y} r="2.4" {...dot} />
        ))}
        <path d="M208 218 L226 286 M392 218 L374 286" {...detail} />
      </g>
    );
  }

  if (type === 'lehenga') {
    return (
      <g>
        <path
          d="M270 176 L330 176 L346 196 L356 268 L330 276 L324 244 L324 330 L276 330 L276 244 L270 276 L244 268 L254 196 Z"
          {...fill}
          {...line}
        />
        <path d="M282 184 Q300 206 318 184" {...detail} />
        <path
          d="M255 330 L345 330 L472 616 Q300 662 128 616 Z"
          {...fill}
          {...line}
        />
        <path d="M270 342 Q244 480 190 608" {...detail} />
        <path d="M300 340 L300 632" {...detail} />
        <path d="M330 342 Q356 480 410 608" {...detail} />
        <path d="M285 340 Q272 490 245 618" {...detail} />
        <path d="M315 340 Q328 490 355 618" {...detail} />
        <path d="M150 592 Q300 632 450 592" {...detail} />
        <path d="M138 614 Q300 654 462 614" {...detail} />
        <path d="M262 190 Q188 252 204 342 Q220 424 172 486" {...detail} />
        <path d="M272 202 Q204 262 220 344 Q234 414 194 470" {...detail} />
        {[0, 1, 2, 3, 4].map((i) => (
          <circle key={i} cx={266 + i * 17} cy="360" r="1.8" {...dot} />
        ))}
      </g>
    );
  }

  if (type === 'shawl') {
    return (
      <g>
        <path
          d="M185 220 Q300 180 415 220 L450 540 Q300 610 150 540 Z"
          {...fill}
          {...line}
        />
        <path d="M185 220 Q300 252 415 220" {...detail} />
        <path d="M215 238 Q250 400 225 545" {...detail} />
        <path d="M300 212 L300 575" {...detail} />
        <path d="M385 238 Q350 400 375 545" {...detail} />
        <path d="M168 520 Q300 582 432 520" {...detail} />
        <path d="M156 536 Q300 598 444 536" {...detail} />
        {Array.from({ length: 17 }).map((_, i) => (
          <path
            key={i}
            d={`M${168 + i * 16.5} ${548 + Math.sin(i) * 2} l-2 30`}
            stroke={accent}
            strokeWidth="0.8"
            opacity="0.35"
          />
        ))}
        <circle cx="300" cy="228" r="6" {...detail} />
        <circle cx="300" cy="228" r="2" {...dot} />
      </g>
    );
  }

  if (type === 'dupatta') {
    return (
      <g>
        <path
          d="M225 180 Q315 155 390 195 Q365 300 420 390 Q455 470 390 565 Q330 625 250 585 Q180 540 205 450 Q235 350 195 270 Z"
          {...fill}
          {...line}
        />
        <path
          d="M245 202 Q316 182 370 214 Q352 300 396 386 Q424 462 370 540 Q322 588 260 556 Q208 520 226 448 Q252 356 220 276 Z"
          {...detail}
        />
        <path d="M300 190 Q286 380 300 590" {...detail} />
        <path d="M252 250 Q246 420 272 572" {...detail} />
        <path d="M348 240 Q360 420 338 578" {...detail} />
        {Array.from({ length: 9 }).map((_, i) => (
          <circle key={i} cx={280 + (i % 3) * 20} cy={300 + Math.floor(i / 3) * 70} r="1.6" {...dot} />
        ))}
      </g>
    );
  }

  if (type === 'suit') {
    return (
      <g>
        <path
          d="M240 200 L288 180 L300 214 L312 180 L360 200 L408 238 L390 392 L366 386 L366 610 L234 610 L234 386 L210 392 L192 238 Z"
          {...fill}
          {...line}
        />
        <path d="M288 180 L300 214 L300 402 L268 244 Z" {...detail} />
        <path d="M312 180 L300 214 L300 402 L332 244 Z" {...detail} />
        <path d="M300 402 L300 600" {...detail} />
        <path d="M246 470 L280 470 M320 470 L354 470" {...detail} />
        <circle cx="300" cy="442" r="2.4" {...dot} />
        <circle cx="300" cy="486" r="2.4" {...dot} />
        <path d="M234 386 L246 610 M366 386 L354 610" {...detail} />
        <path d="M282 196 Q300 214 318 196" {...detail} />
      </g>
    );
  }

  // fabric bolt
  return (
    <g>
      <path
        d="M195 250 L195 590 Q195 620 225 626 L375 650 Q405 654 405 624 L405 268"
        {...fill}
        {...line}
      />
      <ellipse cx="300" cy="250" rx="105" ry="25" {...fill} {...line} />
      <path d="M195 250 Q215 272 215 300 L215 600" {...detail} />
      <path d="M255 262 L255 612" {...detail} />
      <path d="M315 270 L315 626" {...detail} />
      <path d="M370 278 L370 638" {...detail} />
      <path d="M225 626 Q300 640 375 650" {...detail} />
      <path d="M240 610 Q300 622 360 630" {...detail} />
      <path d="M195 250 Q250 220 300 222 Q350 224 405 268" {...detail} />
      <path d="M405 300 q34 8 34 40 q0 26 -26 30" {...detail} />
      <rect x="407" y="300" width="44" height="30" rx="3" fill="none" stroke={accent} strokeWidth="0.9" opacity="0.45" />
      <path d="M417 312 h24 M417 320 h14" stroke={accent} strokeWidth="0.8" opacity="0.35" />
    </g>
  );
}

export default function TextileArt({
  palette = 'emerald',
  motif = 'plain',
  type = null,
  className = '',
  label,
  seal = true,
  frame = true,
}) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9]/g, '');
  const p = PALETTES[palette] || PALETTES.emerald;
  const accent = p.accent;

  return (
    <svg
      viewBox="0 0 600 750"
      preserveAspectRatio="xMidYMid slice"
      className={`textile-art ${className}`}
      role={label ? 'img' : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : 'true'}
    >
      <defs>
        <linearGradient id={`bg${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={p.from} />
          <stop offset="100%" stopColor={p.to} />
        </linearGradient>
        <radialGradient id={`sheen${uid}`} cx="28%" cy="16%" r="88%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.3" />
          <stop offset="48%" stopColor={accent} stopOpacity="0.06" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`vignette${uid}`} cx="50%" cy="45%" r="78%">
          <stop offset="55%" stopColor="#000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.38" />
        </radialGradient>
        <linearGradient id={`fold${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.12" />
          <stop offset="46%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.22" />
        </linearGradient>
        <filter id={`grain${uid}`}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves="2"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <Motif id={`motif${uid}`} motif={motif} accent={accent} />
      </defs>

      <rect width="600" height="750" fill={`url(#bg${uid})`} />

      <path
        d="M-90 600 C90 470 200 620 340 470 S560 340 720 430 L720 560 C570 470 470 560 340 650 S110 610 -90 750 Z"
        fill={`url(#fold${uid})`}
        opacity="0.55"
      />
      <path
        d="M-60 180 C120 90 210 230 350 140 S590 40 700 110 L700 40 C540 -20 420 40 300 120 S60 70 -60 150 Z"
        fill={`url(#fold${uid})`}
        opacity="0.35"
      />

      <rect width="600" height="750" fill={`url(#sheen${uid})`} />

      {motif !== 'plain' && motif !== 'velvet' && (
        <rect width="600" height="750" fill={`url(#motif${uid})`} />
      )}

      {motif === 'velvet' && (
        <g opacity="0.5">
          {[80, 150, 220, 290, 360, 430, 500].map((x, i) => (
            <path
              key={x}
              d={`M${x} 0 Q${x + (i % 2 === 0 ? 26 : -26)} 380 ${x + (i % 2 === 0 ? 10 : -10)} 750`}
              stroke={accent}
              strokeWidth="18"
              strokeOpacity="0.04"
              fill="none"
            />
          ))}
        </g>
      )}

      {type ? (
        <Silhouette type={type} accent={accent} />
      ) : (
        <g opacity="0.5" fill="none" stroke={accent} strokeWidth="1">
          <path d="M300 318 l16 16 -16 16 -16 -16 z" />
          <path d="M300 286 v20 M300 356 v20 M268 350 h20 M312 350 h20" />
          <circle cx="300" cy="350" r="1.8" fill={accent} />
        </g>
      )}

      {seal && (
        <g opacity="0.62">
          <circle
            cx="510"
            cy="88"
            r="25"
            fill="none"
            stroke={accent}
            strokeWidth="0.9"
          />
          <path
            d="M510 52 l2.4 5.6 6 0.7 -4.5 4 1.3 6 -5.2 -3.1 -5.2 3.1 1.3 -6 -4.5 -4 6 -0.7 z"
            fill={accent}
            opacity="0.75"
          />
          <text
            x="510"
            y="94"
            textAnchor="middle"
            fontFamily="Georgia, serif"
            fontSize="15"
            letterSpacing="1.4"
            fill={accent}
          >
            MB
          </text>
        </g>
      )}

      <rect width="600" height="750" fill={`url(#vignette${uid})`} />
      <rect
        width="600"
        height="750"
        filter={`url(#grain${uid})`}
        opacity="0.16"
        style={{ mixBlendMode: 'overlay' }}
      />
      {frame && (
        <rect
          x="18"
          y="18"
          width="564"
          height="714"
          fill="none"
          stroke={accent}
          strokeOpacity="0.2"
        />
      )}
    </svg>
  );
}
