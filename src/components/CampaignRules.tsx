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
}

export function CampaignRules({
  currencyName,
  referralReward,
  welcomeReward,
  tier10Bonus,
  tier20Bonus,
  channelUrl,
}: CampaignRulesProps) {
  return (
    <section
      id="rules"
      aria-labelledby="rules-heading"
      className="scroll-mt-20 border-y border-blue-100 bg-blue-50/50 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-bold text-[#0343aa]">כללי המבצע · פשוט ושקוף</p>
            <h2
              id="rules-heading"
              className="text-balance mt-1.5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
            >
              איך צוברים הכי הרבה {currencyName}?
            </h2>
          </div>

          <a
            href={channelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-[#0343aa] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#022d75] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0343aa]"
          >
            <span>התחילו לצבור בערוץ</span>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Asymmetric Editorial Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* 01. Friend Brings Friend (Featured Wide Card) */}
          <article className="flex flex-col justify-between rounded-3xl border border-blue-200/80 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
            <div>
              <p className="text-sm font-bold text-[#0343aa]">01. חבר מביא חבר</p>
              <h3 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                <span className="tabular-nums text-[#0343aa]">
                  <span dir="ltr" className="inline-block">+{referralReward}</span> {currencyName}
                </span>{' '}
                על כל חבר חדש שמצטרף דרכך
              </h3>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-600">
                שתפו את קישור ההזמנה האישי שלכם מתוך ערוץ הלוח. ברגע שהחבר מתחבר וקורא 3 הודעות
                בערוץ — שניכם מרוויחים מיד!
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 border-t border-slate-100 pt-6 sm:grid-cols-2">
              <div className="flex items-center gap-4">
                <SmartImage
                  src={ASSETS.wallet}
                  alt="ארנק אסימונים"
                  className="h-14 w-14 shrink-0 object-contain"
                />
                <div>
                  <p className="tabular-nums text-2xl font-extrabold text-[#0343aa]">
                    <span dir="ltr" className="inline-block">+{referralReward}</span> {currencyName}
                  </p>
                  <p className="text-sm font-semibold text-slate-600">
                    ישירות אליך על כל חבר חדש
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <SmartImage
                  src={ASSETS.gift}
                  alt="מתנת הצטרפות לחבר"
                  className="h-14 w-14 shrink-0 object-contain"
                />
                <div>
                  <p className="tabular-nums text-2xl font-extrabold text-amber-600">
                    <span dir="ltr" className="inline-block">+{welcomeReward}</span> {currencyName}
                  </p>
                  <p className="text-sm font-semibold text-slate-600">
                    מתנת הצטרפות לחבר שהוזמן
                  </p>
                </div>
              </div>
            </div>
          </article>

          {/* 02. Daily 24h Super Bonus */}
          <article className="flex flex-col justify-between rounded-3xl bg-gradient-to-br from-[#022d75] to-[#0343aa] p-6 text-white shadow-md sm:p-8 lg:col-span-5">
            <div>
              <p className="text-sm font-bold text-amber-300">02. בונוס יומי ב-24 שעות</p>
              <h3 className="mt-2 text-2xl font-extrabold text-white">
                מצרפים ברצף? מקבלים בונוס כפול ומכופל
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-blue-100 sm:text-base">
                בנוסף ל-{referralReward} ה{currencyName} על כל חבר, עמדתם ביעד היומי תוך 24 שעות?
                תקבלו בונוס שמן במיוחד!
              </p>
            </div>

            <div className="mt-6 space-y-3 border-t border-white/15 pt-5">
              <div className="flex items-center justify-between gap-4 py-1">
                <div>
                  <p className="text-base font-bold text-white">10 חברים ב-24 שעות</p>
                  <p className="text-xs text-blue-200">יעד בונוס יומי ראשון</p>
                </div>
                <span dir="ltr" className="tabular-nums shrink-0 text-2xl font-extrabold text-amber-300">
                  +{tier10Bonus}
                </span>
              </div>

              <div className="h-px bg-white/15" aria-hidden="true" />

              <div className="flex items-center justify-between gap-4 py-1">
                <div>
                  <p className="text-base font-bold text-white">20 חברים ב-24 שעות</p>
                  <p className="text-xs text-blue-200">יעד אלופים יומי</p>
                </div>
                <span dir="ltr" className="tabular-nums shrink-0 text-2xl font-extrabold text-yellow-300">
                  +{tier20Bonus}
                </span>
              </div>
            </div>
          </article>

          {/* 03. 30-Second Coin Drops (Full Width Bottom Highlight) */}
          <article className="flex flex-col items-center justify-between gap-6 rounded-3xl border border-amber-200/90 bg-white p-6 shadow-sm sm:p-8 lg:col-span-12 lg:flex-row">
            <div className="max-w-2xl text-center lg:text-right">
              <p className="text-sm font-bold text-amber-700">03. מטר מטבעות בזמן אמת</p>
              <h3 className="mt-1.5 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                תופסים מטבעות של 10, 20 ו-50 {currencyName} — ל-30 שניות בלבד!
              </h3>
              <p className="mt-2 text-base leading-relaxed text-slate-600">
                במהלך היום מופיעים בערוץ הלוח מטבעות הפתעה שזמינים לתפיסה למשך 30 שניות בלבד.
                הישארו מחוברים לערוץ, תפסו ראשונים והגדילו את הפער בטבלת המובילים.
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-4 sm:gap-6">
              {[
                { src: ASSETS.coin10, label: '10 אסימונים' },
                { src: ASSETS.coin20, label: '20 אסימונים' },
                { src: ASSETS.coin50, label: '50 אסימונים' },
              ].map((coin) => (
                <div key={coin.label} className="flex flex-col items-center text-center">
                  <SmartImage
                    src={coin.src}
                    alt={`מטבע ${coin.label}`}
                    className="h-16 w-16 object-contain drop-shadow-md transition-transform duration-150 hover:-translate-y-1 sm:h-20 sm:w-20"
                  />
                  <span className="tabular-nums mt-2 text-xs font-bold text-slate-700 sm:text-sm">
                    {coin.label}
                  </span>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
