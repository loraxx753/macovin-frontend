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
  'shimmering-stars': 'workStars',
  'elder-care': 'workElder',
  'texas-workers-rights': 'workNurses',
};

const extraCopy: Record<
  string,
  { forWhom: string; detail: string }
> = {
  'shimmering-stars': {
    forWhom:
      'Proof the factory ships. Not a demo. Not a pitch deck slide. Same shop that holds a voice repo when that’s the job.',
    detail:
      'What shipped: production sign-in (Google and GitHub), crash reporting, and page views with no private birth-chart data in the analytics. Smaller stopwatch: local run, tickets, commit, production under three minutes.',
  },
  'elder-care': {
    forWhom:
      'Later / secondary. For the person holding it together when someone in the family is dying. Not this season’s front door.',
    detail:
      'If we build it: what to ask, what to expect, where the forms and numbers are, how to keep relatives from talking past each other. Plain language. Readable when you’re wiped.',
  },
  'texas-workers-rights': {
    forWhom:
      'Later / secondary. For people in specific Texas jobs who need real answers. Nurses first. Not this season’s front door.',
    detail:
      'If we build it: what you can refuse, what has to be in writing, who to call, and how hospital vs clinic vs agency changes it.',
  },
};

function statusLabel(example: SiteExample): string {
  return example.status === 'shipped'
    ? 'Shipped / MVP done'
    : 'Idea / coming work';
}

export const WorkPage: PageComponentType = () => {
  return (
    <PageShell>
      <section className="relative overflow-hidden border-b-[3px] border-ink bg-grain">
        <PageSection className="pb-8 md:pb-10">
          <SectionIntro as="h1" eyebrow="Work" title="Factory proof (sites later)">
            <p>
              Voice content is the front door this season. What&apos;s below is
              factory proof and later / secondary site ideas. One already
              shipped. The rest say so. No fake “portfolio” theater.
            </p>
          </SectionIntro>
        </PageSection>
      </section>

      <PageSection className="space-y-16 pt-2 md:space-y-24">
        {siteExamples.map((example, index) => {
          const photo = photoById[example.id] ?? 'workElder';
          const copy = extraCopy[example.id];
          const featured = index === 0;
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
              <div className={cn('p-6 md:p-8', panelTone, featured ? 'text-primary-fg' : 'text-ink')}>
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
            Got chats and notes that already sound like you?
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-surface/80 md:text-lg text-pretty">
            That&apos;s the front door. Tell us. List prices live on the home
            ladder. Messy notes welcome.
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
