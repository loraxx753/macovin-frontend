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
      <p className="eyebrow text-primary">EngineeringTrack</p>
      <h2
        id="engineering-heading"
        className="mt-3 max-w-3xl font-display text-3xl uppercase tracking-tight md:text-4xl text-balance"
      >
        Spec-driven rails. You keep the repo.
      </h2>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-surface/80 md:text-lg text-pretty">
        XL is the public engineering size. We stand up the lock once so people
        and agents ship from the same files. Day-2 owner gets the keys. Clean
        exit.
      </p>

      <article className="panel mt-10 flex flex-col gap-6 bg-surface p-6 text-ink md:flex-row md:items-start md:justify-between md:p-8">
        <div className="max-w-xl">
          <p className="eyebrow">XL</p>
          <h3 className="mt-3 font-display text-2xl uppercase">
            Spec-driven engineering rails
          </h3>
          <p className="mt-2 inline-block w-fit border-[3px] border-ink bg-primary px-2 font-display text-3xl text-primary-fg">
            $100,000
          </p>
          <p className="mt-4 text-sm leading-relaxed text-ink-muted md:text-base">
            Paid discovery is 10 to 15% of the build, credited toward the build
            if you proceed. Rough class $10,000 to $15,000 before a full XL
            commit.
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

      <div className="mt-8">
        <Button to="/contact" className="no-underline">
          Talk about XL
        </Button>
      </div>
    </section>
  );
}
