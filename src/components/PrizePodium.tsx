import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { ASSETS, getTrophyAsset } from '../constants/assets';
import type { CampaignPrize } from '../utils/campaign';
import { SmartImage } from './SmartImage';

interface PrizePodiumProps {
  prizes: CampaignPrize[];
  onCelebrate: (xRatio?: number, yRatio?: number, count?: number) => void;
}

export function PrizePodium({ prizes, onCelebrate }: PrizePodiumProps) {
  const [poppedRank, setPoppedRank] = useState<number | null>(null);

  const rank1 = prizes.find((p) => p.rank === 1) ?? prizes[0];
  const rank2 = prizes.find((p) => p.rank === 2) ?? prizes[1];
  const rank3 = prizes.find((p) => p.rank === 3) ?? prizes[2];

  const handleTrophyTap = (rank: number, xRatio: number) => {
    setPoppedRank(rank);
    onCelebrate(xRatio, 0.35, rank === 1 ? 85 : 50);
    window.setTimeout(() => setPoppedRank(null), 520);
  };

  return (
    <section
      id="prizes"
      aria-labelledby="prizes-heading"
      className="relative scroll-mt-20 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-[2rem] border border-white/25 bg-white/95 p-6 shadow-2xl backdrop-blur-md sm:p-10 lg:p-12">
          <div className="mx-auto flex max-w-3xl flex-col items-center justify-center gap-4 text-center sm:flex-row sm:text-right">
            <button
              type="button"
              onClick={() => handleTrophyTap(1, 0.5)}
              aria-label="זושא מניף את גביע המבצע"
              className="shrink-0 cursor-pointer rounded-2xl transition-transform hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500"
            >
              <SmartImage
                src={ASSETS.zushaTrophyGif}
                alt="זושא מניף את הגביע הזהוב"
                className="h-36 w-auto object-contain drop-shadow-[0_14px_24px_rgba(217,119,6,0.28)] sm:h-44"
              />
            </button>

            <div>
              <p className="text-base font-extrabold text-[#0343aa] sm:text-lg">
                פודיום הזוכים
              </p>
              <h2
                id="prizes-heading"
                className="text-balance mt-1 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl"
              >
                3 הפרסים הגדולים
              </h2>
              <p className="mt-2 text-lg font-bold text-slate-600 sm:text-xl">
                יותר אסימונים = יותר אחוזי זכייה!
              </p>
            </div>
          </div>

          {/* 3D Architectural Podium Stage */}
          <div className="relative mt-12 grid grid-cols-1 items-end gap-6 md:grid-cols-3 md:gap-5 lg:gap-7">
            {/* Rank 2 — Silver */}
            {rank2 && (
              <div className="order-2 flex flex-col items-center md:order-1">
                <div className="flex w-full flex-col items-center px-3 pb-5 text-center">
                  <button
                    type="button"
                    onClick={() => handleTrophyTap(2, 0.72)}
                    aria-label="חגוג את הפרס השני"
                    className="cursor-pointer rounded-full p-1 transition-transform hover:-translate-y-2 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0343aa]"
                  >
                    <SmartImage
                      src={getTrophyAsset(2)}
                      alt="גביע מקום שני"
                      className={`h-30 w-30 object-contain drop-shadow-[0_14px_20px_rgba(15,23,42,0.2)] sm:h-34 sm:w-34 ${
                        poppedRank === 2 ? 'animate-coin-spin-pop' : ''
                      }`}
                    />
                  </button>
                  <h3 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                    {rank2.title}
                  </h3>
                  {rank2.desc && (
                    <p className="mt-1 max-w-xs text-base font-semibold text-slate-600">
                      {rank2.desc}
                    </p>
                  )}
                </div>

                {/* 3D Silver Pedestal */}
                <div className="w-full drop-shadow-[0_18px_24px_rgba(15,23,42,0.14)] transition-transform duration-200 hover:-translate-y-1">
                  <div
                    aria-hidden="true"
                    className="h-6 w-full bg-gradient-to-b from-slate-100 via-slate-200 to-slate-300"
                    style={{ clipPath: 'polygon(7% 0%, 93% 0%, 100% 100%, 0% 100%)' }}
                  />
                  <div className="relative flex h-36 flex-col items-center justify-center rounded-b-2xl border-t border-white/80 bg-gradient-to-b from-slate-200 via-slate-300 to-slate-400 text-slate-800 md:h-44">
                    <span className="tabular-nums text-6xl font-extrabold leading-none">2</span>
                    <span className="mt-1.5 text-base font-extrabold text-slate-700">מקום שני</span>
                  </div>
                </div>
              </div>
            )}

            {/* Rank 1 — Gold Centerpiece */}
            {rank1 && (
              <div className="order-1 flex flex-col items-center md:order-2">
                <div className="relative flex w-full flex-col items-center px-3 pb-5 text-center">
                  <div
                    aria-hidden="true"
                    className="animate-halo pointer-events-none absolute top-0 h-52 w-52 rounded-full bg-gradient-to-tr from-amber-300/65 via-yellow-200/50 to-amber-400/20 blur-2xl"
                  />

                  <button
                    type="button"
                    onClick={() => handleTrophyTap(1, 0.5)}
                    aria-label="חגוג את הפרס הראשון בקונפטי"
                    className="group relative z-10 cursor-pointer rounded-full p-1 transition-transform hover:-translate-y-2 hover:scale-110 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500"
                  >
                    <SmartImage
                      src={getTrophyAsset(1)}
                      alt="גביע מקום ראשון"
                      className={`h-40 w-40 object-contain drop-shadow-[0_22px_32px_rgba(217,119,6,0.45)] sm:h-48 sm:w-48 ${
                        poppedRank === 1 ? 'animate-coin-spin-pop' : ''
                      }`}
                    />
                  </button>

                  <p className="relative z-10 mt-2 text-sm font-extrabold tracking-wide text-amber-700">
                    הפרס הראשי
                  </p>
                  <h3 className="relative z-10 mt-0.5 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                    {rank1.title}
                  </h3>
                  {rank1.desc && (
                    <p className="relative z-10 mt-1 max-w-xs text-base font-semibold text-slate-600 sm:text-lg">
                      {rank1.desc}
                    </p>
                  )}
                </div>

                {/* 3D Gold Pedestal */}
                <div className="w-full drop-shadow-[0_24px_34px_rgba(217,119,6,0.32)] transition-transform duration-200 hover:-translate-y-1.5">
                  <div
                    aria-hidden="true"
                    className="h-7 w-full bg-gradient-to-b from-yellow-100 via-yellow-300 to-amber-400"
                    style={{ clipPath: 'polygon(7% 0%, 93% 0%, 100% 100%, 0% 100%)' }}
                  />
                  <div className="relative flex h-44 flex-col items-center justify-center overflow-hidden rounded-b-2xl border-t border-yellow-200/90 bg-gradient-to-b from-amber-400 via-amber-500 to-amber-600 text-blue-950 md:h-56">
                    <div
                      aria-hidden="true"
                      className="animate-shimmer pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                    />
                    <span className="tabular-nums relative z-10 text-7xl font-extrabold leading-none text-white drop-shadow-[0_3px_6px_rgba(120,53,15,0.45)]">
                      1
                    </span>
                    <span className="relative z-10 mt-2 text-lg font-extrabold text-amber-50">
                      מקום ראשון
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Rank 3 — Royal-Blue Pedestal */}
            {rank3 && (
              <div className="order-3 flex flex-col items-center">
                <div className="flex w-full flex-col items-center px-3 pb-5 text-center">
                  <button
                    type="button"
                    onClick={() => handleTrophyTap(3, 0.28)}
                    aria-label="חגוג את הפרס השלישי"
                    className="cursor-pointer rounded-full p-1 transition-transform hover:-translate-y-2 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0343aa]"
                  >
                    <SmartImage
                      src={getTrophyAsset(3)}
                      alt="גביע מקום שלישי"
                      className={`h-26 w-26 object-contain drop-shadow-[0_14px_20px_rgba(15,23,42,0.18)] sm:h-30 sm:w-30 ${
                        poppedRank === 3 ? 'animate-coin-spin-pop' : ''
                      }`}
                    />
                  </button>
                  <h3 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                    {rank3.title}
                  </h3>
                  {rank3.desc && (
                    <p className="mt-1 max-w-xs text-base font-semibold text-slate-600">
                      {rank3.desc}
                    </p>
                  )}
                </div>

                {/* 3D Royal Pedestal */}
                <div className="w-full drop-shadow-[0_18px_24px_rgba(3,67,170,0.22)] transition-transform duration-200 hover:-translate-y-1">
                  <div
                    aria-hidden="true"
                    className="h-6 w-full bg-gradient-to-b from-blue-400 via-blue-500 to-[#1d4ed8]"
                    style={{ clipPath: 'polygon(7% 0%, 93% 0%, 100% 100%, 0% 100%)' }}
                  />
                  <div className="relative flex h-32 flex-col items-center justify-center rounded-b-2xl border-t border-blue-300/60 bg-gradient-to-b from-[#1d4ed8] via-[#0343aa] to-[#022d75] text-white md:h-36">
                    <span className="tabular-nums text-6xl font-extrabold leading-none text-amber-300">
                      3
                    </span>
                    <span className="mt-1.5 text-base font-extrabold text-blue-100">מקום שלישי</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Festive Upcoming Prizes Banner */}
          <div
            data-testid="more-prizes-banner"
            className="relative mt-12 overflow-hidden rounded-3xl border border-amber-300/70 bg-gradient-to-l from-[#022d75] via-[#0343aa] to-[#1d4ed8] p-6 text-white shadow-xl sm:px-9 sm:py-8"
          >
            <div
              aria-hidden="true"
              className="animate-shimmer pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-amber-300/20 to-transparent"
            />
            <div className="relative z-10 flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-right">
              <div className="flex flex-col items-center gap-4 sm:flex-row">
                <SmartImage
                  src={ASSETS.gift}
                  alt="קופסת מתנה חגיגית"
                  className="animate-coin-orbit h-18 w-18 shrink-0 object-contain drop-shadow-lg sm:h-22 sm:w-22"
                />
                <div>
                  <p className="flex items-center justify-center gap-1.5 text-base font-extrabold text-amber-300 sm:justify-start">
                    <Sparkles className="h-5 w-5" aria-hidden="true" />
                    <span>הפתעות נוספות בדרך</span>
                  </p>
                  <h3 className="mt-1 text-3xl font-extrabold text-white sm:text-4xl">
                    פרסים נוספים ייחשפו בקרוב!
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onCelebrate(0.5, 0.5, 70)}
                className="inline-flex min-h-[52px] shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-2xl bg-gradient-to-l from-amber-400 to-yellow-300 px-7 py-3 text-lg font-extrabold text-blue-950 shadow-lg transition-transform hover:-translate-y-0.5 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                חגגו איתנו!
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
