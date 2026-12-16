import { PageSection } from '@/components/Molecules/PageSection';
import { CaseCard } from '@/components/Molecules/CaseCard';

const cases = [
  {
    size: 'Small',
    title: 'Personal voice',
    problem:
      'They already think with AI. The publish draft reads like obvious slop, so they stall or quit.',
    whyNotDiy:
      'A one-off paste is thin context. Nobody owns a repo that holds cadence, boundaries, and what is allowed to leave.',
    whatTheyBuy:
      'A voice repo from their material, a first piece that sounds like them, and files they can edit.',
    proof:
      "We've run this loop on an anonymous third-party stand-up. Process only. Stranger closes at list are still untested.",
  },
  {
    size: 'Medium',
    title: 'Notes to a lasting site',
    problem:
      'Strong thinking lives in chats, a dense PDF, or an hour brain dump. It never becomes a site that still sounds like them.',
    whyNotDiy:
      "A template shop can ship pages. It doesn't stand up the repo first, so the next edit drifts generic.",
    whatTheyBuy:
      'Voice repo plus a site or product stamp from that canon. They own the repo and the site.',
    proof:
      'Shimmering Stars. Live product from the same shop, and the clock: deliverables getting faster (local, tickets, commit, production under three minutes).',
  },
  {
    size: 'Large',
    title: 'Brand that holds',
    problem:
      'Web, email, and sales copy sound like three different companies. Every new hire restarts telephone.',
    whyNotDiy:
      'A brand PDF does not keep an assistant or freelancer in canon. Polish is not a living repo.',
    whatTheyBuy:
      'Brand public persona across touchpoints, and design tokens into the theme when that shape fits.',
    proof:
      'Anonymous brand-persona stand-up is the idea shape. Not shipped yet. Token bridge not in main yet.',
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
        <p className="eyebrow">Size map</p>
        <h2
          id="cases-heading"
          className="mt-3 max-w-3xl font-display text-3xl uppercase tracking-tight md:text-4xl text-balance"
        >
          Same habit. Different size.
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted md:text-lg text-pretty">
          Situation shapes only. Proof points at Work. Dollars stay in the
          conversation when we name a fit.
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
