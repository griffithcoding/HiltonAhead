import Link from 'next/link';
import { hero } from '@/data/hero';
import GlassPanel from '@/components/glass/GlassPanel';

/**
 * "Plan today" — the three live planning tools, on tinted glass beside the
 * homepage hero copy. Content comes from `hero.planToday`.
 */
export default function PlanTodayCard() {
  const { heading, links } = hero.planToday;

  return (
    <GlassPanel
      tone="tint"
      as="aside"
      data-plan-today
      aria-labelledby="plan-today-title"
      className="p-6 sm:p-7"
    >
      <h2 id="plan-today-title" className="eyebrow">
        {heading}
      </h2>
      <ul className="mt-4 flex flex-col">
        {links.map((link) => (
          <li key={link.href} className="border-t border-sand/20 first:border-t-0">
            <Link
              href={link.href}
              className="group flex items-center justify-between gap-4 py-4"
            >
              <span className="flex min-w-0 flex-col gap-1">
                <span className="text-[17px] font-medium leading-tight">
                  {link.label}
                </span>
                <span className="on-photo-soft text-[13px] leading-snug">
                  {link.note}
                </span>
              </span>
              <span
                aria-hidden="true"
                className="shrink-0 transition-transform group-hover:translate-x-0.5"
              >
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </GlassPanel>
  );
}
