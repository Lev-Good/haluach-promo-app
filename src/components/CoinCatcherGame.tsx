import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowLeft, Play, RotateCcw, Sparkles } from 'lucide-react';
import { ASSETS, getCoinAsset, type CoinDenomination } from '../constants/assets';
import { pickRandomCoinValue } from '../utils/campaign';
import { SmartImage } from './SmartImage';

interface CoinCatcherGameProps {
  currencyName: string;
  channelUrl: string;
  onCelebrate: (xRatio?: number, yRatio?: number, count?: number) => void;
}

interface ActiveCoin {
  id: number;
  value: CoinDenomination;
  xPercent: number;
  yPercent: number;
  expiresAt: number;
}

interface CatchEffect {
  id: number;
  value: CoinDenomination;
  xPercent: number;
  yPercent: number;
}

type GamePhase = 'idle' | 'playing' | 'finished';

const ROUND_SECONDS = 30;
const MAX_VISIBLE_COINS = 7;

const SPARKLE_VECTORS = [
  { tx: '-38px', ty: '-34px' },
  { tx: '38px', ty: '-32px' },
  { tx: '-44px', ty: '14px' },
  { tx: '44px', ty: '16px' },
  { tx: '0px', ty: '-48px' },
  { tx: '-20px', ty: '36px' },
  { tx: '22px', ty: '34px' },
];

export function CoinCatcherGame({
  currencyName,
  channelUrl,
  onCelebrate,
}: CoinCatcherGameProps) {
  const [phase, setPhase] = useState<GamePhase>('idle');
  const [score, setScore] = useState(0);
  const [caughtCount, setCaughtCount] = useState(0);
  const [bestScore, setBestScore] = useState<number>(() => {
    try {
      const saved = window.localStorage.getItem('haluach_demo_best');
      return saved ? Math.max(0, parseInt(saved, 10) || 0) : 0;
    } catch {
      return 0;
    }
  });
  const [timeLeft, setTimeLeft] = useState(ROUND_SECONDS);
  const [coins, setCoins] = useState<ActiveCoin[]>([]);
  const [effects, setEffects] = useState<CatchEffect[]>([]);
  const [zushaLine, setZushaLine] = useState(
    'לחצו על הכפתור ותראו איך מטבעות 10, 20 ו-50 קופצים מכל כיוון!'
  );
  const [zushaHop, setZushaHop] = useState(false);

  const nextIdRef = useRef(1);
  const scoreRef = useRef(0);
  const bestScoreRef = useRef(bestScore);

  const spawnCoins = useCallback((count: number) => {
    const now = Date.now();
    setCoins((prev) => {
      const valid = prev.filter((c) => c.expiresAt > now);
      const room = Math.max(0, MAX_VISIBLE_COINS - valid.length);
      const toCreate = Math.min(count, room);
      if (toCreate <= 0) return valid;

      const created: ActiveCoin[] = [];
      for (let i = 0; i < toCreate; i++) {
        const value = pickRandomCoinValue(Math.random());
        const lifespan = value === 50 ? 2500 : value === 20 ? 3100 : 3600;
        // Keep well inside arena bounds so nothing clips on mobile or desktop
        const xPercent = 13 + Math.random() * 74;
        const yPercent = 18 + Math.random() * 64;
        created.push({
          id: nextIdRef.current++,
          value,
          xPercent,
          yPercent,
          expiresAt: now + lifespan,
        });
      }
      return [...valid, ...created];
    });
  }, []);

  const triggerZushaBounce = useCallback((line: string) => {
    setZushaLine(line);
    setZushaHop(true);
    window.setTimeout(() => setZushaHop(false), 520);
  }, []);

  const startRound = useCallback(() => {
    scoreRef.current = 0;
    setScore(0);
    setCaughtCount(0);
    setTimeLeft(ROUND_SECONDS);
    setCoins([]);
    setEffects([]);
    setPhase('playing');
    triggerZushaBounce('יאללה, הזמן רץ! תפסו כמה שיותר מטבעות של 50!');
    // Immediately burst 4 coins so the user gets instant tactile gratification
    window.setTimeout(() => spawnCoins(4), 40);
  }, [spawnCoins, triggerZushaBounce]);

  // Countdown & spawner while playing
  useEffect(() => {
    if (phase !== 'playing') return;

    const timerInterval = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setPhase('finished');
          setCoins([]);
          const finalScore = scoreRef.current;
          if (finalScore > bestScoreRef.current) {
            bestScoreRef.current = finalScore;
            setBestScore(finalScore);
            try {
              window.localStorage.setItem('haluach_demo_best', String(finalScore));
            } catch {
              // ignore storage errors
            }
          }
          setZushaLine(
            finalScore >= 200
              ? `אלוף אמיתי! אספת ${finalScore} ${currencyName} בהדגמה — בוא לקחת את זה על אמת בערוץ!`
              : `איזה כיף! צברת ${finalScore} ${currencyName} בהדגמה — רוצה לנסות לשבור שיא?`
          );
          onCelebrate(0.5, 0.45, 90);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    const spawnerInterval = window.setInterval(() => {
      spawnCoins(2);
    }, 820);

    const cleanupInterval = window.setInterval(() => {
      const now = Date.now();
      setCoins((prev) => prev.filter((c) => c.expiresAt > now));
    }, 350);

    return () => {
      window.clearInterval(timerInterval);
      window.clearInterval(spawnerInterval);
      window.clearInterval(cleanupInterval);
    };
  }, [phase, spawnCoins, currencyName, onCelebrate]);

  const handleCatchCoin = (coin: ActiveCoin) => {
    setCoins((prev) => prev.filter((c) => c.id !== coin.id));

    const updatedScore = scoreRef.current + coin.value;
    scoreRef.current = updatedScore;
    setScore(updatedScore);
    setCaughtCount((prev) => prev + 1);

    const effectId = nextIdRef.current++;
    setEffects((prev) => [
      ...prev,
      {
        id: effectId,
        value: coin.value,
        xPercent: coin.xPercent,
        yPercent: coin.yPercent,
      },
    ]);
    window.setTimeout(() => {
      setEffects((prev) => prev.filter((e) => e.id !== effectId));
    }, 850);

    if (coin.value === 50) {
      triggerZushaBounce('בינגו!! תפסת מטבע זהב של 50 אסימונים!');
      onCelebrate(0.5, 0.5, 32);
    } else if (coin.value === 20) {
      setZushaLine('יפה מאוד! +20 לארנק ההדגמה — המשך ככה!');
    } else {
      setZushaLine('תפיסה זריזה! עוד +10 בכיס!');
    }
  };

  const handleBonusShower = () => {
    if (phase !== 'playing') {
      startRound();
      return;
    }
    spawnCoins(4);
    triggerZushaBounce('מטר מטבעות מיוחד! תפסו מהר לפני שייעלמו!');
  };

  const progressPercent = Math.round((timeLeft / ROUND_SECONDS) * 100);

  return (
    <section
      id="mini-game"
      className="relative scroll-mt-20 bg-slate-50 py-16 sm:py-20"
      aria-labelledby="mini-game-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header with Zusha Live Commentary */}
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-bold text-[#0343aa]">
              התנסות חיה · בדיוק כמו בערוץ הלוח
            </p>
            <h2
              id="mini-game-heading"
              className="text-balance mt-1.5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
            >
              נסה לתפוס מטבעות עכשיו!
            </h2>
            <p className="mt-2.5 text-base text-slate-600">
              בערוץ הלוח נוחתים בהפתעה מטבעות של 10, 20 ו-50 {currencyName} ל-30 שניות בלבד.
              הרגישו בעצמכם את האקשן במשחק ההדגמה שלנו!
            </p>
          </div>

          {/* Zusha Cheerleader Companion */}
          <div className="flex items-center gap-3 self-stretch rounded-2xl border border-blue-100 bg-white p-3.5 shadow-sm lg:max-w-md lg:self-auto">
            <SmartImage
              src={ASSETS.zusha}
              alt="זושא מעודד במשחק ההדגמה"
              className={`h-16 w-16 shrink-0 object-contain ${zushaHop ? 'animate-zusha-hop' : ''}`}
            />
            <p
              role="status"
              aria-live="polite"
              className="text-sm font-bold leading-snug text-blue-950"
            >
              {zushaLine}
            </p>
          </div>
        </div>

        {/* Game Console Frame */}
        <div className="mt-8 overflow-hidden rounded-3xl border border-blue-900/15 bg-gradient-to-b from-[#0343aa] via-[#023285] to-[#022159] shadow-xl">
          {/* HUD Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 bg-[#02235c]/80 px-5 py-4 text-white sm:px-7">
            <div className="flex flex-wrap items-center gap-5 sm:gap-8">
              <div className="flex items-center gap-2.5">
                <SmartImage
                  src={ASSETS.wallet}
                  alt="ארנק הדגמה"
                  className="h-9 w-9 object-contain"
                />
                <div>
                  <p className="text-xs font-semibold text-blue-200">ניקוד הדגמה</p>
                  <p
                    data-testid="demo-score"
                    className="tabular-nums text-2xl font-extrabold leading-none text-amber-300"
                  >
                    {score}
                  </p>
                </div>
              </div>

              <div className="h-8 w-px bg-white/15" aria-hidden="true" />

              <div>
                <p className="text-xs font-semibold text-blue-200">נתפסו</p>
                <p
                  data-testid="demo-caught"
                  className="tabular-nums text-xl font-bold leading-none text-white"
                >
                  {caughtCount}
                </p>
              </div>

              <div className="h-8 w-px bg-white/15" aria-hidden="true" />

              <div>
                <p className="text-xs font-semibold text-blue-200">זמן נותר</p>
                <p
                  data-testid="demo-timer"
                  className={`tabular-nums text-xl font-extrabold leading-none ${
                    timeLeft <= 5 && phase === 'playing' ? 'text-amber-300' : 'text-white'
                  }`}
                >
                  {timeLeft} שנ׳
                </p>
              </div>

              {bestScore > 0 && (
                <>
                  <div className="hidden h-8 w-px bg-white/15 sm:block" aria-hidden="true" />
                  <div className="hidden sm:block">
                    <p className="text-xs font-semibold text-blue-200">שיא אישי</p>
                    <p className="tabular-nums text-xl font-bold leading-none text-amber-200">
                      {bestScore}
                    </p>
                  </div>
                </>
              )}
            </div>

            <div className="flex items-center gap-2.5">
              {phase === 'playing' && (
                <button
                  type="button"
                  onClick={handleBonusShower}
                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg bg-amber-400 px-3.5 py-2 text-sm font-extrabold text-blue-950 shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>שחרר עוד מטבעות!</span>
                </button>
              )}
              {phase !== 'idle' && (
                <button
                  type="button"
                  onClick={startRound}
                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/25 bg-white/10 px-3.5 py-2 text-sm font-bold text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>משחק חדש</span>
                </button>
              )}
            </div>
          </div>

          {/* Live 30s Progress Line */}
          <div className="h-1.5 w-full bg-blue-950/80" aria-hidden="true">
            <div
              className="h-full bg-gradient-to-l from-yellow-300 via-amber-400 to-amber-500 transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Interactive Playfield */}
          <div
            data-testid="coin-arena"
            className="relative h-[340px] w-full select-none overflow-hidden sm:h-[380px]"
          >
            {/* Subtle radial spotlight grid inside the playfield */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(253,224,71,0.12),transparent_65%)]"
            />

            {/* Idle Start Overlay */}
            {phase === 'idle' && (
              <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center text-white">
                <div className="mb-5 flex items-center justify-center gap-4">
                  <SmartImage
                    src={ASSETS.coin10}
                    alt="מטבע 10 אסימונים"
                    className="animate-coin-orbit h-14 w-14 object-contain drop-shadow-lg sm:h-16 sm:w-16"
                  />
                  <SmartImage
                    src={ASSETS.coin50}
                    alt="מטבע 50 אסימונים"
                    className="animate-coin-orbit h-20 w-20 object-contain drop-shadow-[0_10px_22px_rgba(253,224,71,0.45)] sm:h-24 sm:w-24"
                    style={{ animationDelay: '0.4s' }}
                  />
                  <SmartImage
                    src={ASSETS.coin20}
                    alt="מטבע 20 אסימונים"
                    className="animate-coin-orbit h-16 w-16 object-contain drop-shadow-lg sm:h-18 sm:w-18"
                    style={{ animationDelay: '0.8s' }}
                  />
                </div>

                <h3 className="text-2xl font-extrabold sm:text-3xl">
                  מוכנים ל-30 שניות של מטר מטבעות?
                </h3>
                <p className="mt-2 max-w-md text-sm text-blue-100 sm:text-base">
                  הקליקו או הקישו על המטבעות לפני שייעלמו. מטבעות 50 נדירים ומהירים יותר!
                </p>

                <button
                  type="button"
                  onClick={startRound}
                  data-testid="start-demo-game-btn"
                  className="mt-6 inline-flex min-h-[52px] cursor-pointer items-center gap-2.5 whitespace-nowrap rounded-xl bg-gradient-to-l from-amber-400 via-yellow-300 to-amber-400 px-8 py-3.5 text-lg font-extrabold text-blue-950 shadow-xl shadow-amber-500/30 transition-transform duration-150 hover:-translate-y-0.5 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Play className="h-5 w-5 fill-current" aria-hidden="true" />
                  <span>נסה לתפוס מטבעות עכשיו!</span>
                </button>
              </div>
            )}

            {/* Active Popping Coins */}
            {phase === 'playing' &&
              coins.map((coin) => {
                const sizeClass =
                  coin.value === 50
                    ? 'h-20 w-20 sm:h-24 sm:w-24'
                    : coin.value === 20
                      ? 'h-[72px] w-[72px] sm:h-20 sm:w-20'
                      : 'h-16 w-16 sm:h-[74px] sm:w-[74px]';
                return (
                  <button
                    key={coin.id}
                    type="button"
                    onClick={() => handleCatchCoin(coin)}
                    data-testid={`coin-btn-${coin.value}`}
                    aria-label={`תפוס מטבע ${coin.value} ${currencyName}`}
                    style={{
                      left: `${coin.xPercent}%`,
                      top: `${coin.yPercent}%`,
                    }}
                    className="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full p-1 transition-transform duration-100 hover:scale-110 active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
                  >
                    <div className="animate-coin-pop relative flex items-center justify-center">
                      {coin.value === 50 && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 rounded-full bg-amber-300/35 blur-md"
                        />
                      )}
                      <SmartImage
                        src={getCoinAsset(coin.value)}
                        alt={`מטבע ${coin.value}`}
                        className={`relative z-10 object-contain drop-shadow-[0_8px_16px_rgba(0,0,0,0.45)] ${sizeClass}`}
                      />
                    </div>
                  </button>
                );
              })}

            {/* Catch Sparkles & Floating +Score */}
            {effects.map((effect) => (
              <div
                key={effect.id}
                aria-hidden="true"
                style={{
                  left: `${effect.xPercent}%`,
                  top: `${effect.yPercent}%`,
                }}
                className="pointer-events-none absolute z-20"
              >
                {SPARKLE_VECTORS.map((vec, idx) => (
                  <span
                    key={idx}
                    style={
                      {
                        '--tx': vec.tx,
                        '--ty': vec.ty,
                      } as CSSProperties
                    }
                    className="animate-sparkle absolute h-2.5 w-2.5 rounded-full bg-yellow-300 shadow-[0_0_8px_#fde047]"
                  />
                ))}
                <span
                  dir="ltr"
                  className={`animate-score-float absolute left-1/2 top-0 whitespace-nowrap font-extrabold drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)] ${
                    effect.value === 50
                      ? 'text-3xl text-yellow-300'
                      : effect.value === 20
                        ? 'text-2xl text-amber-300'
                        : 'text-xl text-white'
                  }`}
                >
                  +{effect.value}
                </span>
              </div>
            ))}

            {/* Finished Round Summary */}
            {phase === 'finished' && (
              <div className="relative z-20 flex h-full flex-col items-center justify-center bg-[#022159]/85 px-6 text-center text-white backdrop-blur-sm">
                <p className="text-sm font-bold text-amber-300">סיום סיבוב ההדגמה</p>
                <h3 className="mt-1 text-3xl font-extrabold sm:text-4xl">
                  תפסת{' '}
                  <span className="tabular-nums text-amber-300">
                    {score} {currencyName}
                  </span>{' '}
                  ב-30 שניות!
                </h3>
                <p className="mt-2 max-w-md text-sm text-blue-100 sm:text-base">
                  אהבת את התחושה? בערוץ הלוח כל מטבע שתופסים נצבר בארנק האמיתי שלך ומקדם אותך אל
                  הפרסים הגדולים.
                </p>
                <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row">
                  <a
                    href={channelUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-l from-amber-400 to-yellow-300 px-6 py-3 text-base font-extrabold text-blue-950 shadow-lg transition-transform hover:-translate-y-0.5"
                  >
                    <span>בואו לתפוס על אמת בערוץ</span>
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={startRound}
                    className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl border border-white/30 bg-white/10 px-6 py-3 text-base font-bold text-white transition-colors hover:bg-white/20"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    <span>שחקו שוב</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
