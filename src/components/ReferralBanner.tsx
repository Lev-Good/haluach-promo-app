import { ArrowLeft } from 'lucide-react';
import { ASSETS } from '../constants/assets';
import { SmartImage } from './SmartImage';

interface ReferralBannerProps {
  refCode: string;
  channelUrl: string;
  welcomeReward: number;
  currencyName: string;
}

export function ReferralBanner({
  refCode,
  channelUrl,
  welcomeReward,
  currencyName,
}: ReferralBannerProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      data-testid="referral-banner"
      className="border-b border-amber-300/60 bg-gradient-to-l from-amber-400 via-yellow-300 to-amber-300 text-blue-950 shadow-md"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-3.5 sm:flex-row sm:px-6">
        <div className="flex items-center gap-3.5 text-center sm:text-right">
          <SmartImage
            src={ASSETS.gift}
            alt="מתנת הצטרפות"
            className="animate-coin-orbit h-11 w-11 shrink-0 object-contain drop-shadow-sm"
          />
          <p className="text-base font-extrabold leading-snug sm:text-lg">
            הוזמנת ע״י חבר! התחבר לערוץ הלוח וקרא 3 הודעות כדי לקבל{' '}
            <span className="tabular-nums underline decoration-blue-900/40 decoration-2 underline-offset-2">
              {welcomeReward} {currencyName}
            </span>{' '}
            מתנת הצטרפות
          </p>
        </div>

        <a
          href={channelUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-[#0343aa] px-5 py-2.5 text-base font-extrabold text-white shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-[#022d75] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-950"
          aria-label={`קבל מתנת הצטרפות דרך קוד הפניה ${refCode}`}
        >
          <span>למימוש המתנה</span>
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
