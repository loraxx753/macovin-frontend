import { PageComponentType } from '@/lib/types';
import { PageShell } from '@/components/Organisms/PageShell';
import { ProblemSection } from '@/components/Organisms/ProblemSection';
import { OfferLadder } from '@/components/Organisms/OfferLadder';
import { EngineeringTrack } from '@/components/Organisms/EngineeringTrack';
import { TestCases } from '@/components/Organisms/TestCases';
import { Button } from '@/components/Atoms/Button';
import { Photo, PhotoCredit } from '@/components/Atoms/Photo';
import { SplitFeature } from '@/components/Organisms/SplitFeature';
import { PageSection } from '@/components/Molecules/PageSection';
import { FaqList } from '@/components/Molecules/FaqList';

const faqs = [
  {
    question: 'Can’t I just DIY this with ChatGPT?',
    answer:
      'Paste can get you a first draft. The hard part is a voice repo that still holds next week: cadence, boundaries, and what you refuse to sound like. We stand that up once so the next piece stays in your canon.',
  },
  {
    question: 'Is this a retainer?',
    answer:
      'Studio sizes are one-time stand-ups. You walk away with the files and a clean handoff. After the canon holds, short pieces can be a quoted pack if you want more. No monthly trap baked into the list.',
  },
  {
    question: 'Have people paid these list prices?',
    answer:
      'List prices are published asks on the ladder. We’ve run this loop and have live factory proof. A cheaper friend close proved the habit, not the list. Stranger closes at list are still untested.',
  },
  {
    question: 'What do you actually sell?',
    answer:
      'Content in your voice. We use your chats, writing, skills, and notes so the next piece sounds like you. Macovin is who you pay. Meanwhile is the factory that keeps the voice-repo habit.',
  },
  {
    question: 'How do we start?',
    answer:
      'Send the messy version. Chats, drafts, notes, whatever already sounds like you. We’ll read it and say which size fits.',
  },
] as const;

export const IndexPage: PageComponentType = () => {
  return (
    <PageShell>
      <section className="relative min-h-[min(100svh,52rem)] overflow-hidden border-b-[3px] border-ink md:min-h-[min(100svh,44rem)]">
        <div className="absolute inset-0">
          <Photo
            id="heroHome"
            priority
            className="h-full w-full object-cover animate-ken-slow"
          />
          <div className="absolute inset-0 bg-ink/75" />
          <div className="absolute inset-0 bg-halftone opacity-40 mix-blend-overlay" />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-primary/40 to-transparent" />
        </div>
        <div className="relative z-10 mx-auto flex min-h-[min(100svh,52rem)] max-w-6xl flex-col justify-end px-4 pb-16 pt-10 md:min-h-[min(100svh,44rem)] md:px-8 md:pb-20">
          <p className="animate-fade-up wordmark text-hero leading-none text-primary drop-shadow-[3px_3px_0_hsl(var(--ink))]">
            Macovin
          </p>
          <h1 className="animate-fade-up-delay mt-5 max-w-2xl font-display text-2xl uppercase leading-tight text-surface md:text-3xl text-balance">
            Messy expertise and drifting specs, turned into repos and sites you own
          </h1>
          <p className="animate-fade-up-late mt-4 max-w-lg text-base leading-relaxed text-surface/85 md:text-lg text-pretty">
            We stand up the voice, the site, or the rails once. You keep the
            files. Meanwhile is the factory that ships that habit.
          </p>
          <div className="animate-fade-up-late mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button to="/contact" className="no-underline">
              Talk to us
            </Button>
            <Button href="#offers" variant="secondary" className="no-underline">
              See the sizes
            </Button>
          </div>
          <div className="mt-8">
            <PhotoCredit id="heroHome" className="text-surface/70" />
          </div>
        </div>
      </section>

      <ProblemSection />

      <OfferLadder engineeringSlot={<EngineeringTrack />} />

      <TestCases />

      <PageSection>
        <SplitFeature
          photo="aboutPath"
          reverse
          eyebrow="Meanwhile"
          title="Macovin sells the voice. Meanwhile keeps the voice repo."
        >
          <p>
            Same tooling, same habits. Want the longer version? About page and
            the company docs. Or just ask. Curious beats a brochure every time.
          </p>
          <p>
            Factory code:{' '}
            <a
              href="https://github.com/MeanwhileJS/meanwhile"
              target="_blank"
              rel="noreferrer"
            >
              Meanwhile on GitHub
            </a>
            .
          </p>
          <div className="pt-2">
            <Button to="/about" variant="secondary" className="no-underline">
              How we work
            </Button>
          </div>
        </SplitFeature>
      </PageSection>

      <section
        aria-labelledby="proof-heading"
        className="border-y-[3px] border-ink bg-atmosphere"
      >
        <PageSection as="div">
          <div className="panel flex flex-col gap-6 bg-primary p-6 md:flex-row md:items-end md:justify-between md:p-10">
            <div className="max-w-2xl text-primary-fg">
              <p className="eyebrow text-ink">Proof</p>
              <h2
                id="proof-heading"
                className="mt-3 font-display text-3xl uppercase tracking-tight md:text-4xl text-balance"
              >
                Factory is live. Voice jobs come next.
              </h2>
              <p className="mt-4 text-base leading-relaxed md:text-lg text-pretty">
                Shimmering Stars ships from the same shop. Sites stay later /
                secondary. The front door this season is voice content. List
                prices are published asks. Stranger closes at list are still
                untested.
              </p>
            </div>
            <Button to="/work" variant="tertiary" className="no-underline shrink-0">
              See the proof
            </Button>
          </div>
        </PageSection>
      </section>

      <PageSection>
        <p className="eyebrow">Straight answers</p>
        <h2 className="mt-3 max-w-2xl font-display text-3xl uppercase tracking-tight md:text-4xl text-balance">
          Questions we get
        </h2>
        <FaqList items={faqs} className="mt-8" />
      </PageSection>

      <section
        aria-labelledby="close-heading"
        className="border-t-[3px] border-ink bg-band-dusk text-surface"
      >
        <PageSection as="div">
          <p className="eyebrow text-primary">Next step</p>
          <h2
            id="close-heading"
            className="mt-3 max-w-2xl font-display text-3xl uppercase tracking-tight text-primary md:text-4xl text-balance"
          >
            Got chats and notes that already sound like you?
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-surface/80 md:text-lg text-pretty">
            Send the messy version. We&apos;ll say which size fits. List prices
            are on the ladder above. Messy notes welcome.
          </p>
          <div className="mt-8">
            <Button to="/contact" className="no-underline">
              Talk to us
            </Button>
          </div>
        </PageSection>
      </section>
    </PageShell>
  );
};

IndexPage.path = '/';
