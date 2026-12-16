import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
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
import {
  DEFAULT_CAMPAIGN_STATE,
  buildChannelUrl,
  fetchCampaignPublicState,
  parseReferralCode,
  type CampaignPublicState,
} from './utils/campaign';

export default function App() {
  const [campaign, setCampaign] = useState<CampaignPublicState>(DEFAULT_CAMPAIGN_STATE);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [serverTimeOffsetMs, setServerTimeOffsetMs] = useState(0);
  const [confettiBurst, setConfettiBurst] = useState<ConfettiBurstRequest | null>(null);
  const burstCounterRef = useRef(1);

  const refCode = useMemo(() => {
    if (typeof window === 'undefined') return null;
    return parseReferralCode(window.location.search);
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
