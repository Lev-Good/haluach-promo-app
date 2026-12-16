import { ArrowLeft } from 'lucide-react';

interface NavbarProps {
  channelUrl: string;
}

export function Navbar({ channelUrl }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/15 bg-[#022d75]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:gap-8 sm:px-6">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className="shrink-0 whitespace-nowrap text-xl font-extrabold tracking-tight text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"
        >
          ערוץ הלוח
        </a>

        {/* Zone 2: Clean single-line nav links */}
        <nav
          aria-label="ניווט ראשי"
          className="hidden items-center gap-7 text-sm font-semibold text-blue-100 md:flex"
        >
          <a
            href="#mini-game"
            className="shrink-0 whitespace-nowrap transition-colors hover:text-amber-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"
          >
            משחק הדגמה
          </a>
          <a
            href="#prizes"
            className="shrink-0 whitespace-nowrap transition-colors hover:text-amber-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"
          >
            הפרסים
          </a>
          <a
            href="#rules"
            className="shrink-0 whitespace-nowrap transition-colors hover:text-amber-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"
          >
            איך מרוויחים
          </a>
          <a
            href="#leaderboard"
            className="shrink-0 whitespace-nowrap transition-colors hover:text-amber-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"
          >
            מובילים
          </a>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="shrink-0">
          <a
            href={channelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-gradient-to-l from-amber-400 to-yellow-300 px-4 py-2 text-sm font-extrabold text-blue-950 shadow-sm transition-transform duration-150 hover:-translate-y-0.5 hover:from-amber-300 hover:to-yellow-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span>הצטרפו לערוץ</span>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}
