import { useState } from 'react';
import { ArrowLeft, RefreshCw, Trophy, Users } from 'lucide-react';
import { ASSETS, getTrophyAsset } from '../constants/assets';
import { calculateProgressPercent, type LeaderboardEntry } from '../utils/campaign';
import { SmartImage } from './SmartImage';

interface LeaderboardSectionProps {
  topCoins: LeaderboardEntry[];
  topRefs: LeaderboardEntry[];
  currencyName: string;
  channelUrl: string;
  isLoading: boolean;
  errorMessage: string | null;
  onRefresh: () => void;
}

type LeaderboardTab = 'coins' | 'refs';

export function LeaderboardSection({
  topCoins,
  topRefs,
  currencyName,
  channelUrl,
  isLoading,
  errorMessage,
  onRefresh,
}: LeaderboardSectionProps) {
  const [activeTab, setActiveTab] = useState<LeaderboardTab>('coins');

  const entries = activeTab === 'coins' ? topCoins : topRefs;
  const maxMetric = entries.reduce((max, item) => {
    const val = activeTab === 'coins' ? item.coins : item.referrals_count;
    return val > max ? val : max;
  }, 0);

  return (
    <section
      id="leaderboard"
      aria-labelledby="leaderboard-heading"
      className="scroll-mt-20 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-bold text-[#0343aa]">דירוג בזמן אמת · מתעדכן ישירות מהערוץ</p>
            <h2
              id="leaderboard-heading"
              className="text-balance mt-1.5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
            >
              טבלת המובילים החיה
            </h2>
          </div>

          <button
            type="button"
            onClick={onRefresh}
            disabled={isLoading}
            className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-bold text-slate-700 transition-colors hover:bg-slate-100 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0343aa]"
          >
            <RefreshCw
              className={`h-4 w-4 text-[#0343aa] ${isLoading ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            <span>רענן נתונים</span>
          </button>
        </div>

        {/* Segmented Tab Switcher */}
        <div
          role="tablist"
          aria-label="בחירת טבלת מובילים"
          className="mt-8 grid grid-cols-2 gap-1.5 rounded-2xl bg-slate-100 p-1.5 sm:inline-grid sm:min-w-[380px]"
        >
          <button
            type="button"
            role="tab"
            id="tab-coins"
            aria-selected={activeTab === 'coins'}
            aria-controls="panel-leaderboard"
            onClick={() => setActiveTab('coins')}
            className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-extrabold transition-all duration-150 sm:text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0343aa] ${
              activeTab === 'coins'
                ? 'bg-[#0343aa] text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Trophy className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
            <span>מובילי האסימונים</span>
          </button>

          <button
            type="button"
            role="tab"
            id="tab-refs"
            aria-selected={activeTab === 'refs'}
            aria-controls="panel-leaderboard"
            onClick={() => setActiveTab('refs')}
            className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-extrabold transition-all duration-150 sm:text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0343aa] ${
              activeTab === 'refs'
                ? 'bg-[#0343aa] text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Users className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
            <span>מצרפי החודש</span>
          </button>
        </div>

        {/* Tab Panel */}
        <div
          id="panel-leaderboard"
          role="tabpanel"
          aria-labelledby={activeTab === 'coins' ? 'tab-coins' : 'tab-refs'}
          data-testid="leaderboard-panel"
          className="mt-6 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
        >
          {errorMessage && (
            <div
              role="alert"
              className="flex flex-col items-center justify-between gap-3 border-b border-amber-200 bg-amber-50 px-6 py-4 text-sm text-amber-950 sm:flex-row"
            >
              <span>לא הצלחנו לרענן כרגע את טבלת המובילים החיה. נסו שוב בעוד רגע.</span>
              <button
                type="button"
                onClick={onRefresh}
                className="shrink-0 cursor-pointer font-bold text-[#0343aa] underline underline-offset-2"
              >
                נסה שוב
              </button>
            </div>
          )}

          {isLoading && entries.length === 0 ? (
            <div className="divide-y divide-slate-100 p-6" aria-busy="true">
              {[1, 2, 3].map((row) => (
                <div key={row} className="flex items-center gap-4 py-4">
                  <div className="h-10 w-10 animate-pulse rounded-full bg-slate-200" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 w-36 animate-pulse rounded bg-slate-200" />
                    <div className="h-2.5 w-full animate-pulse rounded-full bg-slate-100" />
                  </div>
                  <div className="h-6 w-20 animate-pulse rounded bg-slate-200" />
                </div>
              ))}
            </div>
          ) : entries.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
              <SmartImage
                src={ASSETS.zusha}
                alt="זושא מזמין לכבוש את המקום הראשון"
                className="h-28 w-28 object-contain"
              />
              <h3 className="mt-4 text-xl font-extrabold text-slate-900">
                {activeTab === 'refs'
                  ? 'המקום הראשון במצרפי החודש עדיין פנוי!'
                  : 'הטבלה מתעדכנת — המקום הראשון מחכה לך!'}
              </h3>
              <p className="mt-2 max-w-md text-sm text-slate-600 sm:text-base">
                {activeTab === 'refs'
                  ? 'הזמינו חברים לערוץ הלוח והיו הראשונים להופיע בראש דירוג המצרפים עם בונוסים מוגדלים.'
                  : 'התחברו לערוץ הלוח, תפסו מטבעות וצרפו חברים כדי לכבוש את המקום הראשון.'}
              </p>
              <a
                href={channelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-l from-amber-400 to-yellow-300 px-6 py-2.5 text-sm font-extrabold text-blue-950 shadow-sm transition-transform hover:-translate-y-0.5"
              >
                <span>הצטרפו וכבשו את הפסגה</span>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          ) : (
            <ol className="divide-y divide-slate-100">
              {entries.map((entry, idx) => {
                const rank = idx + 1;
                const primaryValue = activeTab === 'coins' ? entry.coins : entry.referrals_count;
                const primaryUnit = activeTab === 'coins' ? currencyName : 'חברים';
                const secondaryText =
                  activeTab === 'coins'
                    ? `${entry.referrals_count} חברים שצורפו`
                    : `${entry.coins.toLocaleString('he-IL')} ${currencyName}`;
                const percent = calculateProgressPercent(primaryValue, maxMetric);
                const isTopThree = rank <= 3;

                return (
                  <li
                    key={`${entry.name}-${rank}`}
                    className={`flex items-center gap-4 px-5 py-4 transition-colors sm:px-7 sm:py-5 ${
                      rank === 1
                        ? 'bg-gradient-to-l from-amber-50/90 via-yellow-50/40 to-white'
                        : 'hover:bg-slate-50/80'
                    }`}
                  >
                    {/* Rank / Medal */}
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center">
                      {isTopThree ? (
                        <SmartImage
                          src={getTrophyAsset(rank)}
                          alt={`מקום ${rank}`}
                          className="h-10 w-10 object-contain drop-shadow-sm"
                        />
                      ) : (
                        <span className="tabular-nums text-lg font-extrabold text-slate-500">
                          {rank}
                        </span>
                      )}
                    </div>

                    {/* Name + Progress Bar */}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div className="flex min-w-0 items-baseline gap-2">
                          <span className="truncate text-base font-extrabold text-slate-900 sm:text-lg">
                            {entry.name}
                          </span>
                          <span className="text-xs text-slate-400" aria-hidden="true">
                            ·
                          </span>
                          <span className="tabular-nums shrink-0 text-xs font-medium text-slate-500 sm:text-sm">
                            {secondaryText}
                          </span>
                        </div>

                        <div className="tabular-nums shrink-0 text-left">
                          <span className="text-lg font-extrabold text-[#0343aa] sm:text-xl">
                            {primaryValue.toLocaleString('he-IL')}
                          </span>{' '}
                          <span className="text-xs font-bold text-slate-500 sm:text-sm">
                            {primaryUnit}
                          </span>
                        </div>
                      </div>

                      {/* Smooth Progress Bar */}
                      <div
                        className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-100"
                        aria-hidden="true"
                      >
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            rank === 1
                              ? 'bg-gradient-to-l from-amber-500 via-amber-400 to-yellow-300'
                              : rank === 2
                                ? 'bg-gradient-to-l from-[#0343aa] to-blue-400'
                                : rank === 3
                                  ? 'bg-gradient-to-l from-blue-600 to-sky-400'
                                  : 'bg-blue-300'
                          }`}
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          )}
        </div>
      </div>
    </section>
  );
}
