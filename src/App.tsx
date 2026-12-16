import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { User } from '@supabase/supabase-js';
import { AmbientBackground } from './components/AmbientBackground';
import { CampaignRules } from './components/CampaignRules';
import { CoinCatcherGame } from './components/CoinCatcherGame';
import { ConfettiCanvas, type ConfettiBurstRequest } from './components/ConfettiCanvas';
import { HeroSection } from './components/HeroSection';
import { LeaderboardSection } from './components/LeaderboardSection';
import { Navbar } from './components/Navbar';
import { PrizePodium } from './components/PrizePodium';
import { ReferralBanner } from './components/ReferralBanner';
import { SponsorsAndTerms } from './components/SponsorsAndTerms';
import { supabase } from './lib/supabase';
import {
  DEFAULT_CAMPAIGN_STATE,
  MY_REF_STORAGE_KEY,
  PENDING_REF_STORAGE_KEY,
  buildChannelUrl,
  fetchCampaignPublicState,
  normalizeSyncedProfile,
  parseMeCode,
  parseReferralCode,
  type CampaignPublicState,
  type SyncedUserProfile,
} from './utils/campaign';

export default function App() {
  const [campaign, setCampaign] = useState<CampaignPublicState>(DEFAULT_CAMPAIGN_STATE);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [serverTimeOffsetMs, setServerTimeOffsetMs] = useState(0);
  const [confettiBurst, setConfettiBurst] = useState<ConfettiBurstRequest | null>(null);
  const burstCounterRef = useRef(1);

  // Supabase Auth & Personal Wallet state
  const [profile, setProfile] = useState<SyncedUserProfile | null>(null);
  const [savedMeCode, setSavedMeCode] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null;
    const fromUrl = parseMeCode(window.location.search);
    if (fromUrl) {
      try {
        window.localStorage.setItem(MY_REF_STORAGE_KEY, fromUrl);
      } catch {
        // ignore storage restrictions
      }
      return fromUrl;
    }
    try {
      return window.localStorage.getItem(MY_REF_STORAGE_KEY);
    } catch {
      return null;
    }
  });
  const [isAuthLoading, setIsAuthLoading] = useState(true);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const syncedUserEmailRef = useRef<string | null>(null);

  const refCode = useMemo(() => {
    if (typeof window === 'undefined') return null;
    const fromUrl = parseReferralCode(window.location.search);
    if (fromUrl) {
      try {
        window.localStorage.setItem(PENDING_REF_STORAGE_KEY, fromUrl);
      } catch {
        // ignore storage restrictions
      }
    }
    return fromUrl;
  }, []);

  const channelUrl = useMemo(() => buildChannelUrl(refCode), [refCode]);

  const loadCampaign = useCallback(async (signal?: AbortSignal) => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const data = await fetchCampaignPublicState(signal);
      setCampaign(data);
      if (data.server_time) {
        const parsedServer = Date.parse(data.server_time);
        if (!Number.isNaN(parsedServer)) {
          setServerTimeOffsetMs(parsedServer - Date.now());
        }
      }
      if (data.settings.title) {
        document.title = `${data.settings.title} | ערוץ הלוח`;
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      setErrorMessage('שגיאה בטעינת הנתונים החיים');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void loadCampaign(controller.signal);
    return () => controller.abort();
  }, [loadCampaign]);

  const syncUserWithCampaign = useCallback(
    async (user: User) => {
      const email = user.email;
      if (!email) {
        setIsAuthLoading(false);
        return;
      }

      if (syncedUserEmailRef.current === email) {
        setIsAuthLoading(false);
        return;
      }
      syncedUserEmailRef.current = email;
      setAuthError(null);

      const fullName =
        (typeof user.user_metadata?.full_name === 'string' &&
          user.user_metadata.full_name.trim()) ||
        email.split('@')[0];

      const avatarUrl =
        (typeof user.user_metadata?.avatar_url === 'string' && user.user_metadata.avatar_url) ||
        (typeof user.user_metadata?.picture === 'string' && user.user_metadata.picture) ||
        null;

      let pendingRef: string | null = refCode;
      if (!pendingRef) {
        try {
          pendingRef = window.localStorage.getItem(PENDING_REF_STORAGE_KEY);
        } catch {
          pendingRef = null;
        }
      }

      try {
        const { data, error } = await supabase.rpc('campaign_register_or_sync', {
          p_user_id: email,
          p_name: fullName,
          p_email: email,
          p_ref_code: pendingRef || null,
          p_messages_delta: 0,
        });

        if (error) {
          throw error;
        }

        const synced = normalizeSyncedProfile(data, {
          name: fullName,
          email,
          avatarUrl,
        });

        setProfile(synced);
        if (synced.refCode) {
          setSavedMeCode(synced.refCode);
          try {
            window.localStorage.setItem(MY_REF_STORAGE_KEY, synced.refCode);
          } catch {
            // ignore storage errors
          }
        }
        // Refresh live leaderboard after sync
        void loadCampaign();
      } catch {
        syncedUserEmailRef.current = null;
        setAuthError('התחברת בהצלחה, אך אירעה שגיאה בסנכרון הארנק. נסה לרענן את הדף.');
        setProfile({
          name: fullName,
          email,
          avatarUrl,
          refCode: savedMeCode,
          coins: 0,
          referralsCount: 0,
        });
      } finally {
        setIsAuthLoading(false);
      }
    },
    [refCode, savedMeCode, loadCampaign]
  );

  // Supabase Auth session check + live auth state listener
  useEffect(() => {
    let mounted = true;

    const initSession = async () => {
      try {
        const { data } = await supabase.auth.getSession();
        if (!mounted) return;
        if (data.session?.user) {
          await syncUserWithCampaign(data.session.user);
        } else {
          setIsAuthLoading(false);
        }
      } catch {
        if (mounted) setIsAuthLoading(false);
      }
    };

    void initSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!mounted) return;
      if (session?.user) {
        void syncUserWithCampaign(session.user);
      } else {
        syncedUserEmailRef.current = null;
        setProfile(null);
        setIsAuthLoading(false);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [syncUserWithCampaign]);

  const handleGoogleSignIn = useCallback(async () => {
    setIsSigningIn(true);
    setAuthError(null);
    try {
      const pathPart = window.location.pathname === '/' ? '' : window.location.pathname;
      const redirectTo = window.location.origin + pathPart + window.location.search;
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo,
        },
      });
      if (error) {
        throw error;
      }
    } catch {
      setAuthError('לא הצלחנו לפתוח את ההתחברות עם Google. נסו שוב בעוד רגע.');
      setIsSigningIn(false);
    }
  }, []);

  const handleSignOut = useCallback(async () => {
    try {
      await supabase.auth.signOut();
    } finally {
      syncedUserEmailRef.current = null;
      setProfile(null);
      setSavedMeCode(null);
      try {
        window.localStorage.removeItem(MY_REF_STORAGE_KEY);
      } catch {
        // ignore storage errors
      }
    }
  }, []);

  const handleCelebrate = useCallback(
    (xRatio = 0.5, yRatio = 0.35, count = 65) => {
      setConfettiBurst({
        id: burstCounterRef.current++,
        xRatio,
        yRatio,
        count,
      });
    },
    []
  );

  const { settings, top_coins, top_refs } = campaign;

  return (
    <div dir="rtl" className="relative isolate min-h-screen text-slate-900">
      <AmbientBackground />
      <ConfettiCanvas burst={confettiBurst} />

      <Navbar channelUrl={channelUrl} />

      {refCode && (
        <ReferralBanner
          refCode={refCode}
          channelUrl={channelUrl}
          welcomeReward={settings.welcome_reward}
          currencyName={settings.currency_name}
        />
      )}

      <main>
        <HeroSection
          title={settings.title}
          currencyName={settings.currency_name}
          endDate={settings.end_date}
          serverTimeOffsetMs={serverTimeOffsetMs}
          channelUrl={channelUrl}
          refCode={refCode}
          welcomeReward={settings.welcome_reward}
          profile={profile}
          savedMeCode={savedMeCode}
          isAuthLoading={isAuthLoading}
          isSigningIn={isSigningIn}
          authError={authError}
          onGoogleSignIn={() => void handleGoogleSignIn()}
          onSignOut={() => void handleSignOut()}
          onCelebrate={handleCelebrate}
        />

        <CampaignRules
          currencyName={settings.currency_name}
          referralReward={settings.referral_reward}
          welcomeReward={settings.welcome_reward}
          tier10Bonus={settings.tier10_bonus}
          tier20Bonus={settings.tier20_bonus}
          channelUrl={channelUrl}
          onCelebrate={handleCelebrate}
        />

        <CoinCatcherGame
          currencyName={settings.currency_name}
          channelUrl={channelUrl}
          onCelebrate={handleCelebrate}
        />

        <PrizePodium prizes={settings.prizes} onCelebrate={handleCelebrate} />

        <LeaderboardSection
          topCoins={top_coins}
          topRefs={top_refs}
          currencyName={settings.currency_name}
          channelUrl={channelUrl}
          isLoading={isLoading}
          errorMessage={errorMessage}
          onRefresh={() => void loadCampaign()}
        />
      </main>

      <SponsorsAndTerms
        sponsors={settings.sponsors}
        termsText={settings.terms_text}
        channelUrl={channelUrl}
      />
    </div>
  );
}
