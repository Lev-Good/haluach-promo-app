import type { CoinDenomination } from '../constants/assets';

export const SUPABASE_RPC_URL =
  'https://kbbhblysqkxcsbxwtoif.supabase.co/rest/v1/rpc/campaign_public_state';

export const SUPABASE_PUBLISHABLE_KEY =
  'sb_publishable_Kj1n_Y3ZDJjMP_V04_LdFQ_YfIxUq1S';

export const CHANNEL_BASE_URL = 'https://haluach.clickgodev.com/';
export const PROMO_SHARE_BASE_URL = 'https://haluach-promo.haluach-hub.workers.dev/';
export const MY_REF_STORAGE_KEY = 'haluach_my_ref_code';
export const PENDING_REF_STORAGE_KEY = 'haluach_pending_ref_code';

export interface SyncedUserProfile {
  name: string;
  email: string;
  avatarUrl: string | null;
  refCode: string | null;
  coins: number;
  referralsCount: number;
}

export interface CampaignPrize {
  rank: number;
  title: string;
  desc: string;
}

export interface CampaignSponsor {
  name: string;
  image_url: string;
  link_url: string;
}

export interface CampaignSettings {
  title: string;
  currency_name: string;
  end_date: string;
  prizes: CampaignPrize[];
  sponsors: CampaignSponsor[];
  terms_text: string;
  welcome_reward: number;
  referral_reward: number;
  tier10_bonus: number;
  tier20_bonus: number;
}

export interface LeaderboardEntry {
  name: string;
  coins: number;
  referrals_count: number;
}

export interface CampaignPublicState {
  settings: CampaignSettings;
  top_coins: LeaderboardEntry[];
  top_refs: LeaderboardEntry[];
  server_time: string | null;
}

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isExpired: boolean;
}

export const DEFAULT_CAMPAIGN_STATE: CampaignPublicState = {
  settings: {
    title: 'מבצע האסימונים של ערוץ הלוח',
    currency_name: 'אסימונים',
    end_date: '2027-01-22T23:20:31.354128+00:00',
    prizes: [
      {
        rank: 1,
        title: 'מקום 1 – הפרס הגדול',
        desc: 'פרס יוקרתי לזוכה במקום הראשון',
      },
      {
        rank: 2,
        title: 'מקום 2 – פרס שני',
        desc: 'פרס שווה לזוכה במקום השני',
      },
      {
        rank: 3,
        title: 'מקום 3 – פרס שלישי',
        desc: 'פרס מפנק לזוכה במקום השלישי',
      },
    ],
    sponsors: [],
    terms_text:
      'המבצע פתוח לכלל גולשי ערוץ הלוח המחוברים בחשבון גוגל. הזכייה ב-3 הפרסים הגדולים נקבעת לפי סך האסימונים הגבוה ביותר בתום תקופת המבצע.',
    welcome_reward: 50,
    referral_reward: 100,
    tier10_bonus: 100,
    tier20_bonus: 300,
  },
  top_coins: [],
  top_refs: [],
  server_time: null,
};

function sanitizeCode(raw: string | null): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const cleaned = trimmed.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64);
  return cleaned.length > 0 ? cleaned : null;
}

/**
 * Extracts and sanitizes the `?ref=CODE` query parameter from a URL search string.
 */
export function parseReferralCode(search: string): string | null {
  try {
    const params = new URLSearchParams(search);
    return sanitizeCode(params.get('ref'));
  } catch {
    return null;
  }
}

/**
 * Extracts and sanitizes the `?me=CODE` query parameter representing the user's own referral code.
 */
export function parseMeCode(search: string): string | null {
  try {
    const params = new URLSearchParams(search);
    return sanitizeCode(params.get('me'));
  } catch {
    return null;
  }
}

/**
 * Builds the primary CTA destination URL pointing to ערוץ הלוח with optional referral code.
 */
export function buildChannelUrl(refCode: string | null): string {
  if (!refCode) return CHANNEL_BASE_URL;
  return `${CHANNEL_BASE_URL}?ref=${encodeURIComponent(refCode)}`;
}

/**
 * Builds the user's personal referral share link for inviting friends.
 */
export function buildPersonalReferralUrl(myRefCode: string): string {
  return `${PROMO_SHARE_BASE_URL}?ref=${encodeURIComponent(myRefCode)}`;
}

/**
 * Builds a pre-filled WhatsApp share link inviting friends with the user's personal referral link.
 */
export function buildWhatsAppShareUrl(personalUrl: string): string {
  const text = `הצטרפו למבצע האסימונים של ערוץ הלוח דרך הקישור שלי וקבלו 50 אסימונים מתנת הצטרפות! ${personalUrl}`;
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

/**
 * Normalizes the response of Supabase RPC `campaign_register_or_sync` across object/nested/array shapes.
 */
export function normalizeSyncedProfile(
  raw: unknown,
  fallback: { name: string; email: string; avatarUrl: string | null }
): SyncedUserProfile {
  const unwrapped = Array.isArray(raw) ? raw[0] : raw;
  const root =
    unwrapped && typeof unwrapped === 'object' ? (unwrapped as Record<string, unknown>) : {};
  const nested =
    (root.user && typeof root.user === 'object'
      ? (root.user as Record<string, unknown>)
      : root.profile && typeof root.profile === 'object'
        ? (root.profile as Record<string, unknown>)
        : root.participant && typeof root.participant === 'object'
          ? (root.participant as Record<string, unknown>)
          : root);

  const rawRefCode =
    typeof nested.ref_code === 'string'
      ? nested.ref_code
      : typeof root.ref_code === 'string'
        ? root.ref_code
        : typeof nested.referral_code === 'string'
          ? nested.referral_code
          : null;

  const rawCoins =
    typeof nested.coins === 'number'
      ? nested.coins
      : typeof root.coins === 'number'
        ? root.coins
        : 0;

  const rawRefs =
    typeof nested.referrals_count === 'number'
      ? nested.referrals_count
      : typeof root.referrals_count === 'number'
        ? root.referrals_count
        : 0;

  const rawName =
    typeof nested.name === 'string' && nested.name.trim()
      ? nested.name.trim()
      : fallback.name;

  return {
    name: rawName,
    email: fallback.email,
    avatarUrl: fallback.avatarUrl,
    refCode: sanitizeCode(rawRefCode),
    coins: Number.isFinite(rawCoins) ? rawCoins : 0,
    referralsCount: Number.isFinite(rawRefs) ? rawRefs : 0,
  };
}

/**
 * Computes live countdown parts from an ISO end date and a reference timestamp (ms).
 */
export function computeCountdown(endDateIso: string, nowMs: number): CountdownParts {
  const targetMs = Date.parse(endDateIso);
  if (Number.isNaN(targetMs)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: true };
  }
  const diffMs = targetMs - nowMs;
  if (diffMs <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: true };
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, isExpired: false };
}

/**
 * Pads a number to 2 digits for digital countdown displays.
 */
export function padTwo(num: number): string {
  return String(Math.max(0, Math.floor(num))).padStart(2, '0');
}

/**
 * Computes a clean progress bar width percentage (minimum 12% for non-zero values so bars remain legible).
 */
export function calculateProgressPercent(value: number, maxValue: number): number {
  if (maxValue <= 0 || value <= 0) return 0;
  const raw = Math.round((value / maxValue) * 100);
  return Math.min(100, Math.max(12, raw));
}

/**
 * Picks a coin denomination (10 / 20 / 50) using a weighted distribution:
 * 55% -> 10, 30% -> 20, 15% -> 50.
 */
export function pickRandomCoinValue(rand: number): CoinDenomination {
  if (rand >= 0.85) return 50;
  if (rand >= 0.55) return 20;
  return 10;
}

/**
 * Validates and normalizes the raw payload returned by `campaign_public_state` RPC.
 */
export function normalizeCampaignState(raw: unknown): CampaignPublicState {
  if (!raw || typeof raw !== 'object') {
    return DEFAULT_CAMPAIGN_STATE;
  }

  const data = raw as Record<string, unknown>;
  const rawSettings =
    data.settings && typeof data.settings === 'object'
      ? (data.settings as Record<string, unknown>)
      : {};

  const rawPrizes = Array.isArray(rawSettings.prizes) ? rawSettings.prizes : [];
  const normalizedPrizes: CampaignPrize[] = rawPrizes
    .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
    .map((item, idx) => ({
      rank: typeof item.rank === 'number' ? item.rank : idx + 1,
      title:
        typeof item.title === 'string' && item.title.trim()
          ? item.title.trim()
          : `מקום ${idx + 1}`,
      desc: typeof item.desc === 'string' ? item.desc.trim() : '',
    }))
    .sort((a, b) => a.rank - b.rank);

  const prizes =
    normalizedPrizes.length >= 3 ? normalizedPrizes : DEFAULT_CAMPAIGN_STATE.settings.prizes;

  const rawSponsors = Array.isArray(rawSettings.sponsors) ? rawSettings.sponsors : [];
  const sponsors: CampaignSponsor[] = rawSponsors
    .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
    .map((item) => ({
      name: typeof item.name === 'string' ? item.name.trim() : '',
      image_url: typeof item.image_url === 'string' ? item.image_url.trim() : '',
      link_url: typeof item.link_url === 'string' ? item.link_url.trim() : '',
    }))
    .filter((s) => s.name.length > 0 || s.image_url.length > 0);

  const normalizeEntries = (arr: unknown): LeaderboardEntry[] => {
    if (!Array.isArray(arr)) return [];
    return arr
      .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
      .map((item) => ({
        name:
          typeof item.name === 'string' && item.name.trim()
            ? item.name.trim()
            : 'משתתף אנונימי',
        coins: typeof item.coins === 'number' && Number.isFinite(item.coins) ? item.coins : 0,
        referrals_count:
          typeof item.referrals_count === 'number' && Number.isFinite(item.referrals_count)
            ? item.referrals_count
            : 0,
      }));
  };

  return {
    settings: {
      title:
        typeof rawSettings.title === 'string' && rawSettings.title.trim()
          ? rawSettings.title.trim()
          : DEFAULT_CAMPAIGN_STATE.settings.title,
      currency_name:
        typeof rawSettings.currency_name === 'string' && rawSettings.currency_name.trim()
          ? rawSettings.currency_name.trim()
          : DEFAULT_CAMPAIGN_STATE.settings.currency_name,
      end_date:
        typeof rawSettings.end_date === 'string' && rawSettings.end_date.trim()
          ? rawSettings.end_date.trim()
          : DEFAULT_CAMPAIGN_STATE.settings.end_date,
      prizes,
      sponsors,
      terms_text:
        typeof rawSettings.terms_text === 'string' && rawSettings.terms_text.trim()
          ? rawSettings.terms_text.trim()
          : DEFAULT_CAMPAIGN_STATE.settings.terms_text,
      welcome_reward:
        typeof rawSettings.welcome_reward === 'number'
          ? rawSettings.welcome_reward
          : DEFAULT_CAMPAIGN_STATE.settings.welcome_reward,
      referral_reward:
        typeof rawSettings.referral_reward === 'number'
          ? rawSettings.referral_reward
          : DEFAULT_CAMPAIGN_STATE.settings.referral_reward,
      tier10_bonus:
        typeof rawSettings.tier10_bonus === 'number'
          ? rawSettings.tier10_bonus
          : DEFAULT_CAMPAIGN_STATE.settings.tier10_bonus,
      tier20_bonus:
        typeof rawSettings.tier20_bonus === 'number'
          ? rawSettings.tier20_bonus
          : DEFAULT_CAMPAIGN_STATE.settings.tier20_bonus,
    },
    top_coins: normalizeEntries(data.top_coins),
    top_refs: normalizeEntries(data.top_refs),
    server_time: typeof data.server_time === 'string' ? data.server_time : null,
  };
}

/**
 * Fetches live campaign data from the public Supabase RPC endpoint.
 */
export async function fetchCampaignPublicState(
  signal?: AbortSignal
): Promise<CampaignPublicState> {
  const response = await fetch(SUPABASE_RPC_URL, {
    method: 'POST',
    headers: {
      apikey: SUPABASE_PUBLISHABLE_KEY,
      Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({}),
    signal,
  });

  if (!response.ok) {
    throw new Error(`RPC request failed with status ${response.status}`);
  }

  const json: unknown = await response.json();
  return normalizeCampaignState(json);
}
