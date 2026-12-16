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
  'שלום עליכם! אני זושא — בואו נאסוף אסימונים ונכבוש את הפודיום!',
  'טיפ מזושא: כל חבר שמצטרף מזכה אתכם ב-100 אסימונים שלמים!',
  'שמעתם את הצלצול? בערוץ קופצים מטבעות של 50 אסימונים ל-30 שניות!',
  'לחצתם עליי למזל טוב! עכשיו קדימה למשחק ההדגמה למטה!',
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
    onCelebrate(0.32, 0.42, 55);
    window.setTimeout(() => setIsHopping(false), 580);
  };

  const countdownUnits = [
    { label: 'ימים', value: padTwo(countdown.days) },
    { label: 'שעות', value: padTwo(countdown.hours) },
    { label: 'דקות', value: padTwo(countdown.minutes) },
    { label: 'שניות', value: padTwo(countdown.seconds) },
  ];

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#022d75] text-white"
    >
      {/* Full-bleed campaign background with measured deep royal contrast scrim */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src={ASSETS.heroBg}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-bl from-[#022563]/95 via-[#0343aa]/85 to-[#011d4f]/95" />
        <div
          className="absolute -left-24 top-1/4 h-96 w-96 rounded-full bg-amber-400/15 blur-3xl"
        />
        <div
          className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-blue-400/20 blur-3xl"
        />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Right Column (Primary message, Countdown, CTAs) */}
          <div className="text-center lg:col-span-7 lg:text-right">
            <p className="text-sm font-bold tracking-wide text-amber-300 sm:text-base">
              ערוץ הלוח · מבצע האסימונים וחבר מביא חבר
            </p>

            <h1 className="text-balance mt-3 text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
              {title}
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-blue-100 sm:text-lg lg:mx-0">
              תופסים מטבעות של 10, 20 ו-50 {currencyName} בזמן אמת, מצרפים חברים לערוץ הלוח
              ומתחרים על 3 הפרסים הגדולים בטבלת המובילים החיה.
              {refCode && (
                <span className="mt-1 block font-bold text-amber-300">
                  קוד ההזמנה שלך הופעל — מחכה לך מתנת הצטרפות של {welcomeReward} {currencyName}!
                </span>
              )}
            </p>

            {/* Live Digital Countdown */}
            <div className="mt-8" aria-label="ספירה לאחור לסיום המבצע">
              <p className="mb-3 text-sm font-semibold text-blue-200">
                {countdown.isExpired ? 'המבצע הסתיים — תודה לכל המשתתפים!' : 'הזמן שנותר לסיום המבצע'}
              </p>
              <div
                data-testid="countdown-timer"
                className="mx-auto grid max-w-md grid-cols-4 gap-2.5 sm:gap-3 lg:mx-0"
              >
                {countdownUnits.map((unit) => (
                  <div
                    key={unit.label}
                    className="flex flex-col items-center justify-center rounded-2xl border border-white/15 bg-[#022159]/80 px-2 py-3.5 shadow-lg backdrop-blur-sm sm:py-4"
                  >
                    <span className="tabular-nums text-2xl font-extrabold leading-none text-amber-300 sm:text-4xl">
                      {unit.value}
                    </span>
                    <span className="mt-1.5 text-xs font-semibold text-blue-100 sm:text-sm">
                      {unit.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Primary & Secondary Actions */}
            <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row lg:justify-start">
              <a
                href={channelUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="hero-primary-cta"
                className="group inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-xl bg-gradient-to-l from-amber-400 via-yellow-300 to-amber-400 px-7 py-3.5 text-lg font-extrabold text-blue-950 shadow-xl shadow-amber-500/25 transition-all duration-150 hover:-translate-y-0.5 hover:shadow-amber-400/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
              >
                <span>
                  {refCode ? 'התחבר וקבל 50 אסימונים מתנה' : 'הצטרפו עכשיו לערוץ הלוח'}
                </span>
                <ArrowLeft
                  className="h-5 w-5 transition-transform duration-150 group-hover:-translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#mini-game"
                className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-base font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 sm:w-auto"
              >
                <Gamepad2 className="h-5 w-5 text-amber-300" aria-hidden="true" />
                <span>נסו לתפוס מטבעות</span>
              </a>
            </div>
          </div>

          {/* Left Column (Zusha Mascot Stage with Speech Bubble & Orbiting Coins) */}
          <div className="relative flex flex-col items-center lg:col-span-5">
            {/* Zusha Interactive Speech Bubble */}
            <div
              role="status"
              aria-live="polite"
              className="relative z-10 mb-4 max-w-xs rounded-2xl border border-amber-200 bg-white px-5 py-3.5 text-center text-sm font-bold leading-snug text-blue-950 shadow-xl sm:max-w-sm sm:text-base"
            >
              <span>{ZUSHA_GREETINGS[speechIndex]}</span>
              <span
                aria-hidden="true"
                className="absolute -bottom-2 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 border-b border-r border-amber-200 bg-white"
              />
            </div>

            {/* Interactive Zusha Figure */}
            <div className="relative flex items-center justify-center">
              {/* Warm golden aura behind Zusha */}
              <div
                aria-hidden="true"
                className="animate-halo absolute h-64 w-64 rounded-full bg-gradient-to-tr from-amber-400/35 via-yellow-300/20 to-blue-400/15 blur-2xl sm:h-72 sm:w-72"
              />

              {/* Floating decorative coins around Zusha */}
              <SmartImage
                src={ASSETS.coin50}
                alt=""
                aria-hidden="true"
                className="animate-coin-orbit pointer-events-none absolute -right-4 top-6 h-14 w-14 object-contain drop-shadow-lg sm:-right-8 sm:h-16 sm:w-16"
              />
              <SmartImage
                src={ASSETS.coin20}
                alt=""
                aria-hidden="true"
                className="animate-coin-orbit pointer-events-none absolute -left-3 top-14 h-12 w-12 object-contain drop-shadow-lg sm:-left-6 sm:h-14 sm:w-14"
                style={{ animationDelay: '0.9s' }}
              />
              <SmartImage
                src={ASSETS.coin10}
                alt=""
                aria-hidden="true"
                className="animate-coin-orbit pointer-events-none absolute bottom-6 -left-2 h-11 w-11 object-contain drop-shadow-lg sm:h-12 sm:w-12"
                style={{ animationDelay: '1.6s' }}
              />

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
                  className={`relative z-10 h-60 w-60 object-contain drop-shadow-[0_18px_32px_rgba(0,0,0,0.45)] transition-transform duration-200 group-hover:scale-105 sm:h-72 sm:w-72 ${
                    isHopping ? 'animate-zusha-hop' : 'animate-zusha-float'
                  }`}
                />
              </button>
            </div>

            <p className="mt-2 text-xs font-semibold text-blue-200">
              לחצו על זושא לברכה מפתיעה וקונפטי
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
