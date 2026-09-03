/**
 * Hand-authored flat-vector portrait that stands in for the cut-out photo in
 * the reference hero.
 *
 * Every colour is a CSS custom property with a fallback, so the whole avatar
 * can be retuned from one place without touching the paths:
 *
 *   <Avatar style={{ "--av-hair": "#3B2417", "--av-skin": "#D69A70" }} />
 *
 * To swap in a real photograph later, replace the <Avatar /> call in
 * components/Hero.tsx with an <Image /> — nothing else references this file.
 */

/** Circles that give the hair its bumpy, coiled silhouette. */
const CROWN_CURLS = [
  [200, 60, 50],
  [148, 70, 45],
  [252, 70, 45],
  [104, 104, 43],
  [296, 104, 43],
  [76, 150, 41],
  [324, 150, 41],
  [68, 200, 39],
  [332, 200, 39],
  [74, 248, 37],
  [326, 248, 37],
] as const;

/**
 * Hair falling loose over the shoulders. These fan outwards rather than
 * tapering into a column — a narrow, shrinking line of curls reads as a braid.
 */
const FALLING_CURLS = [
  [78, 292, 38],
  [322, 292, 38],
  [116, 312, 34],
  [284, 312, 34],
  [66, 336, 35],
  [334, 336, 35],
  [136, 348, 28],
  [264, 348, 28],
  [98, 362, 31],
  [302, 362, 31],
  [58, 376, 29],
  [342, 376, 29],
  [130, 390, 24],
  [270, 390, 24],
  [88, 400, 27],
  [312, 400, 27],
  [62, 412, 23],
  [338, 412, 23],
  [110, 426, 21],
  [290, 426, 21],
] as const;

/** Fills between the falling curls so the mass reads as continuous. */
const FALLING_MASS = [
  "M134 258C150 314 142 374 120 426L62 412C42 356 46 304 64 262Z",
  "M266 258C250 314 258 374 280 426L338 412C358 356 354 304 336 262Z",
] as const;

/** The hairline across the forehead. */
const FRINGE_CURLS = [
  [200, 92, 33],
  [158, 100, 31],
  [242, 100, 31],
  [130, 128, 29],
  [270, 128, 29],
  [110, 156, 24],
  [290, 156, 24],
] as const;

/** Light arcs suggesting individual coils inside the mass. */
const COILS = [
  "M104 128c14-10 26-2 20 12",
  "M92 196c15-9 27 0 20 14",
  "M100 262c15-9 27 0 20 14",
  "M296 128c-14-10-26-2-20 12",
  "M308 196c-15-9-27 0-20 14",
  "M300 262c-15-9-27 0-20 14",
  "M170 56c14-11 27-3 21 11",
  "M232 52c14-11 27-3 21 11",
  "M96 330c15-9 27 0 20 14",
  "M304 330c-15-9-27 0-20 14",
  "M88 386c13-8 24 0 18 12",
  "M312 386c-13-8-24 0-18 12",
] as const;

export default function Avatar({
  glasses = false,
  className = "",
  style,
}: {
  glasses?: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 400 560"
      className={className}
      style={style}
      role="img"
      aria-label="Illustrated portrait of Tanvi Kinjale"
    >
      <defs>
        <linearGradient id="av-top-g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--av-top, #F3EFE8)" />
          <stop offset="100%" stopColor="var(--av-top-shade, #DCD5C9)" />
        </linearGradient>
        <radialGradient id="av-glow" cx="50%" cy="42%" r="55%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        {/* Keeps the face shading from spilling outside the face silhouette. */}
        <clipPath id="av-face-clip">
          <path d="M200 88C244 88 274 118 274 168C274 196 270 222 262 244C250 276 226 296 200 296C174 296 150 276 138 244C130 222 126 196 126 168C126 118 156 88 200 88Z" />
        </clipPath>
      </defs>

      <ellipse cx="200" cy="250" rx="210" ry="240" fill="url(#av-glow)" />

      {/* Hair, back mass: a solid core with curls breaking up its outline. */}
      <g fill="var(--av-hair, #241A14)">
        <ellipse cx="200" cy="170" rx="122" ry="130" />
        {CROWN_CURLS.map(([cx, cy, r]) => (
          <circle key={`c${cx}-${cy}`} cx={cx} cy={cy} r={r} />
        ))}
      </g>

      {/* Neck + the shadow the jaw throws across it. */}
      <path
        d="M172 244L172 318C172 340 228 340 228 318L228 244Z"
        fill="var(--av-skin-shade, #A76B42)"
      />

      {/* Ears, before the face so only the outer edge shows. */}
      <ellipse cx="127" cy="188" rx="11" ry="17" fill="var(--av-skin, #C98D63)" />
      <ellipse cx="273" cy="188" rx="11" ry="17" fill="var(--av-skin, #C98D63)" />
      <circle cx="127" cy="202" r="5" fill="var(--av-accent, #EE441A)" />
      <circle cx="273" cy="202" r="5" fill="var(--av-accent, #EE441A)" />

      {/* Shoulders and top. */}
      <path
        d="M200 300C252 300 302 322 326 356C350 392 362 462 366 560L34 560C38 462 50 392 74 356C98 322 148 300 200 300Z"
        fill="url(#av-top-g)"
      />
      <path
        d="M170 306C180 342 220 342 230 306C220 300 180 300 170 306Z"
        fill="var(--av-top-shade, #DCD5C9)"
      />

      {/* Hair falling loose over the shoulders. */}
      <g fill="var(--av-hair, #241A14)">
        {FALLING_MASS.map((d) => (
          <path key={d} d={d} />
        ))}
        {FALLING_CURLS.map(([cx, cy, r]) => (
          <circle key={`s${cx}-${cy}`} cx={cx} cy={cy} r={r} />
        ))}
      </g>

      {/* Face. */}
      <path
        d="M200 88C244 88 274 118 274 168C274 196 270 222 262 244C250 276 226 296 200 296C174 296 150 276 138 244C130 222 126 196 126 168C126 118 156 88 200 88Z"
        fill="var(--av-skin, #C98D63)"
      />
      <g clipPath="url(#av-face-clip)" opacity="0.45">
        <path
          d="M252 80L300 80L300 320L236 320C258 268 262 160 252 80Z"
          fill="var(--av-skin-shade, #A76B42)"
        />
      </g>

      {/* Hairline, curling across the forehead. */}
      <g fill="var(--av-hair, #241A14)">
        {FRINGE_CURLS.map(([cx, cy, r]) => (
          <circle key={`f${cx}-${cy}`} cx={cx} cy={cy} r={r} />
        ))}
      </g>

      {/* Coil texture. */}
      <g
        fill="none"
        stroke="var(--av-hair-hi, #4A3324)"
        strokeWidth="5"
        strokeLinecap="round"
        opacity="0.65"
      >
        {COILS.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>

      {/* Brows. */}
      <path
        d="M152 168C162 160 180 159 191 165"
        stroke="var(--av-hair, #241A14)"
        strokeWidth="5.5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M248 168C238 160 220 159 209 165"
        stroke="var(--av-hair, #241A14)"
        strokeWidth="5.5"
        strokeLinecap="round"
        fill="none"
      />

      {/* Eyes. */}
      <g>
        <path
          d="M153 190C161 179 181 179 189 190C181 200 161 200 153 190Z"
          fill="#fff"
        />
        <circle cx="171" cy="190" r="6.5" fill="var(--av-line, #241A14)" />
        <path
          d="M153 190C161 179 181 179 189 190"
          stroke="var(--av-line, #241A14)"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
      </g>
      <g>
        <path
          d="M211 190C219 179 239 179 247 190C239 200 219 200 211 190Z"
          fill="#fff"
        />
        <circle cx="229" cy="190" r="6.5" fill="var(--av-line, #241A14)" />
        <path
          d="M211 190C219 179 239 179 247 190"
          stroke="var(--av-line, #241A14)"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
      </g>

      {/* Nose and mouth. */}
      <path
        d="M203 204L200 228C199 233 204 236 210 233"
        stroke="var(--av-nose, #8B5530)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M182 252C191 245 209 245 218 252C209 262 191 262 182 252Z"
        fill="var(--av-lip, #8F4A3E)"
      />

      {glasses && (
        <g
          fill="none"
          stroke="var(--av-line, #241A14)"
          strokeWidth="4"
          opacity="0.9"
        >
          <rect x="144" y="174" width="52" height="34" rx="12" />
          <rect x="204" y="174" width="52" height="34" rx="12" />
          <path d="M196 189h8" />
          <path d="M144 186l-18 4M256 186l18 4" />
        </g>
      )}
    </svg>
  );
}
