import { useState } from 'react';
import { ArrowLeft, ChevronDown, ExternalLink, FileText } from 'lucide-react';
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
  const [termsOpen, setTermsOpen] = useState(true);

  return (
    <>
      {/* Conditional Sponsors Section — strictly hidden when sponsors is empty */}
      {sponsors.length > 0 && (
        <section
          id="sponsors"
          aria-labelledby="sponsors-heading"
          data-testid="sponsors-section"
          className="py-12 sm:py-16"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="rounded-[2rem] border border-white/25 bg-white/95 p-6 shadow-2xl backdrop-blur-md sm:p-10">
              <div className="text-center">
                <p className="text-base font-extrabold text-[#0343aa]">בחסות</p>
                <h2
                  id="sponsors-heading"
                  className="mt-1 text-3xl font-extrabold text-slate-900 sm:text-4xl"
                >
                  נותני החסות
                </h2>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
                {sponsors.map((sponsor, idx) => {
                  const content = (
                    <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-5 text-center transition-all duration-150 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md">
                      {sponsor.image_url && (
                        <SmartImage
                          src={sponsor.image_url}
                          alt={sponsor.name || 'לוגו חסות'}
                          fallbackLabel={sponsor.name}
                          className="h-18 w-full object-contain"
                        />
                      )}
                      {sponsor.name && (
                        <span className="mt-3 inline-flex items-center gap-1 text-base font-extrabold text-slate-800">
                          <span>{sponsor.name}</span>
                          {sponsor.link_url && (
                            <ExternalLink
                              className="h-4 w-4 text-slate-400"
                              aria-hidden="true"
                            />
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
          </div>
        </section>
      )}

      {/* Clean Toggleable Terms & Conditions Section */}
      <section
        id="terms"
        aria-labelledby="terms-heading"
        className="scroll-mt-20 py-10 sm:py-14"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="rounded-3xl border border-white/25 bg-white/95 p-6 shadow-xl backdrop-blur-md sm:p-8">
            <button
              type="button"
              onClick={() => setTermsOpen((prev) => !prev)}
              aria-expanded={termsOpen}
              className="flex w-full cursor-pointer items-center justify-between gap-3 text-right focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0343aa]"
            >
              <span className="flex items-center gap-2.5">
                <FileText className="h-6 w-6 text-[#0343aa]" aria-hidden="true" />
                <h2
                  id="terms-heading"
                  className="text-2xl font-extrabold text-slate-900 sm:text-3xl"
                >
                  תקנון המבצע
                </h2>
              </span>
              <ChevronDown
                className={`h-6 w-6 text-slate-500 transition-transform duration-200 ${
                  termsOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {termsOpen && (
              <p
                data-testid="terms-text"
                className="mt-4 max-w-[70ch] whitespace-pre-line text-base leading-8 text-slate-700 sm:text-lg"
              >
                {termsText}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Final Conversion Strip & Quiet Footer */}
      <footer className="mt-6 border-t border-white/15 bg-[#011842]/90 text-blue-100 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="flex flex-col items-center justify-between gap-6 border-b border-white/15 pb-9 text-center sm:flex-row sm:text-right">
            <div>
              <p className="text-3xl font-extrabold text-white">ערוץ הלוח</p>
              <p className="mt-1 text-lg font-bold text-blue-200">
                תופסים מטבעות · זוכים בפרסים!
              </p>
            </div>

            <a
              href={channelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[54px] shrink-0 items-center gap-2.5 whitespace-nowrap rounded-2xl bg-gradient-to-l from-amber-400 to-yellow-300 px-8 py-3.5 text-xl font-extrabold text-blue-950 shadow-xl transition-transform hover:-translate-y-0.5 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>כניסה לערוץ הלוח</span>
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-6 flex flex-col items-center justify-between gap-3 text-sm text-blue-200/80 sm:flex-row">
            <p>© {new Date().getFullYear()} ערוץ הלוח</p>
            <div className="flex items-center gap-6 font-semibold">
              <a href="#prizes" className="transition-colors hover:text-white">
                הפרסים
              </a>
              <a href="#rules" className="transition-colors hover:text-white">
                הכללים
              </a>
              <a href="#terms" className="transition-colors hover:text-white">
                תקנון
              </a>
              <a
                href="/admin"
                className="text-blue-200/75 underline-offset-2 transition-colors hover:text-amber-300 hover:underline"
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
