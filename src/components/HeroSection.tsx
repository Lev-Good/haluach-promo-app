import { useEffect, useState } from 'react';
import { ArrowLeft, Gamepad2 } from 'lucide-react';
import { ASSETS } from '../constants/assets';
import { computeCountdown, padTwo } from '../utils/campaign';
import { SmartImage } from './SmartImage';

interface HeroSectionProps {
  title: string;
  currencyName: string;
  endDate: string;
  serverTimeOffsetMs: number;
  channelUrl: string;
  refCode: string | null;
  welcomeReward: number;
  onCelebrate: (xRatio?: number, yRatio?: number, count?: number) => void;
}

const ZUSHA_GREETINGS = [
  'שלום עליכם! אני זושא — בואו נזכה בפרסים!',
  'כל חבר חדש = +100 אסימונים ישירות אליך!',
  'מטבעות 50 קופצים בערוץ ל-30 שניות בלבד!',
  'מזל טוב! נסו לתפוס מטבעות למטה!',
];

export function HeroSection({
  title,
  currencyName,
  endDate,
  serverTimeOffsetMs,
  channelUrl,
  refCode,
  welcomeReward,
  onCelebrate,
}: HeroSectionProps) {
  const [nowMs, setNowMs] = useState(() => Date.now() + serverTimeOffsetMs);
  const [speechIndex, setSpeechIndex] = useState(0);
  const [isHopping, setIsHopping] = useState(false);
  const [poppedCoin, setPoppedCoin] = useState<number | null>(null);

  useEffect(() => {
    setNowMs(Date.now() + serverTimeOffsetMs);
    const interval = window.setInterval(() => {
      setNowMs(Date.now() + serverTimeOffsetMs);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [serverTimeOffsetMs]);

  const countdown = computeCountdown(endDate, nowMs);

  const handleZushaClick = () => {
    setSpeechIndex((prev) => (prev + 1) % ZUSHA_GREETINGS.length);
    setIsHopping(true);
    onCelebrate(0.32, 0.42, 65);
    window.setTimeout(() => setIsHopping(false), 580);
  };

  const handleOrbitCoinClick = (val: 10 | 20 | 50) => {
    setPoppedCoin(val);
    setIsHopping(true);
    setSpeechIndex(val === 50 ? 2 : val === 20 ? 1 : 3);
    onCelebrate(0.3, 0.38, val === 50 ? 75 : 40);
    window.setTimeout(() => {
      setPoppedCoin(null);
      setIsHopping(false);
    }, 520);
  };

  const countdownUnits = [
    { label: 'ימים', value: padTwo(countdown.days), isSeconds: false },
    { label: 'שעות', value: padTwo(countdown.hours), isSeconds: false },
    { label: 'דקות', value: padTwo(countdown.minutes), isSeconds: false },
    { label: 'שניות', value: padTwo(countdown.seconds), isSeconds: true },
  ];

  return (
    <section id="top" className="relative overflow-hidden text-white">
      {/* Blended Hero Banner Texture over the Full-Site Shifting Background */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src={ASSETS.heroBg}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center opacity-25 mix-blend-soft-light"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#022057]/45 via-transparent to-[#022057]/40" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Right Column: Oversized Headline, Short Punchline, Big Countdown, Big CTAs */}
          <div className="text-center lg:col-span-7 lg:text-right">
            <p className="text-base font-extrabold tracking-wide text-amber-300 sm:text-lg">
              ערוץ הלוח · חבר מביא חבר
            </p>

            <h1 className="text-balance mt-3 text-5xl font-extrabold leading-[1.06] tracking-tight text-white drop-shadow-sm sm:text-6xl lg:text-[4.5rem]">
              {title}
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-xl font-bold leading-snug text-blue-50 sm:text-2xl lg:mx-0">
              תופסים מטבעות · מצרפים חברים · זוכים בפרסים!
              {refCode && (
                <span className="mt-2 block text-amber-300">
                  מחכה לך מתנת הצטרפות של {welcomeReward} {currencyName}!
                </span>
              )}
            </p>

            {/* Oversized Live Digital Countdown */}
            <div className="mt-8" aria-label="ספירה לאחור לסיום המבצע">
              <p className="mb-3 text-base font-bold text-blue-100 sm:text-lg">
                {countdown.isExpired ? 'המבצע הסתיים!' : 'נשאר למבצע:'}
              </p>
              <div
                data-testid="countdown-timer"
                className="mx-auto grid max-w-lg grid-cols-4 gap-2.5 sm:gap-3.5 lg:mx-0"
              >
                {countdownUnits.map((unit) => (
                  <div
                    key={unit.label}
                    className="flex flex-col items-center justify-center rounded-2xl border border-white/20 bg-[#021b4a]/75 px-2 py-4 shadow-xl backdrop-blur-md transition-transform duration-150 hover:-translate-y-1 sm:py-5"
                  >
                    <span
                      key={unit.isSeconds ? unit.value : unit.label}
                      className={`tabular-nums text-3xl font-extrabold leading-none text-amber-300 sm:text-5xl ${
                        unit.isSeconds ? 'animate-digit-tick' : ''
                      }`}
                    >
                      {unit.value}
                    </span>
                    <span className="mt-2 text-sm font-bold text-blue-100 sm:text-base">
                      {unit.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Big Tactile Actions */}
            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
              <a
                href={channelUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="hero-primary-cta"
                className="group inline-flex min-h-[58px] w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-2xl bg-gradient-to-l from-amber-400 via-yellow-300 to-amber-400 px-8 py-4 text-xl font-extrabold text-blue-950 shadow-2xl shadow-amber-500/30 transition-all duration-150 hover:-translate-y-1 hover:scale-[1.02] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto sm:text-2xl"
              >
                <span>{refCode ? 'קבל 50 אסימונים מתנה' : 'הצטרפו עכשיו'}</span>
                <ArrowLeft
                  className="h-6 w-6 transition-transform duration-150 group-hover:-translate-x-1.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#mini-game"
                className="inline-flex min-h-[58px] w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-2xl border-2 border-white/35 bg-white/10 px-7 py-4 text-lg font-extrabold text-white backdrop-blur-md transition-all duration-150 hover:-translate-y-0.5 hover:bg-white/20 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 sm:w-auto sm:text-xl"
              >
                <Gamepad2 className="h-6 w-6 text-amber-300" aria-hidden="true" />
                <span>שחקו עכשיו</span>
              </a>
            </div>
          </div>

          {/* Left Column: Interactive Zusha + Clickable Orbiting Coins */}
          <div className="relative flex flex-col items-center lg:col-span-5">
            {/* Punchy Speech Bubble */}
            <div
              role="status"
              aria-live="polite"
              className="relative z-10 mb-5 max-w-sm rounded-2xl border-2 border-amber-300 bg-white px-6 py-4 text-center text-lg font-extrabold leading-snug text-blue-950 shadow-2xl sm:text-xl"
            >
              <span>{ZUSHA_GREETINGS[speechIndex]}</span>
              <span
                aria-hidden="true"
                className="absolute -bottom-2.5 left-1/2 h-5 w-5 -translate-x-1/2 rotate-45 border-b-2 border-r-2 border-amber-300 bg-white"
              />
            </div>

            {/* Interactive Zusha & Orbiting Coin Buttons */}
            <div className="relative flex items-center justify-center">
              <div
                aria-hidden="true"
                className="animate-halo absolute h-72 w-72 rounded-full bg-gradient-to-tr from-amber-400/40 via-yellow-300/25 to-blue-400/15 blur-2xl sm:h-80 sm:w-80"
              />

              {/* Clickable Orbiting Coin 50 */}
              <button
                type="button"
                onClick={() => handleOrbitCoinClick(50)}
                aria-label="הקפץ מטבע 50 ליד זושא"
                className="absolute -right-5 top-4 z-20 cursor-pointer rounded-full p-1 transition-transform hover:scale-115 active:scale-90 sm:-right-9"
              >
                <SmartImage
                  src={ASSETS.coin50}
                  alt="מטבע 50"
                  className={`h-16 w-16 object-contain drop-shadow-xl sm:h-20 sm:w-20 ${
                    poppedCoin === 50 ? 'animate-coin-spin-pop' : 'animate-coin-orbit'
                  }`}
                />
              </button>

              {/* Clickable Orbiting Coin 20 */}
              <button
                type="button"
                onClick={() => handleOrbitCoinClick(20)}
                aria-label="הקפץ מטבע 20 ליד זושא"
                className="absolute -left-4 top-12 z-20 cursor-pointer rounded-full p-1 transition-transform hover:scale-115 active:scale-90 sm:-left-8"
              >
                <SmartImage
                  src={ASSETS.coin20}
                  alt="מטבע 20"
                  className={`h-14 w-14 object-contain drop-shadow-xl sm:h-16 sm:w-16 ${
                    poppedCoin === 20 ? 'animate-coin-spin-pop' : 'animate-coin-orbit'
                  }`}
                  style={poppedCoin === 20 ? undefined : { animationDelay: '0.9s' }}
                />
              </button>

              {/* Clickable Orbiting Coin 10 */}
              <button
                type="button"
                onClick={() => handleOrbitCoinClick(10)}
                aria-label="הקפץ מטבע 10 ליד זושא"
                className="absolute bottom-5 -left-3 z-20 cursor-pointer rounded-full p-1 transition-transform hover:scale-115 active:scale-90 sm:-left-5"
              >
                <SmartImage
                  src={ASSETS.coin10}
                  alt="מטבע 10"
                  className={`h-13 w-13 object-contain drop-shadow-xl sm:h-15 sm:w-15 ${
                    poppedCoin === 10 ? 'animate-coin-spin-pop' : 'animate-coin-orbit'
                  }`}
                  style={poppedCoin === 10 ? undefined : { animationDelay: '1.6s' }}
                />
              </button>

              <button
                type="button"
                onClick={handleZushaClick}
                aria-label="לחץ על זושא להחלפת ברכה ולחגיגת קונפטי"
                className="group relative cursor-pointer rounded-full p-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"
              >
                <SmartImage
                  src={ASSETS.zusha}
                  alt="זושא — הדמות המלווה של מבצע האסימונים בערוץ הלוח"
                  fallbackLabel="זושא"
                  className={`relative z-10 h-64 w-64 object-contain drop-shadow-[0_22px_36px_rgba(0,0,0,0.48)] transition-transform duration-200 group-hover:scale-105 active:scale-95 sm:h-80 sm:w-80 ${
                    isHopping ? 'animate-zusha-hop' : 'animate-zusha-float'
                  }`}
                />
              </button>
            </div>

            <p className="mt-2 text-sm font-bold text-amber-200">
              לחצו על זושא או על המטבעות!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
