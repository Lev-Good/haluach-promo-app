import { Sparkles } from 'lucide-react';
import { ASSETS, getTrophyAsset } from '../constants/assets';
import type { CampaignPrize } from '../utils/campaign';
import { SmartImage } from './SmartImage';

interface PrizePodiumProps {
  prizes: CampaignPrize[];
  onCelebrate: (xRatio?: number, yRatio?: number, count?: number) => void;
}

export function PrizePodium({ prizes, onCelebrate }: PrizePodiumProps) {
  const rank1 = prizes.find((p) => p.rank === 1) ?? prizes[0];
  const rank2 = prizes.find((p) => p.rank === 2) ?? prizes[1];
  const rank3 = prizes.find((p) => p.rank === 3) ?? prizes[2];

  return (
    <section
      id="prizes"
      aria-labelledby="prizes-heading"
      className="relative scroll-mt-20 overflow-hidden bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold text-[#0343aa]">
            פודיום הזוכים · 3 הפרסים הגדולים
          </p>
          <h2
            id="prizes-heading"
            className="text-balance mt-1.5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
          >
            הפרסים שמחכים למובילי המבצע
          </h2>
          <p className="mt-2.5 text-base text-slate-600">
            שלושת הגולשים שיסיימו בראש טבלת האסימונים בתום המבצע יעלו אל הפודיום ויזכו בפרסים
            היוקרתיים.
          </p>
        </div>

        {/* 3D Architectural Podium Stage */}
        <div className="relative mt-14 grid grid-cols-1 items-end gap-6 md:grid-cols-3 md:gap-4 lg:gap-6">
          {/* Rank 2 — Silver (shown 2nd on mobile, right-side flank in RTL desktop) */}
          {rank2 && (
            <div className="order-2 flex flex-col items-center md:order-1">
              <div className="flex w-full flex-col items-center px-3 pb-5 text-center">
                <SmartImage
                  src={getTrophyAsset(2)}
                  alt="גביע מקום שני"
                  className="h-28 w-28 object-contain drop-shadow-[0_14px_20px_rgba(15,23,42,0.2)] transition-transform duration-200 hover:-translate-y-1.5 sm:h-32 sm:w-32"
                />
                <h3 className="mt-4 text-xl font-extrabold text-slate-900">{rank2.title}</h3>
                {rank2.desc && (
                  <p className="mt-1.5 max-w-xs text-sm leading-relaxed text-slate-600">
                    {rank2.desc}
                  </p>
                )}
              </div>

              {/* 3D Silver Pedestal */}
              <div className="w-full drop-shadow-[0_18px_24px_rgba(15,23,42,0.14)]">
                <div
                  aria-hidden="true"
                  className="h-6 w-full bg-gradient-to-b from-slate-100 via-slate-200 to-slate-300"
                  style={{ clipPath: 'polygon(7% 0%, 93% 0%, 100% 100%, 0% 100%)' }}
                />
                <div className="relative flex h-36 flex-col items-center justify-center rounded-b-2xl border-t border-white/80 bg-gradient-to-b from-slate-200 via-slate-300 to-slate-400 text-slate-800 md:h-44">
                  <span className="tabular-nums text-5xl font-extrabold leading-none drop-shadow-xs">
                    2
                  </span>
                  <span className="mt-1.5 text-sm font-bold text-slate-700">מקום שני</span>
                </div>
              </div>
            </div>
          )}

          {/* Rank 1 — Gold Centerpiece (shown 1st on mobile, tall center in desktop with golden halo) */}
          {rank1 && (
            <div className="order-1 flex flex-col items-center md:order-2">
              <div className="relative flex w-full flex-col items-center px-3 pb-5 text-center">
                {/* Radiant Golden Halo */}
                <div
                  aria-hidden="true"
                  className="animate-halo pointer-events-none absolute top-0 h-48 w-48 rounded-full bg-gradient-to-tr from-amber-300/60 via-yellow-200/45 to-amber-400/20 blur-2xl"
                />

                <button
                  type="button"
                  onClick={() => onCelebrate(0.5, 0.35, 70)}
                  aria-label="חגוג את הפרס הראשון בקונפטי"
                  className="group relative z-10 cursor-pointer rounded-full p-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500"
                >
                  <SmartImage
                    src={getTrophyAsset(1)}
                    alt="גביע מקום ראשון"
                    className="h-36 w-36 object-contain drop-shadow-[0_20px_30px_rgba(217,119,6,0.42)] transition-transform duration-200 group-hover:-translate-y-2 group-hover:scale-105 sm:h-44 sm:w-44"
                  />
                </button>

                <p className="relative z-10 mt-3 text-xs font-extrabold tracking-wide text-amber-700">
                  הפרס הראשי
                </p>
                <h3 className="relative z-10 mt-1 text-2xl font-extrabold text-slate-900">
                  {rank1.title}
                </h3>
                {rank1.desc && (
                  <p className="relative z-10 mt-1.5 max-w-xs text-sm leading-relaxed text-slate-600 sm:text-base">
                    {rank1.desc}
                  </p>
                )}
              </div>

              {/* 3D Gold Pedestal */}
              <div className="w-full drop-shadow-[0_24px_34px_rgba(217,119,6,0.3)]">
                <div
                  aria-hidden="true"
                  className="h-7 w-full bg-gradient-to-b from-yellow-100 via-yellow-300 to-amber-400"
                  style={{ clipPath: 'polygon(7% 0%, 93% 0%, 100% 100%, 0% 100%)' }}
                />
                <div className="relative flex h-44 flex-col items-center justify-center overflow-hidden rounded-b-2xl border-t border-yellow-200/90 bg-gradient-to-b from-amber-400 via-amber-500 to-amber-600 text-blue-950 md:h-56">
                  <div
                    aria-hidden="true"
                    className="animate-shimmer pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                  />
                  <span className="tabular-nums relative z-10 text-6xl font-extrabold leading-none text-white drop-shadow-[0_3px_6px_rgba(120,53,15,0.45)]">
                    1
                  </span>
                  <span className="relative z-10 mt-2 text-base font-extrabold text-amber-50">
                    מקום ראשון
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Rank 3 — Royal-Blue Pedestal (shown 3rd on mobile, left-side flank in RTL desktop) */}
          {rank3 && (
            <div className="order-3 flex flex-col items-center">
              <div className="flex w-full flex-col items-center px-3 pb-5 text-center">
                <SmartImage
                  src={getTrophyAsset(3)}
                  alt="גביע מקום שלישי"
                  className="h-24 w-24 object-contain drop-shadow-[0_14px_20px_rgba(15,23,42,0.18)] transition-transform duration-200 hover:-translate-y-1.5 sm:h-28 sm:w-28"
                />
                <h3 className="mt-4 text-xl font-extrabold text-slate-900">{rank3.title}</h3>
                {rank3.desc && (
                  <p className="mt-1.5 max-w-xs text-sm leading-relaxed text-slate-600">
                    {rank3.desc}
                  </p>
                )}
              </div>

              {/* 3D Royal Pedestal */}
              <div className="w-full drop-shadow-[0_18px_24px_rgba(3,67,170,0.22)]">
                <div
                  aria-hidden="true"
                  className="h-6 w-full bg-gradient-to-b from-blue-400 via-blue-500 to-[#1d4ed8]"
                  style={{ clipPath: 'polygon(7% 0%, 93% 0%, 100% 100%, 0% 100%)' }}
                />
                <div className="relative flex h-32 flex-col items-center justify-center rounded-b-2xl border-t border-blue-300/60 bg-gradient-to-b from-[#1d4ed8] via-[#0343aa] to-[#022d75] text-white md:h-36">
                  <span className="tabular-nums text-5xl font-extrabold leading-none text-amber-300 drop-shadow-xs">
                    3
                  </span>
                  <span className="mt-1.5 text-sm font-bold text-blue-100">מקום שלישי</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Festive Upcoming Prizes Banner */}
        <div
          data-testid="more-prizes-banner"
          className="relative mt-12 overflow-hidden rounded-2xl border border-amber-300/70 bg-gradient-to-l from-[#022d75] via-[#0343aa] to-[#1d4ed8] p-6 text-white shadow-lg sm:px-8 sm:py-7"
        >
          <div
            aria-hidden="true"
            className="animate-shimmer pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-amber-300/15 to-transparent"
          />
          <div className="relative z-10 flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-right">
            <div className="flex flex-col items-center gap-4 sm:flex-row">
              <SmartImage
                src={ASSETS.gift}
                alt="קופסת מתנה חגיגית"
                className="animate-coin-orbit h-16 w-16 shrink-0 object-contain drop-shadow-lg sm:h-20 sm:w-20"
              />
              <div>
                <p className="flex items-center justify-center gap-1.5 text-sm font-bold text-amber-300 sm:justify-start">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>הפתעות נוספות בדרך</span>
                </p>
                <h3 className="mt-1 text-2xl font-extrabold text-white sm:text-3xl">
                  פרסים נוספים ייחשפו בקרוב!
                </h3>
                <p className="mt-1 text-sm text-blue-100 sm:text-base">
                  שווה להישאר בערוץ הלוח ולצבור אסימונים כבר מהיום — ההפתעות הבאות יחולקו בין
                  המשתתפים הפעילים.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onCelebrate(0.5, 0.5, 55)}
              className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-xl bg-amber-400 px-5 py-2.5 text-sm font-extrabold text-blue-950 shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              חגגו איתנו!
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
