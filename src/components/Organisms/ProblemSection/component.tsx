import { PageSection } from '@/components/Molecules/PageSection';

export function ProblemSection() {
  return (
    <section
      id="problem"
      aria-labelledby="problem-heading"
      className="scroll-mt-24 border-b-[3px] border-ink bg-atmosphere"
    >
      <PageSection as="div">
        <p className="eyebrow">The room</p>
        <h2
          id="problem-heading"
          className="mt-3 max-w-3xl font-display text-3xl uppercase tracking-tight md:text-4xl text-balance"
        >
          Everybody already knows when an ask can&apos;t work
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted md:text-lg text-pretty">
          That should sound wrong to the whole room. Usually only one seat says
          so. Everybody else nods. Somebody writes it down. The build pays for
          it.
        </p>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          <div className="panel bg-primary p-6 text-primary-fg md:p-8">
            <h3 className="font-display text-xl uppercase md:text-2xl">
              Why it&apos;s hard
            </h3>
            <p className="mt-4 text-sm leading-relaxed md:text-base">
              Rooms buy more meetings instead of a lock on the logic. Tools for
              writing things down have been around for years. Teams drop them
              the first time the sprint gets tight. Every seat owns a dialect.
              Nobody owns the lock.
            </p>
          </div>
          <div className="panel bg-secondary p-6 text-primary-fg md:p-8">
            <h3 className="font-display text-xl uppercase md:text-2xl">
              Why now
            </h3>
            <p className="mt-4 text-sm leading-relaxed md:text-base">
              AI didn&apos;t invent that meeting. It replaced the seat that said
              &quot;that can&apos;t work&quot; with &quot;no problem boss,&quot;
              then of course didn&apos;t deliver. Same broken ask. Nobody heard
              the refusal when it mattered.
            </p>
          </div>
          <div className="panel bg-tertiary p-6 text-tertiary-fg md:p-8">
            <h3 className="font-display text-xl uppercase md:text-2xl">
              Why us
            </h3>
            <p className="mt-4 text-sm leading-relaxed md:text-base">
              Name the thing once. Keep it in files the Day-2 owner can edit.
              Make people and agents stay in that canon. Hand over the keys.
              Macovin is who you pay. Meanwhile is the factory.
            </p>
          </div>
        </div>
      </PageSection>
    </section>
  );
}
