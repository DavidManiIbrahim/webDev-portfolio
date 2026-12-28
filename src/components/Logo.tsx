import { useId } from 'react';

// Letter shapes from brand/logo, so the logo looks the same before the web font has loaded.
const letters = [
  { width: 890, shift: -74, path: 'M74 0V688H382L445 446Q449 433 456 403Q464 373 472 338Q481 303 488 273H496Q501 295 508 326Q516 356 524 388Q532 420 538 446L601 688H898V0H687V248Q687 288 688 330Q688 373 688 411Q689 449 689 474H681Q678 454 672 427Q667 400 661 374Q655 347 649 327L560 0H395L305 327Q300 347 294 374Q287 400 282 427Q277 454 273 473H265Q266 448 267 410Q268 372 268 330Q269 288 269 248V0Z' }, // M
  { width: 659, shift: 0, path: 'M216 -12Q175 -12 141 -4Q107 3 82 20Q57 38 44 66Q30 95 30 136Q30 195 54 232Q79 269 126 289Q173 309 240 316Q308 324 395 324V350Q395 372 384 386Q374 399 357 406Q340 413 318 413Q301 413 283 409Q265 405 254 395Q242 385 242 367V363H46Q45 367 45 370Q45 373 45 377Q45 426 76 462Q108 499 170 520Q231 540 321 540Q394 540 456 524Q518 508 556 470Q594 433 594 368V162Q594 146 602 134Q610 123 626 123H662V8Q650 1 622 -6Q595 -12 558 -12Q518 -12 488 -4Q458 4 440 19Q421 34 414 54H407Q386 35 358 20Q331 5 296 -4Q261 -12 216 -12ZM297 112Q316 112 334 118Q351 123 365 132Q379 142 387 156Q395 169 395 185V230Q336 230 300 221Q263 212 246 197Q229 182 229 162Q229 142 239 131Q249 120 264 116Q280 112 297 112Z' }, // a
  { width: 659, shift: 0, path: 'M60 0V528H223L236 448H243Q264 479 292 500Q320 520 354 530Q388 540 424 540Q487 540 528 516Q568 493 588 449Q608 405 608 342V0H409V318Q409 335 404 348Q400 362 392 372Q384 382 372 388Q359 393 342 393Q317 393 298 382Q280 370 270 352Q259 333 259 310V0Z' }, // n
  { width: 311, shift: 0, path: 'M60 590V725H259V590ZM60 0V528H259V0Z' }, // i
];

type LogoProps = {
  /** Sets the size: give it a font size, and the logo is one em tall. */
  className?: string;
  /** Added to every letter and to the full stop, so they can be animated one by one. */
  charClassName?: string;
  /** Use on violet, where the gradient would disappear. */
  plainDot?: boolean;
};

/** The Mani. logo. Letters follow the text colour; the full stop carries the gradient. */
const Logo = ({ className = '', charClassName = '', plainDot = false }: LogoProps) => {
  const id = useId();
  return (
    <span role="img" aria-label="Mani." className={`inline-flex whitespace-nowrap ${className}`}>
      {letters.map((l, i) => (
        <span key={i} className={`inline-block ${charClassName}`}>
          <svg viewBox={`0 0 ${l.width} 737`} style={{ height: '1em', width: `${l.width / 737}em` }} className="block overflow-visible" fill="currentColor" aria-hidden="true">
            <path transform={`matrix(1 0 0 -1 ${l.shift} 725)`} d={l.path} />
          </svg>
        </span>
      ))}
      <span className={`inline-block ${charClassName}`}>
        <svg viewBox="0 0 268 737" style={{ height: '1em', width: `${268 / 737}em` }} className="block overflow-visible" aria-hidden="true">
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#a855f7" />
              <stop offset=".5" stopColor="#e879f9" />
              <stop offset="1" stopColor="#22d3ee" />
            </linearGradient>
          </defs>
          <circle cx="156" cy="613" r="112" fill={plainDot ? 'currentColor' : `url(#${id})`} />
        </svg>
      </span>
    </span>
  );
};

export default Logo;
