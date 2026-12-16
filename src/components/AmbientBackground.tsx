import { ASSETS } from '../constants/assets';

export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      data-testid="ambient-background"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Layer 1: Deep Royal Blue Sapphire Base */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#022057] via-[#0343aa] to-[#0a2f7a]" />

      {/* Layer 2: Electric Royal & Golden Shift */}
      <div className="animate-bg-layer-two absolute inset-0 bg-gradient-to-tr from-[#072363] via-[#1d4ed8] to-[#03368f] will-change-[opacity]" />

      {/* Layer 3: Midnight Imperial Blue & Warm Gold Horizon */}
      <div className="animate-bg-layer-three absolute inset-0 bg-gradient-to-bl from-[#021944] via-[#0343aa] to-[#1e3a8a] will-change-[opacity]" />

      {/* Soft Hero Photographic Texture Veil */}
      <img
        src={ASSETS.heroBg}
        alt=""
        referrerPolicy="no-referrer"
        className="absolute inset-0 h-full w-full object-cover opacity-[0.14]"
      />

      {/* Drifting Luminous Orbs using pure radial gradients (zero blur filter cost, silky 60fps) */}
      <div className="animate-orb-a absolute -right-24 top-[6%] h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(251,191,36,0.26)_0%,rgba(251,191,36,0.08)_42%,transparent_70%)] will-change-transform" />
      <div className="animate-orb-b absolute -left-24 top-[38%] h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle,rgba(96,165,250,0.28)_0%,rgba(59,130,246,0.09)_45%,transparent_70%)] will-change-transform" />
      <div className="animate-orb-a absolute bottom-[-10%] right-[18%] h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(253,224,71,0.22)_0%,rgba(245,158,11,0.06)_45%,transparent_70%)] will-change-transform" />

      {/* Subtle Floating Ambient Coin Accents */}
      <img
        src={ASSETS.coin50}
        alt=""
        referrerPolicy="no-referrer"
        className="animate-ambient-coin absolute left-[6%] top-[18%] h-20 w-20 object-contain opacity-[0.12] will-change-transform"
      />
      <img
        src={ASSETS.coin20}
        alt=""
        referrerPolicy="no-referrer"
        className="animate-ambient-coin absolute right-[7%] top-[54%] h-16 w-16 object-contain opacity-[0.12] will-change-transform"
        style={{ animationDelay: '2.4s' }}
      />
      <img
        src={ASSETS.coin10}
        alt=""
        referrerPolicy="no-referrer"
        className="animate-ambient-coin absolute bottom-[12%] left-[14%] h-14 w-14 object-contain opacity-[0.12] will-change-transform"
        style={{ animationDelay: '4.6s' }}
      />
    </div>
  );
}
