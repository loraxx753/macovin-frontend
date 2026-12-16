import { Button } from '@/components/Atoms/Button';

const rails = [
  'Shared domain language',
  'Gherkin acceptance stories',
  'Storybook',
  'Playwright',
  'WCAG',
  'CI',
] as const;

export function EngineeringTrack() {
  return (
    <section aria-labelledby="engineering-heading">
      <p className="eyebrow text-primary">XL and XXL</p>
      <h2
        id="engineering-heading"
        className="mt-3 max-w-3xl font-display text-3xl uppercase tracking-tight md:text-4xl text-balance"
      >
        Rails as exhaust. R&amp;D as a super-task.
      </h2>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-surface/80 md:text-lg text-pretty">
        XL stands up the rails so tickets, stories, and gates fall out of
        shipping instead of endless grooming. XXL is R&amp;D: a lean cycle run
        as one super-task, plus persona agents as employees on those tickets.
        Not a cold buy. Macovin is the tip of the spear for that process.
      </p>

      <article className="panel mt-10 flex flex-col gap-6 bg-surface p-6 text-ink md:flex-row md:items-start md:justify-between md:p-8">
        <div className="max-w-xl">
          <p className="eyebrow">XL</p>
          <h3 className="mt-3 font-display text-2xl uppercase">
            Spec-driven engineering rails
          </h3>
          <p className="mt-4 text-sm leading-relaxed text-ink-muted md:text-base">
            Shared vocabulary, executable specs, deterministic gates. Day-2
            owner gets the keys, then a clean exit. Meanwhile keeps the shop.
            This company site is the tip-of-spear sample of that habit.
          </p>
        </div>
        <ul className="grid flex-1 gap-2 sm:grid-cols-2 md:max-w-md">
          {rails.map((rail) => (
            <li
              key={rail}
              className="border-[2px] border-ink bg-atmosphere px-3 py-2 text-sm font-bold uppercase tracking-wide"
            >
              {rail}
            </li>
          ))}
        </ul>
      </article>

      <article className="panel mt-4 bg-secondary-soft p-6 text-ink md:p-8">
        <p className="eyebrow">XXL</p>
        <h3 className="mt-3 font-display text-2xl uppercase">
          R&amp;D and agent employees
        </h3>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-muted md:text-base">
          Pocket size. Build, time what held, learn, in one super-task.
          Pre-prompted persona agents complete and comment on tickets as seats
          so the stakeholder loop stays in the ticket. Not on the cold menu.
        </p>
      </article>

      <div className="mt-8">
        <Button to="/contact" className="no-underline">
          Talk about XL
        </Button>
      </div>
    </section>
  );
}
