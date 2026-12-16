import { ArrowLeft, ExternalLink, FileText } from 'lucide-react';
import type { CampaignSponsor } from '../utils/campaign';
import { SmartImage } from './SmartImage';

interface SponsorsAndTermsProps {
  sponsors: CampaignSponsor[];
  termsText: string;
  channelUrl: string;
}

export function SponsorsAndTerms({
  sponsors,
  termsText,
  channelUrl,
}: SponsorsAndTermsProps) {
  return (
    <>
      {/* Conditional Sponsors Section — strictly hidden when sponsors is empty */}
      {sponsors.length > 0 && (
        <section
          id="sponsors"
          aria-labelledby="sponsors-heading"
          data-testid="sponsors-section"
          className="border-t border-slate-200 bg-slate-50 py-14 sm:py-16"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="text-center">
              <p className="text-sm font-bold text-[#0343aa]">בחסות</p>
              <h2
                id="sponsors-heading"
                className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl"
              >
                נותני החסות למבצע
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
              {sponsors.map((sponsor, idx) => {
                const content = (
                  <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-5 text-center transition-all duration-150 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-sm">
                    {sponsor.image_url && (
                      <SmartImage
                        src={sponsor.image_url}
                        alt={sponsor.name || 'לוגו חסות'}
                        fallbackLabel={sponsor.name}
                        className="h-16 w-full object-contain"
                      />
                    )}
                    {sponsor.name && (
                      <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-slate-800">
                        <span>{sponsor.name}</span>
                        {sponsor.link_url && (
                          <ExternalLink className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                        )}
                      </span>
                    )}
                  </div>
                );

                return sponsor.link_url ? (
                  <a
                    key={`${sponsor.name}-${idx}`}
                    href={sponsor.link_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0343aa]"
                  >
                    {content}
                  </a>
                ) : (
                  <div key={`${sponsor.name}-${idx}`}>{content}</div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Terms & Conditions Section */}
      <section
        id="terms"
        aria-labelledby="terms-heading"
        className="scroll-mt-20 border-t border-slate-200 bg-slate-50 py-14 sm:py-16"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
            <div className="flex items-center gap-2.5">
              <FileText className="h-5 w-5 text-[#0343aa]" aria-hidden="true" />
              <h2 id="terms-heading" className="text-xl font-extrabold text-slate-900 sm:text-2xl">
                תקנון המבצע
              </h2>
            </div>
            <p
              data-testid="terms-text"
              className="mt-4 max-w-[72ch] whitespace-pre-line text-sm leading-7 text-slate-600 sm:text-base"
            >
              {termsText}
            </p>
          </div>
        </div>
      </section>

      {/* Final Conversion Strip & Quiet Footer */}
      <footer className="bg-[#02235c] text-blue-100">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="flex flex-col items-center justify-between gap-6 border-b border-white/15 pb-10 text-center sm:flex-row sm:text-right">
            <div>
              <p className="text-2xl font-extrabold text-white">ערוץ הלוח</p>
              <p className="mt-1 text-sm text-blue-200">
                מבצע האסימונים וחבר מביא חבר · כל מטבע מקרב אתכם לפודיום
              </p>
            </div>

            <a
              href={channelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-l from-amber-400 to-yellow-300 px-6 py-3 text-base font-extrabold text-blue-950 shadow-lg transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>כניסה לערוץ הלוח</span>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-6 flex flex-col items-center justify-between gap-3 text-xs text-blue-200/80 sm:flex-row">
            <p>© {new Date().getFullYear()} ערוץ הלוח. כל הזכויות שמורות.</p>
            <div className="flex items-center gap-5">
              <a href="#prizes" className="transition-colors hover:text-white">
                הפרסים
              </a>
              <a href="#rules" className="transition-colors hover:text-white">
                כללים
              </a>
              <a href="#terms" className="transition-colors hover:text-white">
                תקנון
              </a>
              <a
                href="/admin"
                className="text-blue-200/70 underline-offset-2 transition-colors hover:text-amber-300 hover:underline"
              >
                כניסת מנהלים
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
