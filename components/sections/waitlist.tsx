'use client';
import { useCallback, Fragment, useState } from 'react';
import { cn } from '@/lib/utils';
import { ArrowRight, ArrowDown, ChevronDown } from 'lucide-react';

type BonusesCollapsibleProps = {
  bonuses: readonly string[];
  bonusesToggleShow: string;
  bonusesToggleHide: string;
};

const BonusesCollapsible = ({
  bonuses,
  bonusesToggleShow,
  bonusesToggleHide,
}: BonusesCollapsibleProps) => {
  const [open, setOpen] = useState(false);
  const contentId = 'waitlist-bonuses';

  return (
    <div className="mx-auto w-full max-w-xl">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={contentId}
        onClick={() => setOpen((v) => !v)}
        className="mx-auto flex items-center gap-1 rounded-md px-2 py-1 text-sm font-medium text-zinc-700 hover:text-zinc-900"
      >
        <ChevronDown
          className={cn(
            'h-4 w-4 transition-transform duration-200 text-zinc-400',
            open ? 'rotate-180' : 'rotate-0'
          )}
          aria-hidden="true"
        />
        <span>{open ? bonusesToggleHide : bonusesToggleShow}</span>
      </button>
      {open && (
        <ul
          id={contentId}
          className="mt-2 mx-auto w-fit flex flex-wrap items-center justify-center text-left"
        >
          {bonuses.map((item, index) => {
            const isBonus = index >= bonuses.length - 3;
            return (
              <li
                key={`${item}-${index}`}
                className={cn(
                  "flex items-center before:mx-2 before:content-['•'] first:before:content-['']",
                  isBonus
                    ? 'text-orange-500 before:text-zinc-400'
                    : 'text-zinc-700 before:text-zinc-400'
                )}
              >
                {item}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

type WaitlistSectionProps = {
  title: string;
  description: string;
  rotatingWords: readonly string[];
  payNowLabel: string;
  bonuses: readonly string[];
  stepsLine: readonly string[];
  bonusesToggleShow: string;
  bonusesToggleHide: string;
};

export function WaitlistSection({
  title,
  description,
  payNowLabel,
  bonuses,
  stepsLine,
  bonusesToggleShow,
  bonusesToggleHide,
}: WaitlistSectionProps) {
  const handlePayNow = useCallback(() => {
    // Fire Google Ads conversion event if available
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (window as any).gtag_report_conversion?.()
    } catch {
      // no-op
    }
    window.open(
      'https://getwaitlist.com/waitlist/31868',
      '_blank',
      'noopener,noreferrer',
    );
  }, []);

  return (
    <section
      id="waitlist"
      className="flex flex-col gap-8 px-6 py-20 sm:px-12 bg-[#f4f5ff] scroll-mt-24 sm:scroll-mt-28"
    >
      <div className="max-w-xl mx-auto text-center">
        <div className="flex flex-col gap-4 mb-4">
          <div className="flex items-center justify-center gap-3">
            <span aria-hidden="true" className="text-3xl sm:text-4xl">
              🎁
            </span>
            <h2 className="bg-linear-to-r from-[#6366f1] via-[#a855f7] to-[#ec4899] bg-clip-text text-3xl font-semibold text-transparent sm:text-4xl">
              {title}
            </h2>
          </div>
          <p className="text-base text-zinc-800 font-medium">{description}</p>
        </div>
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center sm:gap-x-3 gap-y-2 text-zinc-700">
          {stepsLine.map((text, index) => (
            <Fragment key={`waitlist-step-${index}`}>
              <span className="inline-block text-sm sm:text-base font-medium text-center w-full sm:max-w-[18rem]">
                {text}
              </span>
              {index < stepsLine.length - 1 && (
                <Fragment>
                  <ArrowDown aria-hidden="true" className="h-4 w-4 shrink-0 text-zinc-400 sm:hidden" />
                  <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 text-zinc-400 hidden sm:block" />
                </Fragment>
              )}
            </Fragment>
          ))}
        </div>
        <div className="flex justify-center mt-10">
          <button
            type="button"
            onClick={handlePayNow}
            className="inline-flex items-center justify-center rounded-full bg-linear-to-r from-[#a855f7] via-[#ec4899] to-[#f97316] px-8 py-3.5 text-base font-semibold text-white shadow-[0_24px_54px_-22px_rgba(168,85,247,0.85)] transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ec4899]"
          >
            {payNowLabel}
          </button>
        </div>
        <div className="mt-2 flex justify-center">
          <BonusesCollapsible
            bonuses={bonuses}
            bonusesToggleShow={bonusesToggleShow}
            bonusesToggleHide={bonusesToggleHide}
          />
        </div>
      </div>
    </section>
  );
}
