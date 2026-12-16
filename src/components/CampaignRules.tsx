import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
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
      className="scroll-mt-20 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-4 text-white sm:flex-row sm:items-end">
          <div>
            <p className="text-base font-extrabold text-amber-300 sm:text-lg">
              פשוט ושקוף
            </p>
            <h2
              id="rules-heading"
              className="text-balance mt-1 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              איך זוכים?
            </h2>
          </div>

          <a
            href={channelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[50px] shrink-0 items-center gap-2 whitespace-nowrap rounded-2xl bg-gradient-to-l from-amber-400 to-yellow-300 px-6 py-3 text-lg font-extrabold text-blue-950 shadow-lg transition-transform hover:-translate-y-0.5 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span>התחילו לצבור</span>
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          </a>
        </div>

        {/* High-Contrast Bold Editorial Bento Grid */}
        <div className="mt-9 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* 01. Friend Brings Friend */}
          <article className="flex flex-col justify-between rounded-[2rem] border border-white/25 bg-white/95 p-7 shadow-2xl backdrop-blur-md transition-transform duration-200 hover:-translate-y-1 sm:p-9 lg:col-span-7">
            <div>
              <p className="text-base font-extrabold text-[#0343aa]">01. חבר מביא חבר</p>
              <h3 className="mt-2 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
                <span className="tabular-nums text-[#0343aa]">
                  <span dir="ltr" className="inline-block">+{referralReward}</span> {currencyName}
                </span>{' '}
                על כל חבר חדש
              </h3>
              <p className="mt-2 text-lg font-bold text-slate-600">
                החבר נרשם וקורא 3 הודעות — שניכם מרוויחים מיד!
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
                  <p className="text-base font-bold text-slate-700">לך על כל חבר</p>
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
                  <p className="text-base font-bold text-slate-700">מתנה לחבר החדש</p>
                </div>
              </div>
            </div>
          </article>

          {/* 02. Daily 24h Bonus */}
          <article className="flex flex-col justify-between rounded-[2rem] border-2 border-amber-300/60 bg-[#021b4a]/85 p-7 text-white shadow-2xl backdrop-blur-md transition-transform duration-200 hover:-translate-y-1 sm:p-9 lg:col-span-5">
            <div>
              <p className="text-base font-extrabold text-amber-300">02. בונוס יומי (24 שעות)</p>
              <h3 className="mt-2 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                בונוס ענק למצרפים!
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

          {/* 03. Interactive 30-Second Coin Drops */}
          <article className="flex flex-col items-center justify-between gap-6 rounded-[2rem] border border-white/25 bg-white/95 p-7 shadow-2xl backdrop-blur-md sm:p-9 lg:col-span-12 lg:flex-row">
            <div className="text-center lg:text-right">
              <p className="text-base font-extrabold text-amber-700">03. מטר מטבעות חי</p>
              <h3 className="mt-1 text-3xl font-extrabold text-slate-900 sm:text-4xl">
                מטבעות 10 · 20 · 50 — ל-30 שניות בלבד!
              </h3>
              <p className="mt-2 text-lg font-bold text-slate-600">
                המהירים תופסים ראשונים בערוץ · לחצו על המטבעות להקפצה!
              </p>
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
