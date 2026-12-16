import { useState } from 'react';
import { ArrowDown, ArrowLeft } from 'lucide-react';
import { ASSETS } from '../constants/assets';
import { SmartImage } from './SmartImage';

interface CampaignRulesProps {
  currencyName: string;
  referralReward: number;
  welcomeReward: number;
  tier10Bonus: number;
  tier20Bonus: number;
  channelUrl: string;
  onCelebrate: (xRatio?: number, yRatio?: number, count?: number) => void;
}

export function CampaignRules({
  currencyName,
  referralReward,
  welcomeReward,
  tier10Bonus,
  tier20Bonus,
  channelUrl,
  onCelebrate,
}: CampaignRulesProps) {
  const [poppedValue, setPoppedValue] = useState<number | null>(null);

  const handlePreviewCoinTap = (value: number) => {
    setPoppedValue(value);
    onCelebrate(0.5, 0.55, value === 50 ? 55 : 28);
    window.setTimeout(() => setPoppedValue(null), 550);
  };

  return (
    <section
      id="rules"
      aria-labelledby="rules-heading"
      className="scroll-mt-20 py-10 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header with Zusha Pointing GIF pointing right down at the 2 ways */}
        <div className="flex flex-col items-center justify-between gap-4 text-center text-white sm:flex-row sm:text-right">
          <div>
            <p className="text-lg font-extrabold text-amber-300">
              2 דרכים קלות לצבור {currencyName}
            </p>
            <h2
              id="rules-heading"
              className="text-balance mt-1 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              איך מקבלים אסימונים?
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onCelebrate(0.25, 0.4, 50)}
            aria-label="זושא מצביע על דרכי איסוף האסימונים"
            className="shrink-0 cursor-pointer rounded-2xl transition-transform hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"
          >
            <SmartImage
              src={ASSETS.zushaPointingGif}
              alt="זושא מצביע למטה על ההסברים"
              className="h-36 w-auto object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.4)] sm:h-44"
            />
          </button>
        </div>

        {/* High-Contrast 2-Way Bento Grid */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* 01. Friend Brings Friend */}
          <article className="flex flex-col justify-between rounded-[2rem] border border-white/25 bg-white/95 p-7 shadow-2xl backdrop-blur-md transition-transform duration-200 hover:-translate-y-1 sm:p-9 lg:col-span-7">
            <div>
              <p className="text-base font-extrabold text-[#0343aa]">01. צירוף חברים נוספים</p>
              <h3 className="mt-2 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
                <span className="tabular-nums text-[#0343aa]">
                  <span dir="ltr" className="inline-block">+{referralReward}</span> {currencyName}
                </span>{' '}
                על כל חבר חדש
              </h3>
              <p className="mt-2.5 text-lg font-bold text-slate-600 sm:text-xl">
                שתפו את הקישור האישי שלכם — החבר מצטרף וקורא 3 הודעות ושניכם מקבלים אסימונים!
              </p>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-5 border-t border-slate-200 pt-6 sm:grid-cols-2">
              <div className="flex items-center gap-4">
                <SmartImage
                  src={ASSETS.wallet}
                  alt="ארנק אסימונים"
                  className="h-16 w-16 shrink-0 object-contain"
                />
                <div>
                  <p className="tabular-nums text-3xl font-extrabold text-[#0343aa]">
                    <span dir="ltr" className="inline-block">+{referralReward}</span>
                  </p>
                  <p className="text-base font-bold text-slate-700">לך על כל חבר חדש</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <SmartImage
                  src={ASSETS.gift}
                  alt="מתנת הצטרפות לחבר"
                  className="h-16 w-16 shrink-0 object-contain"
                />
                <div>
                  <p className="tabular-nums text-3xl font-extrabold text-amber-600">
                    <span dir="ltr" className="inline-block">+{welcomeReward}</span>
                  </p>
                  <p className="text-base font-bold text-slate-700">מתנה לחבר המצטרף</p>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <a
                href={channelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap rounded-xl bg-[#0343aa] px-6 py-3 text-lg font-extrabold text-white shadow-md transition-transform hover:-translate-y-0.5 hover:bg-[#022d75]"
              >
                <span>לקבלת הקישור האישי</span>
                <ArrowLeft className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </article>

          {/* 02. Daily 24h Bonus */}
          <article className="flex flex-col justify-between rounded-[2rem] border-2 border-amber-300/60 bg-[#021b4a]/85 p-7 text-white shadow-2xl backdrop-blur-md transition-transform duration-200 hover:-translate-y-1 sm:p-9 lg:col-span-5">
            <div>
              <p className="text-base font-extrabold text-amber-300">בונוס יומי ב-24 שעות</p>
              <h3 className="mt-2 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                מצרפים יותר? הבונוס קופץ!
              </h3>
            </div>

            <div className="mt-6 space-y-4 border-t border-white/15 pt-5">
              <div className="flex items-center justify-between gap-4 py-1">
                <p className="text-xl font-extrabold text-white">10 חברים ב-24 ש׳</p>
                <span
                  dir="ltr"
                  className="tabular-nums shrink-0 text-4xl font-extrabold text-amber-300"
                >
                  +{tier10Bonus}
                </span>
              </div>

              <div className="h-px bg-white/15" aria-hidden="true" />

              <div className="flex items-center justify-between gap-4 py-1">
                <p className="text-xl font-extrabold text-white">20 חברים ב-24 ש׳</p>
                <span
                  dir="ltr"
                  className="tabular-nums shrink-0 text-4xl font-extrabold text-yellow-300"
                >
                  +{tier20Bonus}
                </span>
              </div>
            </div>
          </article>

          {/* 03. Catching Coins Zusha Drops While Reading Channel Messages */}
          <article className="flex flex-col items-center justify-between gap-6 rounded-[2rem] border border-white/25 bg-white/95 p-7 shadow-2xl backdrop-blur-md sm:p-9 lg:col-span-12 lg:flex-row">
            <div className="text-center lg:text-right">
              <p className="text-base font-extrabold text-amber-700">
                02. תפיסת אסימונים בזמן הצפייה בערוץ
              </p>
              <h3 className="mt-1.5 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
                זושא מחלק אסימונים בזמן הצפייה בהודעות בערוץ!
              </h3>
              <p className="mt-2 text-lg font-bold text-slate-600 sm:text-xl">
                מטבעות 10 · 20 · 50 קופצים בהפתעה ל-30 שניות — תפסו והגדילו את סיכויי הזכייה!
              </p>

              <div className="mt-5 flex justify-center lg:justify-start">
                <a
                  href="#mini-game"
                  className="inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap rounded-xl bg-amber-100 px-5 py-2.5 text-base font-extrabold text-amber-950 transition-colors hover:bg-amber-200"
                >
                  <span>נסו לתפוס אסימונים עכשיו למטה</span>
                  <ArrowDown className="h-5 w-5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-5 sm:gap-8">
              {[
                { value: 10, src: ASSETS.coin10, label: '10' },
                { value: 20, src: ASSETS.coin20, label: '20' },
                { value: 50, src: ASSETS.coin50, label: '50' },
              ].map((coin) => (
                <button
                  key={coin.value}
                  type="button"
                  onClick={() => handlePreviewCoinTap(coin.value)}
                  aria-label={`הקפץ מטבע ${coin.value} ${currencyName}`}
                  className="group relative flex cursor-pointer flex-col items-center rounded-2xl p-2 text-center transition-transform hover:-translate-y-1.5 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0343aa]"
                >
                  {poppedValue === coin.value && (
                    <span
                      dir="ltr"
                      aria-hidden="true"
                      className="animate-score-float pointer-events-none absolute -top-2 left-1/2 text-2xl font-extrabold text-amber-600"
                    >
                      +{coin.value}
                    </span>
                  )}
                  <SmartImage
                    src={coin.src}
                    alt={`מטבע ${coin.label} ${currencyName}`}
                    className={`h-20 w-20 object-contain drop-shadow-lg sm:h-24 sm:w-24 ${
                      poppedValue === coin.value ? 'animate-coin-spin-pop' : ''
                    }`}
                  />
                  <span className="tabular-nums mt-2 text-base font-extrabold text-slate-800 sm:text-lg">
                    {coin.label} {currencyName}
                  </span>
                </button>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
