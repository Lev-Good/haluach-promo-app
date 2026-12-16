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
const MAX_VISIBLE_COINS = 8;

const SPARKLE_VECTORS = [
  { tx: '-44px', ty: '-38px' },
  { tx: '44px', ty: '-36px' },
  { tx: '-50px', ty: '16px' },
  { tx: '50px', ty: '18px' },
  { tx: '0px', ty: '-54px' },
  { tx: '-24px', ty: '42px' },
  { tx: '26px', ty: '40px' },
];

export function CoinCatcherGame({
  currencyName,
  channelUrl,
  onCelebrate,
}: CoinCatcherGameProps) {
  const [phase, setPhase] = useState<GamePhase>('idle');
  const [score, setScore] = useState(0);
  const [caughtCount, setCaughtCount] = useState(0);
  const [combo, setCombo] = useState(0);
  const [walletBump, setWalletBump] = useState(false);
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
  const [zushaLine, setZushaLine] = useState('לחצו ותפסו מטבעות 10, 20 ו-50!');
  const [zushaHop, setZushaHop] = useState(false);

  const nextIdRef = useRef(1);
  const scoreRef = useRef(0);
  const bestScoreRef = useRef(bestScore);
  const lastCatchMsRef = useRef(0);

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
        const lifespan = value === 50 ? 2600 : value === 20 ? 3200 : 3700;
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
    lastCatchMsRef.current = 0;
    setScore(0);
    setCaughtCount(0);
    setCombo(0);
    setTimeLeft(ROUND_SECONDS);
    setCoins([]);
    setEffects([]);
    setPhase('playing');
    triggerZushaBounce('קדימה! תפסו את המטבעות!');
    window.setTimeout(() => spawnCoins(5), 40);
  }, [spawnCoins, triggerZushaBounce]);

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
              ? `אלוף! ${finalScore} ${currencyName} ב-30 שניות!`
              : `מעולה! ${finalScore} ${currencyName} בהדגמה!`
          );
          onCelebrate(0.5, 0.45, 95);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    const spawnerInterval = window.setInterval(() => {
      spawnCoins(2);
    }, 760);

    const cleanupInterval = window.setInterval(() => {
      const now = Date.now();
      setCoins((prev) => prev.filter((c) => c.expiresAt > now));
    }, 320);

    return () => {
      window.clearInterval(timerInterval);
      window.clearInterval(spawnerInterval);
      window.clearInterval(cleanupInterval);
    };
  }, [phase, spawnCoins, currencyName, onCelebrate]);

  const handleCatchCoin = (coin: ActiveCoin) => {
    setCoins((prev) => prev.filter((c) => c.id !== coin.id));

    const now = Date.now();
    const isStreak = now - lastCatchMsRef.current < 1900;
    lastCatchMsRef.current = now;
    const nextCombo = isStreak ? combo + 1 : 1;
    setCombo(nextCombo);

    const updatedScore = scoreRef.current + coin.value;
    scoreRef.current = updatedScore;
    setScore(updatedScore);
    setCaughtCount((prev) => prev + 1);

    setWalletBump(true);
    window.setTimeout(() => setWalletBump(false), 320);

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
      triggerZushaBounce('בינגו! +50 זהב!');
      onCelebrate(0.5, 0.5, 42);
    } else if (nextCombo >= 3) {
      triggerZushaBounce(`רצף מטורף x${nextCombo}!`);
    } else if (coin.value === 20) {
      setZushaLine('יפה! +20 לארנק!');
    } else {
      setZushaLine('תפיסה! +10!');
    }
  };

  const handleBonusShower = () => {
    if (phase !== 'playing') {
      startRound();
      return;
    }
    spawnCoins(5);
    triggerZushaBounce('מטר מטבעות! תפסו מהר!');
    onCelebrate(0.5, 0.45, 28);
  };

  const progressPercent = Math.round((timeLeft / ROUND_SECONDS) * 100);

  return (
    <section
      id="mini-game"
      className="relative scroll-mt-20 py-14 sm:py-20"
      aria-labelledby="mini-game-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-[2rem] border border-white/25 bg-white/95 p-6 shadow-2xl backdrop-blur-md sm:p-10">
          {/* Punchy Header + Zusha Live Companion */}
          <div className="flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-center">
            <div>
              <p className="text-base font-extrabold text-[#0343aa] sm:text-lg">
                משחק הדגמה חי
              </p>
              <h2
                id="mini-game-heading"
                className="text-balance mt-1 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl"
              >
                תפסו מטבעות עכשיו!
              </h2>
              <p className="mt-2 text-lg font-bold text-slate-600 sm:text-xl">
                מטבעות 10, 20 ו-50 · 30 שניות אקשן
              </p>
            </div>

            {/* Zusha Cheerleader with Waving GIF seamlessly on pure white */}
            <div className="flex items-center gap-3.5 self-stretch rounded-2xl border-2 border-amber-300 bg-white px-4 py-2.5 shadow-sm lg:max-w-md lg:self-auto">
              <SmartImage
                src={ASSETS.zushaWavingGif}
                alt="זושא מנופף ומעודד במשחק ההדגמה"
                className={`h-20 w-24 shrink-0 object-contain ${zushaHop ? 'animate-zusha-hop' : ''}`}
              />
              <p
                role="status"
                aria-live="polite"
                className="text-base font-extrabold leading-snug text-blue-950 sm:text-lg"
              >
                {zushaLine}
              </p>
            </div>
          </div>

          {/* Game Console Frame */}
          <div className="mt-7 overflow-hidden rounded-3xl border-2 border-blue-900/20 bg-gradient-to-b from-[#0343aa] via-[#023285] to-[#021e54] shadow-xl">
            {/* Oversized HUD Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 bg-[#021d4e]/85 px-5 py-4 text-white sm:px-7">
              <div className="flex flex-wrap items-center gap-5 sm:gap-8">
                <div className="flex items-center gap-3">
                  <SmartImage
                    src={ASSETS.wallet}
                    alt="ארנק הדגמה"
                    className={`h-11 w-11 object-contain ${walletBump ? 'animate-wallet-bump' : ''}`}
                  />
                  <div>
                    <p className="text-sm font-bold text-blue-200">ניקוד</p>
                    <p
                      data-testid="demo-score"
                      className="tabular-nums text-3xl font-extrabold leading-none text-amber-300 sm:text-4xl"
                    >
                      {score}
                    </p>
                  </div>
                </div>

                <div className="h-9 w-px bg-white/15" aria-hidden="true" />

                <div>
                  <p className="text-sm font-bold text-blue-200">נתפסו</p>
                  <p
                    data-testid="demo-caught"
                    className="tabular-nums text-2xl font-extrabold leading-none text-white sm:text-3xl"
                  >
                    {caughtCount}
                  </p>
                </div>

                <div className="h-9 w-px bg-white/15" aria-hidden="true" />

                <div>
                  <p className="text-sm font-bold text-blue-200">זמן</p>
                  <p
                    data-testid="demo-timer"
                    className={`tabular-nums text-2xl font-extrabold leading-none sm:text-3xl ${
                      timeLeft <= 5 && phase === 'playing' ? 'text-amber-300' : 'text-white'
                    }`}
                  >
                    {timeLeft} שנ׳
                  </p>
                </div>

                {combo >= 2 && phase === 'playing' && (
                  <>
                    <div className="h-9 w-px bg-white/15" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-bold text-amber-200">רצף</p>
                      <p className="tabular-nums text-2xl font-extrabold leading-none text-yellow-300 sm:text-3xl">
                        x{combo}
                      </p>
                    </div>
                  </>
                )}

                {bestScore > 0 && (
                  <>
                    <div className="hidden h-9 w-px bg-white/15 sm:block" aria-hidden="true" />
                    <div className="hidden sm:block">
                      <p className="text-sm font-bold text-blue-200">שיא</p>
                      <p className="tabular-nums text-2xl font-extrabold leading-none text-amber-200 sm:text-3xl">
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
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl bg-amber-400 px-4 py-2 text-base font-extrabold text-blue-950 shadow-sm transition-transform hover:-translate-y-0.5 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    <span>מטר מטבעות!</span>
                  </button>
                )}
                {phase !== 'idle' && (
                  <button
                    type="button"
                    onClick={startRound}
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl border border-white/25 bg-white/10 px-4 py-2 text-base font-bold text-white transition-colors hover:bg-white/20 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    <span>שוב</span>
                  </button>
                )}
              </div>
            </div>

            {/* Live 30s Progress Line */}
            <div className="h-2 w-full bg-blue-950/80" aria-hidden="true">
              <div
                className="h-full bg-gradient-to-l from-yellow-300 via-amber-400 to-amber-500 transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            {/* Interactive Playfield */}
            <div
              data-testid="coin-arena"
              className="relative h-[360px] w-full select-none overflow-hidden sm:h-[400px]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(253,224,71,0.16),transparent_65%)]"
              />

              {/* Idle Start Overlay */}
              {phase === 'idle' && (
                <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center text-white">
                  <div className="mb-5 flex items-center justify-center gap-5">
                    <SmartImage
                      src={ASSETS.coin10}
                      alt="מטבע 10 אסימונים"
                      className="animate-coin-orbit h-16 w-16 object-contain drop-shadow-lg sm:h-20 sm:w-20"
                    />
                    <SmartImage
                      src={ASSETS.coin50}
                      alt="מטבע 50 אסימונים"
                      className="animate-coin-orbit h-24 w-24 object-contain drop-shadow-[0_12px_24px_rgba(253,224,71,0.5)] sm:h-28 sm:w-28"
                      style={{ animationDelay: '0.4s' }}
                    />
                    <SmartImage
                      src={ASSETS.coin20}
                      alt="מטבע 20 אסימונים"
                      className="animate-coin-orbit h-18 w-18 object-contain drop-shadow-lg sm:h-22 sm:w-22"
                      style={{ animationDelay: '0.8s' }}
                    />
                  </div>

                  <h3 className="text-3xl font-extrabold sm:text-4xl">
                    מוכנים לתפוס?
                  </h3>

                  <button
                    type="button"
                    onClick={startRound}
                    data-testid="start-demo-game-btn"
                    className="mt-6 inline-flex min-h-[60px] cursor-pointer items-center gap-3 whitespace-nowrap rounded-2xl bg-gradient-to-l from-amber-400 via-yellow-300 to-amber-400 px-9 py-4 text-xl font-extrabold text-blue-950 shadow-2xl shadow-amber-500/35 transition-transform duration-150 hover:-translate-y-1 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-2xl"
                  >
                    <Play className="h-6 w-6 fill-current" aria-hidden="true" />
                    <span>נסה לתפוס מטבעות עכשיו!</span>
                  </button>
                </div>
              )}

              {/* Active Popping Coins */}
              {phase === 'playing' &&
                coins.map((coin) => {
                  const sizeClass =
                    coin.value === 50
                      ? 'h-22 w-22 sm:h-26 sm:w-26'
                      : coin.value === 20
                        ? 'h-20 w-20 sm:h-22 sm:w-22'
                        : 'h-18 w-18 sm:h-20 sm:w-20';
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
                      className="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full p-1 transition-transform duration-100 hover:scale-115 active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
                    >
                      <div className="animate-coin-pop relative flex items-center justify-center">
                        {coin.value === 50 && (
                          <span
                            aria-hidden="true"
                            className="absolute inset-0 rounded-full bg-amber-300/45 blur-md"
                          />
                        )}
                        <SmartImage
                          src={getCoinAsset(coin.value)}
                          alt={`מטבע ${coin.value}`}
                          className={`relative z-10 object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)] ${sizeClass}`}
                        />
                      </div>
                    </button>
                  );
                })}

              {/* Catch Sparkles & Big Floating +Score */}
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
                      className="animate-sparkle absolute h-3 w-3 rounded-full bg-yellow-300 shadow-[0_0_10px_#fde047]"
                    />
                  ))}
                  <span
                    dir="ltr"
                    className={`animate-score-float absolute left-1/2 top-0 whitespace-nowrap font-extrabold drop-shadow-[0_3px_8px_rgba(0,0,0,0.7)] ${
                      effect.value === 50
                        ? 'text-4xl text-yellow-300'
                        : effect.value === 20
                          ? 'text-3xl text-amber-300'
                          : 'text-2xl text-white'
                    }`}
                  >
                    +{effect.value}
                  </span>
                </div>
              ))}

              {/* Finished Round Summary */}
              {phase === 'finished' && (
                <div className="relative z-20 flex h-full flex-col items-center justify-center bg-[#021d4e]/90 px-6 text-center text-white backdrop-blur-sm">
                  <h3 className="text-4xl font-extrabold sm:text-5xl">
                    תפסת{' '}
                    <span className="tabular-nums text-amber-300">
                      {score} {currencyName}!
                    </span>
                  </h3>
                  <p className="mt-2 text-lg font-bold text-blue-100 sm:text-xl">
                    עכשיו בואו לתפוס על אמת בערוץ הלוח
                  </p>
                  <div className="mt-6 flex flex-col items-center gap-3.5 sm:flex-row">
                    <a
                      href={channelUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[54px] items-center gap-2 whitespace-nowrap rounded-2xl bg-gradient-to-l from-amber-400 to-yellow-300 px-7 py-3 text-xl font-extrabold text-blue-950 shadow-lg transition-transform hover:-translate-y-0.5 hover:scale-105"
                    >
                      <span>לערוץ הלוח</span>
                      <ArrowLeft className="h-5 w-5" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={startRound}
                      className="inline-flex min-h-[54px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-2xl border-2 border-white/30 bg-white/10 px-7 py-3 text-xl font-bold text-white transition-colors hover:bg-white/20"
                    >
                      <RotateCcw className="h-5 w-5" aria-hidden="true" />
                      <span>שחקו שוב</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
