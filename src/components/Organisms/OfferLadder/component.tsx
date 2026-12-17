import { PageSection } from '@/components/Molecules/PageSection';
import { Button } from '@/components/Atoms/Button';
import { ReactNode } from 'react';

const studioSizes = [
  {
    size: 'Small',
    title: 'Voice & knowledge repo',
    body: 'Turn raw notes, chats, or research into a voice repo you own, plus a first piece that still sounds like you. Proof on Work: an anonymous third-party loop (process only).',
  },
  {
    size: 'Medium',
    title: 'Website / product stamp',
    body: 'Includes Small. Stamp that canon into a lasting site or product-shaped deliverable you own. Proof on Work: Shimmering Stars, and the clock that shows deliverables getting faster.',
  },
  {
    size: 'Large',
    title: 'Brand & brand-to-system',
    body: 'Brand public persona across the touchpoints that matter, and design tokens into the theme when that shape fits. Token bridge is not in main yet. Proof on Work: anonymous brand-persona idea, not shipped.',
  },
] as const;

type Props = {
  engineeringSlot?: ReactNode;
};

export function OfferLadder({ engineeringSlot }: Props) {
  return (
    <section
      id="offers"
      aria-labelledby="offers-heading"
      className="scroll-mt-24 border-y-[3px] border-ink bg-band-dusk text-surface"
    >
      <PageSection as="div">
        <p className="eyebrow text-primary">Sizes</p>
        <h2
          id="offers-heading"
          className="mt-3 max-w-3xl font-display text-3xl uppercase tracking-tight md:text-4xl text-balance"
        >
          Stand-ups by size. You keep the files.
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-surface/80 md:text-lg text-pretty">
          Process chapters, not a price list. One-time stand-up, clean handoff,
          no retainer trap. Talk to us and we name a fit. Dollars stay in the
          conversation.
        </p>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {studioSizes.map((tier) => (
            <article
              key={tier.size}
              className="panel flex flex-col bg-surface p-6 text-ink md:p-8"
            >
              <p className="eyebrow">{tier.size}</p>
              <h3 className="mt-3 font-display text-2xl uppercase">
                {tier.title}
              </h3>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-muted md:text-base">
                {tier.body}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-8">
          <Button to="/contact" className="no-underline">
            Talk about a size
          </Button>
        </div>

        {engineeringSlot ? (
          <div className="mt-16 border-t-[3px] border-ink/40 pt-12">
            {engineeringSlot}
          </div>
        ) : null}
      </PageSection>
    </section>
  );
}
