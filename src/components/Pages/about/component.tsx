import { PageComponentType } from '@/lib/types';
import { PageShell } from '@/components/Organisms/PageShell';
import { SectionIntro } from '@/components/Molecules/SectionIntro';
import { PageSection } from '@/components/Molecules/PageSection';
import { Button } from '@/components/Atoms/Button';
import { Photo, PhotoCredit } from '@/components/Atoms/Photo';
import { SplitFeature } from '@/components/Organisms/SplitFeature';
import { FaqList } from '@/components/Molecules/FaqList';

const habits = [
  {
    title: 'Run it on our shop first',
    body: "We use the same factory habit on our own work before we sell the stand-up. Voice repo practice and live rails on this site. If it doesn't hold for us, it doesn't leave the shop.",
    tone: 'bg-primary text-primary-fg',
    span: 'md:col-span-2',
  },
  {
    title: 'Time what held',
    body: 'Stand it up, run the clock, keep what worked. StudioTrack for voice, site, and brand. EngineeringTrack for spec-driven rails. Fixed scope. You keep the repo.',
    tone: 'bg-secondary text-secondary-fg',
    span: 'md:col-span-1',
  },
  {
    title: 'Hand over the keys',
    body: 'Day-2 owner gets files they can edit. Clean exit. No retainer trap baked into the list.',
    tone: 'bg-tertiary text-tertiary-fg',
    span: 'md:col-span-1',
  },
] as const;

const faqs = [
  {
    question: 'Is Macovin a big agency?',
    answer:
      'Nah. Small company. Meanwhile is the factory. Macovin is who you pay. We stand up a repo you own: voice, site, brand, or engineering rails.',
  },
  {
    question: 'What are the sizes?',
    answer:
      'Small through Large cover voice repo, site stamp, and brand that holds (tokens when that shape fits). XL is rails and gates as exhaust. XXL is pocket R&D: a lean super-task plus agent employees on tickets. Dollars stay in the conversation.',
  },
  {
    question: 'Why a voice repo?',
    answer:
      'A thin paste is mirroring. A voice repo keeps the next piece in your canon, the same way a shared lock keeps a room from inventing a second meaning of done.',
  },
] as const;

export const AboutPage: PageComponentType = () => {
  return (
    <PageShell>
      <section className="relative min-h-[48vh] overflow-hidden border-b-[3px] border-ink md:min-h-[56vh]">
        <Photo
          id="aboutPath"
          priority
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-ink/70" />
        <div className="absolute inset-0 bg-halftone opacity-35 mix-blend-overlay" />
        <div className="relative z-10 mx-auto flex min-h-[48vh] max-w-6xl flex-col justify-end px-4 pb-12 pt-10 md:min-h-[56vh] md:px-8 md:pb-16">
          <p className="eyebrow text-primary">About</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl uppercase tracking-tight text-surface md:text-5xl text-balance">
            How we work
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-surface/85 md:text-lg text-pretty">
            Macovin&apos;s a small company and the tip of the spear.
            Meanwhile&apos;s the factory. We run the habit on our own shop
            first, then stand the repo up once for you. You keep the files.
          </p>
          <PhotoCredit id="aboutPath" className="text-surface/50" />
        </div>
      </section>

      <PageSection>
        <SectionIntro title="The broken ask should sound wrong">
          <p>
            Everybody already knows when an ask can&apos;t work. Usually only
            one seat says so. Everybody else nods. Somebody writes it down. The
            build pays for it.
          </p>
        </SectionIntro>
        <div className="mt-10 max-w-3xl space-y-5 text-base leading-relaxed text-ink-muted md:text-lg text-pretty">
          <p>
            AI didn&apos;t invent that meeting. It replaced the seat that said
            &quot;that can&apos;t work&quot; with &quot;no problem boss,&quot;
            then of course didn&apos;t deliver. Same broken ask. Nobody heard
            the refusal when it mattered.
          </p>
          <p>
            We name the thing once. Keep it in a repo the Day-2 owner can edit.
            Make people and agents stay in that canon. Hand over the keys. If
            we don&apos;t know yet, we say that.
          </p>
          <p>
            Same habit as a voice repo. Chats and notes stay private until you
            promote them. What leaves should still sound like you. A room&apos;s
            ask should still mean one thing. The listener changes. The gate
            doesn&apos;t.
          </p>
        </div>
      </PageSection>

      <section className="border-y-[3px] border-ink bg-band-dusk text-surface">
        <PageSection>
          <p className="eyebrow text-primary">Two tracks</p>
          <h2 className="mt-3 max-w-3xl font-display text-3xl uppercase tracking-tight md:text-4xl text-balance">
            Studio for stand-ups. Engineering for rails.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-surface/80 md:text-lg text-pretty">
            Same factory habit on both tracks. Fixed scope. Clean handoff.
            Dollars stay in the conversation.
          </p>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <article className="panel bg-surface p-6 text-ink md:p-8">
              <p className="eyebrow">StudioTrack</p>
              <h3 className="mt-3 font-display text-2xl uppercase">
                Voice, site, brand
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-ink-muted md:text-base">
                Small through Large. Stand up a voice repo, stamp it into a
                lasting site, or map brand across the touchpoints that matter.
                One-time stand-ups. You own the files.
              </p>
            </article>
            <article className="panel bg-surface p-6 text-ink md:p-8">
              <p className="eyebrow">EngineeringTrack</p>
              <h3 className="mt-3 font-display text-2xl uppercase">
                Spec-driven rails
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-ink-muted md:text-base">
                XL. Shared domain language, acceptance stories, Storybook,
                Playwright, WCAG, and CI so people and agents ship from the same
                lock. Day-2 exit. XXL is pocket R&amp;D, not a cold buy.
              </p>
            </article>
          </div>
          <div className="mt-8">
            <Button href="/#offers" className="no-underline">
              See the sizes
            </Button>
          </div>
        </PageSection>
      </section>

      <section className="border-b-[3px] border-ink bg-surface-2">
        <PageSection>
          <p className="eyebrow">Working habit</p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {habits.map((habit) => (
              <div
                key={habit.title}
                className={`panel p-6 ${habit.tone} ${habit.span}`}
              >
                <h2 className="font-display text-2xl uppercase">{habit.title}</h2>
                <p className="mt-3 max-w-prose text-sm leading-relaxed md:text-base">
                  {habit.body}
                </p>
              </div>
            ))}
          </div>
        </PageSection>
      </section>

      <PageSection>
        <SplitFeature
          photo="homeTogether"
          eyebrow="Who’s in the room"
          title="Same standard for every seat"
        >
          <p>
            You, the person pointing, and whoever helps fill the draft all get
            to say “I don’t know yet.” Including whoever has to report up.
          </p>
          <p>
            Paste can get a first draft. Canon that holds is the hard part. We
            time that on our own work first, then stand it up once so the next
            piece, page, or sprint stays in the same lock.
          </p>
        </SplitFeature>
      </PageSection>

      <PageSection>
        <h2 className="font-display text-3xl uppercase tracking-tight md:text-4xl text-balance">
          Quick answers
        </h2>
        <FaqList items={faqs} className="mt-8" />
      </PageSection>

      <section className="border-t-[3px] border-ink bg-band-dusk text-surface">
        <PageSection>
          <h2 className="max-w-2xl font-display text-3xl uppercase tracking-tight text-primary md:text-4xl text-balance">
            Want more detail?
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-surface/80 md:text-lg text-pretty">
            Company docs are on GitHub. The factory is Meanwhile. Home has the
            sizes. Dollars stay in the conversation. If that fits, tell us.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              href="https://github.com/loraxx753/macovin"
              target="_blank"
              rel="noreferrer"
              className="no-underline"
            >
              Company docs
            </Button>
            <Button
              href="https://github.com/MeanwhileJS/meanwhile"
              target="_blank"
              rel="noreferrer"
              variant="secondary"
              className="no-underline"
            >
              Meanwhile factory
            </Button>
            <Button to="/contact" variant="ghost" className="text-surface no-underline hover:text-ink">
              Talk to us
            </Button>
          </div>
        </PageSection>
      </section>
    </PageShell>
  );
};

AboutPage.path = '/about';
