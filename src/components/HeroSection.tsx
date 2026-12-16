import { useEffect, useState } from 'react';
import { ArrowLeft, Share2 } from 'lucide-react';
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

const ZUSHA_WELCOME_BUBBLES = [
  'ברוכים הבאים! אני זושא — בואו לאסוף אסימונים ולהגדיל את אחוזי הזכייה בהגרלה!',
  'כל אסימון שתאספו מוסיף לכם עוד אחוזי זכייה בהגרלה הגדולה!',
  'קבלו עכשיו את הקישור האישי שלכם, צרפו חברים ותפסו מטבעות בערוץ!',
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
    setSpeechIndex((prev) => (prev + 1) % ZUSHA_WELCOME_BUBBLES.length);
    setIsHopping(true);
    onCelebrate(0.5, 0.35, 70);
    window.setTimeout(() => setIsHopping(false), 580);
  };

  const handleOrbitCoinClick = (val: 10 | 20 | 50) => {
    setPoppedCoin(val);
    setIsHopping(true);
    setSpeechIndex(val === 50 ? 1 : 2);
    onCelebrate(0.32, 0.38, val === 50 ? 75 : 42);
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
      {/* Subtle blended background texture over shifting full-site background */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src={ASSETS.heroBg}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center opacity-20 mix-blend-soft-light"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#022057]/40 via-transparent to-[#022057]/35" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 pb-12 pt-8 sm:px-6 lg:pb-16 lg:pt-14">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Zusha Welcome GIF — Shown FIRST on mobile and prominently beside welcome copy on desktop */}
          <div className="order-1 relative flex flex-col items-center lg:order-2 lg:col-span-5">
            {/* Welcome Speech Bubble */}
            <div
              role="status"
              aria-live="polite"
              className="relative z-10 mb-3 max-w-sm rounded-2xl border-2 border-amber-300 bg-white px-5 py-3.5 text-center text-lg font-extrabold leading-snug text-blue-950 shadow-2xl sm:text-xl"
            >
              <span>{ZUSHA_WELCOME_BUBBLES[speechIndex]}</span>
              <span
                aria-hidden="true"
                className="absolute -bottom-2.5 left-1/2 h-5 w-5 -translate-x-1/2 rotate-45 border-b-2 border-r-2 border-amber-300 bg-white"
              />
            </div>

            {/* Animated Welcome Zusha GIF + Clickable Orbiting Coins */}
            <div className="relative flex items-center justify-center">
              <div
                aria-hidden="true"
                className="animate-halo absolute h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(253,224,71,0.38)_0%,rgba(245,158,11,0.1)_55%,transparent_75%)] sm:h-80 sm:w-80"
              />

              <button
                type="button"
                onClick={() => handleOrbitCoinClick(50)}
                aria-label="הקפץ מטבע 50 ליד זושא"
                className="absolute -right-2 top-4 z-20 cursor-pointer rounded-full p-1 transition-transform hover:scale-115 active:scale-90 sm:-right-4"
              >
                <SmartImage
                  src={ASSETS.coin50}
                  alt="מטבע 50"
                  className={`h-14 w-14 object-contain drop-shadow-xl sm:h-18 sm:w-18 ${
                    poppedCoin === 50 ? 'animate-coin-spin-pop' : 'animate-coin-orbit'
                  }`}
                />
              </button>

              <button
                type="button"
                onClick={() => handleOrbitCoinClick(20)}
                aria-label="הקפץ מטבע 20 ליד זושא"
                className="absolute -left-2 top-10 z-20 cursor-pointer rounded-full p-1 transition-transform hover:scale-115 active:scale-90 sm:-left-4"
              >
                <SmartImage
                  src={ASSETS.coin20}
                  alt="מטבע 20"
                  className={`h-13 w-13 object-contain drop-shadow-xl sm:h-16 sm:w-16 ${
                    poppedCoin === 20 ? 'animate-coin-spin-pop' : 'animate-coin-orbit'
                  }`}
                  style={poppedCoin === 20 ? undefined : { animationDelay: '0.9s' }}
                />
              </button>

              <button
                type="button"
                onClick={() => handleOrbitCoinClick(10)}
                aria-label="הקפץ מטבע 10 ליד זושא"
                className="absolute bottom-4 -left-1 z-20 cursor-pointer rounded-full p-1 transition-transform hover:scale-115 active:scale-90"
              >
                <SmartImage
                  src={ASSETS.coin10}
                  alt="מטבע 10"
                  className={`h-12 w-12 object-contain drop-shadow-xl sm:h-14 sm:w-14 ${
                    poppedCoin === 10 ? 'animate-coin-spin-pop' : 'animate-coin-orbit'
                  }`}
                  style={poppedCoin === 10 ? undefined : { animationDelay: '1.6s' }}
                />
              </button>

              <button
                type="button"
                onClick={handleZushaClick}
                aria-label="לחץ על זושא להחלפת ברכה ולחגיגת קונפטי"
                className="group relative cursor-pointer rounded-3xl p-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"
              >
                <SmartImage
                  src={ASSETS.zushaWelcomeGif}
                  alt="זושא מברך ברוכים הבאים למבצע האסימונים"
                  fallbackLabel="זושא"
                  className={`relative z-10 h-60 w-auto max-w-[330px] object-contain drop-shadow-[0_20px_32px_rgba(0,0,0,0.45)] transition-transform duration-200 group-hover:scale-105 active:scale-95 sm:h-76 sm:max-w-[420px] ${
                    isHopping ? 'animate-zusha-hop' : ''
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Welcome Message + Raffle Odds Pitch + GIANT Personal Referral Link CTA */}
          <div className="order-2 text-center lg:order-1 lg:col-span-7 lg:text-right">
            <p className="text-lg font-extrabold text-amber-300 sm:text-xl">
              ברוכים הבאים לערוץ הלוח!
            </p>

            <h1 className="text-balance mt-2 text-5xl font-extrabold leading-[1.06] tracking-tight text-white drop-shadow-sm sm:text-6xl lg:text-[4.25rem]">
              {title}
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-xl font-bold leading-snug text-blue-50 sm:text-2xl lg:mx-0">
              אוספים {currencyName} ומוסיפים לעצמכם{' '}
              <span className="text-amber-300 underline decoration-amber-300/60 decoration-4 underline-offset-4">
                עוד אחוזי זכייה בהגרלה הגדולה!
              </span>
              {refCode && (
                <span className="mt-2 block text-amber-200">
                  הוזמנת ע״י חבר — מחכים לך {welcomeReward} {currencyName} מתנת הצטרפות!
                </span>
              )}
            </p>

            {/* GIANT Primary CTA: Get Personal Referral Link */}
            <div className="mt-7">
              <a
                href={channelUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="hero-primary-cta"
                className="group relative inline-flex min-h-[68px] w-full items-center justify-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-l from-amber-400 via-yellow-300 to-amber-400 px-6 py-4 text-center text-xl font-extrabold leading-tight text-blue-950 shadow-2xl shadow-amber-500/35 transition-all duration-150 hover:-translate-y-1 hover:scale-[1.02] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-8 sm:text-2xl"
              >
                <span
                  aria-hidden="true"
                  className="animate-shimmer pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                />
                <Share2 className="relative z-10 h-7 w-7 shrink-0" aria-hidden="true" />
                <span className="relative z-10">
                  קבלו את הקישור האישי שלכם לצירוף חברים נוספים
                </span>
                <ArrowLeft
                  className="relative z-10 h-7 w-7 shrink-0 transition-transform duration-150 group-hover:-translate-x-1.5"
                  aria-hidden="true"
                />
              </a>
            </div>

            {/* Live Digital Countdown */}
            <div className="mt-7" aria-label="ספירה לאחור לסיום המבצע">
              <p className="mb-2.5 text-base font-bold text-blue-100">
                {countdown.isExpired ? 'המבצע הסתיים!' : 'נשאר עד להגרלה:'}
              </p>
              <div
                data-testid="countdown-timer"
                className="mx-auto grid max-w-lg grid-cols-4 gap-2.5 sm:gap-3 lg:mx-0"
              >
                {countdownUnits.map((unit) => (
                  <div
                    key={unit.label}
                    className="flex flex-col items-center justify-center rounded-2xl border border-white/20 bg-[#021b4a]/75 px-2 py-3.5 shadow-xl backdrop-blur-md transition-transform duration-150 hover:-translate-y-1 sm:py-4"
                  >
                    <span
                      key={unit.isSeconds ? unit.value : unit.label}
                      className={`tabular-nums text-3xl font-extrabold leading-none text-amber-300 sm:text-4xl ${
                        unit.isSeconds ? 'animate-digit-tick' : ''
                      }`}
                    >
                      {unit.value}
                    </span>
                    <span className="mt-1.5 text-sm font-bold text-blue-100 sm:text-base">
                      {unit.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
