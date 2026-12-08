import { PageSection } from '@/components/Molecules/PageSection';
import { CaseCard } from '@/components/Molecules/CaseCard';

const cases = [
  {
    size: 'Small',
    price: '$7,500',
    title: 'Personal voice',
    problem:
      'They already think with AI. The publish draft reads like obvious slop, so they stall or quit.',
    whyNotDiy:
      'A one-off paste is thin context. Nobody owns a repo that holds cadence, boundaries, and canon.',
    whatTheyBuy:
      'A voice repo from their material, a first piece that sounds like them, and files they can edit.',
    proof:
      "We've run this loop. List price is the ask. Stranger closes at list are still untested.",
  },
  {
    size: 'Medium',
    price: '$12,000',
    title: 'Notes to a lasting site',
    problem:
      'Strong thinking lives in chats, a dense PDF, or an hour brain dump. It never becomes a site that still sounds like them.',
    whyNotDiy:
      'A template shop can ship pages. It does not stand up voice canon first, so the next edit drifts generic.',
    whatTheyBuy:
      'Voice repo plus a site or product stamp from that canon. They own the repo and the site.',
    proof: 'Live factory proof on a shipped site from the same shop.',
  },
  {
    size: 'Large',
    price: '$30,000',
    title: 'Brand that holds',
    problem:
      'Web, email, and sales copy sound like three different companies. Every new hire restarts telephone.',
    whyNotDiy:
      'A brand PDF does not keep an assistant or freelancer in canon. Polish is not a living repo.',
    whatTheyBuy:
      'Brand voice across touchpoints, cohorts, and messaging on top of the voice and site layers.',
    proof: 'Live factory proof on brand-shaped stand-ups. No invented stranger dollars.',
  },
] as const;

export function TestCases() {
  return (
    <section
      id="cases"
      aria-labelledby="cases-heading"
      className="scroll-mt-24 border-b-[3px] border-ink bg-atmosphere"
    >
      <PageSection as="div">
        <p className="eyebrow">Test cases</p>
        <h2
          id="cases-heading"
          className="mt-3 max-w-3xl font-display text-3xl uppercase tracking-tight md:text-4xl text-balance"
        >
          Three shapes someone can shop
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted md:text-lg text-pretty">
          Same habit at three sizes. Situation shapes only. List prices from the
          claim sheet.
        </p>
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {cases.map((item) => (
            <CaseCard key={item.size} {...item} />
          ))}
        </div>
      </PageSection>
    </section>
  );
}
