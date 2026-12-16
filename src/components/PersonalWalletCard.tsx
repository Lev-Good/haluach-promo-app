import { useState } from 'react';
import { ArrowLeft, Loader2, LogOut, Share2, Users } from 'lucide-react';
import { ASSETS } from '../constants/assets';
import {
  buildPersonalReferralUrl,
  buildWhatsAppShareUrl,
  type SyncedUserProfile,
} from '../utils/campaign';
import { SmartImage } from './SmartImage';

interface PersonalWalletCardProps {
  profile: SyncedUserProfile | null;
  savedMeCode: string | null;
  isAuthLoading: boolean;
  isSigningIn: boolean;
  authError: string | null;
  currencyName: string;
  channelUrl: string;
  refCode: string | null;
  onGoogleSignIn: () => void;
  onSignOut: () => void;
  onCelebrate: (xRatio?: number, yRatio?: number, count?: number) => void;
}

function GoogleIcon() {
  return (
    <svg className="h-6 w-6 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.45c-.28 1.48-1.12 2.74-2.38 3.59v2.98h3.85c2.25-2.08 3.57-5.14 3.57-8.6z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.85-2.98c-1.07.72-2.44 1.15-4.08 1.15-3.14 0-5.8-2.12-6.75-4.97H1.28v3.08C3.25 21.29 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.25 14.29A7.18 7.18 0 0 1 4.87 12c0-.8.14-1.57.38-2.29V6.63H1.28A11.98 11.98 0 0 0 0 12c0 1.94.46 3.77 1.28 5.37l3.97-3.08z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.94 1.19 15.24 0 12 0 7.31 0 3.25 2.71 1.28 6.63l3.97 3.08c.95-2.85 3.61-4.96 6.75-4.96z"
      />
    </svg>
  );
}

export function PersonalWalletCard({
  profile,
  savedMeCode,
  isAuthLoading,
  isSigningIn,
  authError,
  currencyName,
  channelUrl,
  refCode,
  onGoogleSignIn,
  onSignOut,
  onCelebrate,
}: PersonalWalletCardProps) {
  const [copied, setCopied] = useState(false);

  const activeRefCode = profile?.refCode || savedMeCode;
  const personalUrl = activeRefCode ? buildPersonalReferralUrl(activeRefCode) : null;

  const handleCopyLink = async () => {
    if (!personalUrl) return;
    let didCopy = false;

    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(personalUrl);
        didCopy = true;
      } catch {
        didCopy = false;
      }
    }

    if (!didCopy) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = personalUrl;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        didCopy = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        didCopy = false;
      }
    }

    if (didCopy) {
      setCopied(true);
      onCelebrate(0.5, 0.4, 55);
      window.setTimeout(() => setCopied(false), 2600);
    }
  };

  const handleQuickShare = async () => {
    if (!personalUrl) return;
    const shareText = `הצטרפו למבצע האסימונים של ערוץ הלוח דרך הקישור שלי וקבלו 50 ${currencyName} מתנת הצטרפות!`;
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: 'מבצע האסימונים של ערוץ הלוח',
          text: shareText,
          url: personalUrl,
        });
        return;
      } catch {
        // User canceled native share or unsupported; fall through to WhatsApp link
      }
    }
    window.location.href = buildWhatsAppShareUrl(personalUrl);
  };

  // Loading state during initial Supabase session sync
  if (isAuthLoading && !profile && !savedMeCode) {
    return (
      <div
        data-testid="wallet-loading"
        className="flex min-h-[76px] items-center justify-center gap-3 rounded-2xl border border-white/25 bg-white/10 px-6 py-5 text-lg font-bold text-white backdrop-blur-md"
      >
        <Loader2 className="h-6 w-6 animate-spin text-amber-300" aria-hidden="true" />
        <span>טוען את הארנק האישי שלך...</span>
      </div>
    );
  }

  // Case 1: Signed in via Google + Supabase RPC synced
  if (profile) {
    const initial = profile.name.trim().charAt(0) || 'א';
    return (
      <div
        id="personal-link"
        data-testid="personal-wallet-card"
        className="rounded-3xl border-2 border-amber-300 bg-white p-5 text-right text-slate-900 shadow-2xl sm:p-6"
      >
        {/* User Profile Header + Sign Out */}
        <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="flex min-w-0 items-center gap-3">
            {profile.avatarUrl ? (
              <SmartImage
                src={profile.avatarUrl}
                alt={profile.name}
                fallbackLabel={initial}
                className="h-12 w-12 shrink-0 rounded-full border-2 border-amber-400 object-cover"
              />
            ) : (
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-amber-400 bg-[#0343aa] text-xl font-extrabold text-white">
                {initial}
              </div>
            )}
            <div className="min-w-0">
              <p className="truncate text-lg font-extrabold text-slate-900 sm:text-xl">
                שלום, {profile.name}!
              </p>
              <p className="truncate text-xs font-semibold text-slate-500 sm:text-sm">
                הארנק האישי שלך במבצע
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onSignOut}
            data-testid="sign-out-btn"
            className="inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-bold text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0343aa]"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            <span>התנתק</span>
          </button>
        </div>

        {/* Live Coins & Referrals Stats */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="flex items-center gap-3 rounded-2xl bg-blue-50/80 px-4 py-3">
            <SmartImage
              src={ASSETS.wallet}
              alt="יתרת אסימונים"
              className="h-11 w-11 shrink-0 object-contain"
            />
            <div>
              <p className="text-xs font-bold text-slate-600 sm:text-sm">ה{currencyName} שלך</p>
              <p
                data-testid="wallet-coins"
                className="tabular-nums text-2xl font-extrabold leading-none text-[#0343aa] sm:text-3xl"
              >
                {profile.coins.toLocaleString('he-IL')}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl bg-amber-50/90 px-4 py-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-400/25 text-amber-700">
              <Users className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-600 sm:text-sm">חברים שצירפת</p>
              <p
                data-testid="wallet-referrals"
                className="tabular-nums text-2xl font-extrabold leading-none text-amber-700 sm:text-3xl"
              >
                {profile.referralsCount.toLocaleString('he-IL')}
              </p>
            </div>
          </div>
        </div>

        {/* Personal Referral Link + Copy / Quick Share */}
        {personalUrl && (
          <div className="mt-4">
            <p className="text-sm font-extrabold text-slate-700">הקישור האישי שלך לשיתוף חברים:</p>
            <div
              dir="ltr"
              data-testid="personal-ref-url"
              className="mt-1.5 select-all truncate rounded-xl border border-blue-200 bg-slate-50 px-3.5 py-2.5 text-left font-mono text-sm font-bold text-[#0343aa]"
            >
              {personalUrl}
            </div>

            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => void handleCopyLink()}
                data-testid="copy-ref-btn"
                className={`inline-flex min-h-[50px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl px-5 py-3 text-base font-extrabold shadow-md transition-all duration-150 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0343aa] sm:text-lg ${
                  copied
                    ? 'bg-emerald-600 text-white'
                    : 'bg-gradient-to-l from-amber-400 via-yellow-300 to-amber-400 text-blue-950 hover:-translate-y-0.5'
                }`}
              >
                <span>{copied ? '✓ הועתק!' : '📋 העתק קישור אישי'}</span>
              </button>

              <button
                type="button"
                onClick={() => void handleQuickShare()}
                data-testid="share-ref-btn"
                className="inline-flex min-h-[50px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#0343aa] px-5 py-3 text-base font-extrabold text-white shadow-md transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#022d75] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0343aa] sm:text-lg"
              >
                <Share2 className="h-5 w-5" aria-hidden="true" />
                <span>שתף לחברים</span>
              </button>
            </div>
          </div>
        )}

        <div className="mt-3.5 border-t border-slate-100 pt-3 text-center">
          <a
            href={channelUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="hero-primary-cta"
            className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#0343aa] underline-offset-4 hover:underline sm:text-base"
          >
            <span>כניסה לערוץ הלוח לצפייה בהודעות ותפיסת מטבעות</span>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    );
  }

  // Case 2: Not signed in, but ?me=CODE (or saved localStorage haluach_my_ref_code) exists
  if (personalUrl && savedMeCode) {
    return (
      <div
        id="personal-link"
        data-testid="saved-ref-card"
        className="rounded-3xl border-2 border-amber-300 bg-white p-5 text-right text-slate-900 shadow-2xl sm:p-6"
      >
        <p className="text-base font-extrabold text-[#0343aa] sm:text-lg">
          הקישור האישי שלך מוכן לשיתוף!
        </p>

        <div
          dir="ltr"
          data-testid="personal-ref-url"
          className="mt-2 select-all truncate rounded-xl border border-blue-200 bg-slate-50 px-3.5 py-2.5 text-left font-mono text-sm font-bold text-[#0343aa]"
        >
          {personalUrl}
        </div>

        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => void handleCopyLink()}
            data-testid="copy-ref-btn"
            className={`inline-flex min-h-[50px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl px-5 py-3 text-base font-extrabold shadow-md transition-all duration-150 active:scale-95 sm:text-lg ${
              copied
                ? 'bg-emerald-600 text-white'
                : 'bg-gradient-to-l from-amber-400 via-yellow-300 to-amber-400 text-blue-950 hover:-translate-y-0.5'
            }`}
          >
            <span>{copied ? '✓ הועתק!' : '📋 העתק קישור אישי'}</span>
          </button>

          <button
            type="button"
            onClick={() => void handleQuickShare()}
            data-testid="share-ref-btn"
            className="inline-flex min-h-[50px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#0343aa] px-5 py-3 text-base font-extrabold text-white shadow-md transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#022d75] active:scale-95 sm:text-lg"
          >
            <Share2 className="h-5 w-5" aria-hidden="true" />
            <span>שתף לחברים</span>
          </button>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
          <button
            type="button"
            onClick={onGoogleSignIn}
            disabled={isSigningIn}
            className="inline-flex cursor-pointer items-center gap-2 text-sm font-extrabold text-slate-700 hover:text-[#0343aa]"
          >
            <GoogleIcon />
            <span>התחבר עם Google לצפייה ביתרת האסימונים</span>
          </button>

          <a
            href={channelUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="hero-primary-cta"
            className="inline-flex items-center gap-1 text-sm font-extrabold text-[#0343aa] hover:underline"
          >
            <span>לערוץ הלוח</span>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    );
  }

  // Case 3: Not signed in & no saved ?me=CODE -> Official Google Sign-In button
  return (
    <div id="personal-link" className="space-y-3.5">
      <button
        type="button"
        onClick={onGoogleSignIn}
        disabled={isSigningIn}
        data-testid="google-signin-btn"
        className="group relative inline-flex min-h-[68px] w-full cursor-pointer items-center justify-center gap-3.5 overflow-hidden rounded-2xl border-2 border-amber-300 bg-white px-6 py-4 text-center text-xl font-extrabold leading-tight text-slate-900 shadow-2xl shadow-black/25 transition-all duration-150 hover:-translate-y-1 hover:scale-[1.01] hover:bg-amber-50 active:scale-95 disabled:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 sm:px-8 sm:text-2xl"
      >
        {isSigningIn ? (
          <Loader2 className="h-6 w-6 shrink-0 animate-spin text-[#0343aa]" aria-hidden="true" />
        ) : (
          <GoogleIcon />
        )}
        <span>התחבר עם Google לקבלת הקישור האישי שלך</span>
      </button>

      {authError && (
        <p
          role="alert"
          className="rounded-xl border border-amber-300/50 bg-[#021b4a]/80 px-4 py-2.5 text-sm font-bold text-amber-200"
        >
          {authError}
        </p>
      )}

      <div className="flex justify-center lg:justify-start">
        <a
          href={channelUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-testid="hero-primary-cta"
          className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-gradient-to-l from-amber-400 via-yellow-300 to-amber-400 px-6 py-2.5 text-lg font-extrabold text-blue-950 shadow-lg transition-transform hover:-translate-y-0.5 active:scale-95"
        >
          <span>
            {refCode ? 'היכנס לערוץ וקבל 50 אסימונים מתנה' : 'כניסה ישירה לערוץ הלוח'}
          </span>
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
