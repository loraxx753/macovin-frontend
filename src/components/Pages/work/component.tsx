import { PageComponentType } from '@/lib/types';
import { PageShell } from '@/components/Organisms/PageShell';
import { SectionIntro } from '@/components/Molecules/SectionIntro';
import { PageSection } from '@/components/Molecules/PageSection';
import { Button } from '@/components/Atoms/Button';
import { Photo, PhotoCredit } from '@/components/Atoms/Photo';
import { SiteExample, siteExamples } from '@/lib/examples';
import { PhotoCreditKey } from '@/lib/photos';
import { cn } from '@/lib/utils';

const photoById: Record<string, PhotoCreditKey> = {
  'third-party-project': 'contactDesk',
  'shimmering-stars': 'workStars',
  'brand-persona': 'homeTogether',
  'tip-of-spear': 'aboutPath',
  'rnd-employees': 'heroHome',
  'elder-care': 'workElder',
  'texas-workers-rights': 'workNurses',
};

const extraCopy: Record<
  string,
  { forWhom: string; detail: string }
> = {
  'third-party-project': {
    forWhom: 'Small. Anonymous on purpose until a public name is cleared.',
    detail:
      'Process, not the book: gather material that already sounds like them, stand a voice repo, ship a first piece that still holds, hand over files they can edit. Loop proof only.',
  },
  'shimmering-stars': {
    forWhom:
      'Medium. Live product stamp, and the proof that deliverables are getting faster.',
    detail:
      'What shipped: production sign-in (Google and GitHub), crash reporting, and page views with no private birth-chart data in the analytics. Clock: local run, tickets, commit, production under three minutes. That stopwatch is the speed story.',
  },
  'brand-persona': {
    forWhom:
      'Large. Brand public persona and brand-to-system when tokens fit. Idea only.',
    detail:
      'What would hold: houses and doors that stay one person in public, files a Day-2 owner can edit, design tokens into the theme when that shape is sold. Token bridge is not in main yet. Pro bono path is not a finished stand-up.',
  },
  'tip-of-spear': {
    forWhom:
      'XL. Macovin is the tip of the spear. Meanwhile keeps the shop.',
    detail:
      'Tickets, CST, Storybook, Playwright, WCAG, and CI as exhaust from shipping, not grooming theater. This site is the sample. Evolution of the process happens in the project by automating another agentic layer.',
  },
  'rnd-employees': {
    forWhom: 'XXL. Pocket R&D. Not a cold buy.',
    detail:
      'Lean cycle as one super-task: stand it up, time what held, keep that. Pre-prompted persona agents act as employees on tickets (complete, comment, hand off) so the stakeholder loop stays in the ticket.',
  },
  'elder-care': {
    forWhom:
      'Later / secondary site idea. Situation shape only. Off the cold offer menu.',
    detail:
      'If we build it: what to ask, what to expect, where the forms and numbers are, how to keep relatives from talking past each other. Plain language. Readable when you’re wiped.',
  },
  'texas-workers-rights': {
    forWhom:
      'Later / secondary site idea. Situation shape only. Off the cold offer menu.',
    detail:
      'If we build it: what you can refuse, what has to be in writing, who to call, and how the workplace type changes it.',
  },
};

function statusLabel(example: SiteExample): string {
  if (example.size) {
    if (example.status === 'shipped') return `${example.size} / shipped`;
    if (example.status === 'anonymous') return `${example.size} / loop proof`;
    if (example.status === 'spear') return `${example.size} / tip of the spear`;
    return `${example.size} / idea`;
  }
  if (example.status === 'shipped') return 'Shipped / live';
  if (example.status === 'anonymous') return 'Loop proof / anonymous';
  return 'Idea / coming work';
}

export const WorkPage: PageComponentType = () => {
  return (
    <PageShell>
      <section className="relative overflow-hidden border-b-[3px] border-ink bg-grain">
        <PageSection className="pb-8 md:pb-10">
          <SectionIntro as="h1" eyebrow="Work" title="Factory proof by size">
            <p>
              Small through XXL on one shelf. Shimmering Stars is the Medium
              clock: deliverables getting faster. This site is the tip of the
              spear for XL. Dollars stay in the conversation. No named-person
              cases. No third-party Wix credit.
            </p>
          </SectionIntro>
        </PageSection>
      </section>

      <PageSection className="space-y-16 pt-2 md:space-y-24">
        {siteExamples.map((example, index) => {
          const photo = photoById[example.id] ?? 'workElder';
          const copy = extraCopy[example.id];
          const featured = example.id === 'shimmering-stars';
          const panelTone = featured ? 'bg-primary' : 'bg-secondary-soft';

          return (
            <article
              key={example.id}
              className={cn(
                'panel grid gap-0 overflow-hidden',
                featured
                  ? 'md:grid-cols-[1.1fr_0.9fr]'
                  : 'md:grid-cols-2',
                !featured && index % 2 === 1 && 'md:[&>figure]:order-2',
              )}
            >
              <figure className="flex flex-col border-b-[3px] border-ink md:border-b-0 md:border-r-[3px]">
                <Photo
                  id={photo}
                  priority={featured}
                  className={cn(
                    'w-full object-cover md:aspect-auto md:h-0 md:min-h-72 md:flex-1',
                    featured ? 'aspect-[16/11]' : 'aspect-[5/4]',
                  )}
                />
                <div className="border-t-[3px] border-ink bg-surface px-3 py-2">
                  <PhotoCredit id={photo} className="mt-0" />
                </div>
              </figure>
              <div
                className={cn(
                  'p-6 md:p-8',
                  panelTone,
                  featured ? 'text-primary-fg' : 'text-ink',
                )}
              >
                <p className={cn('eyebrow', featured ? 'text-ink' : undefined)}>
                  {statusLabel(example)}
                </p>
                <h2
                  className={cn(
                    'mt-3 font-display uppercase tracking-tight text-balance',
                    featured ? 'text-3xl md:text-5xl' : 'text-3xl md:text-4xl',
                  )}
                >
                  {example.url ? (
                    <a
                      href={example.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-inherit no-underline decoration-[3px] underline-offset-4 hover:underline"
                    >
                      {example.title}
                    </a>
                  ) : (
                    example.title
                  )}
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-pretty opacity-90">
                  {example.summary}
                </p>
                {copy ? (
                  <div className="mt-6 space-y-4 text-base leading-relaxed text-pretty opacity-85">
                    <p>{copy.forWhom}</p>
                    <p>{copy.detail}</p>
                  </div>
                ) : null}
                {example.url ? (
                  <div className="mt-8">
                    <Button
                      href={example.url}
                      target="_blank"
                      rel="noreferrer"
                      variant="secondary"
                      className="no-underline"
                    >
                      Visit {new URL(example.url).host}
                    </Button>
                  </div>
                ) : null}
              </div>
            </article>
          );
        })}
      </PageSection>

      <section className="border-t-[3px] border-ink bg-band-dusk text-surface">
        <PageSection>
          <h2 className="max-w-2xl font-display text-3xl uppercase tracking-tight text-primary md:text-4xl text-balance">
            Got a size that fits?
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-surface/80 md:text-lg text-pretty">
            Voice repo, site stamp, brand that holds, rails, or R&amp;D talk.
            Tell us which shape fits. We name dollars in the conversation.
            Messy notes welcome.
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

WorkPage.path = '/work';
