type Props = {
  size: string;
  price: string;
  title: string;
  problem: string;
  whyNotDiy: string;
  whatTheyBuy: string;
  proof: string;
};

export function CaseCard({
  size,
  price,
  title,
  problem,
  whyNotDiy,
  whatTheyBuy,
  proof,
}: Props) {
  return (
    <article className="panel flex flex-col border-[3px] border-ink bg-surface p-6 text-ink md:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="eyebrow">{size}</p>
        <p className="inline-block border-[3px] border-ink bg-primary px-2 font-display text-2xl text-primary-fg">
          {price}
        </p>
      </div>
      <h3 className="mt-3 font-display text-2xl uppercase">{title}</h3>
      <dl className="mt-6 space-y-4 text-sm leading-relaxed md:text-base">
        <div>
          <dt className="font-bold uppercase tracking-wide">Problem</dt>
          <dd className="mt-1 text-ink-muted">{problem}</dd>
        </div>
        <div>
          <dt className="font-bold uppercase tracking-wide">Why not DIY</dt>
          <dd className="mt-1 text-ink-muted">{whyNotDiy}</dd>
        </div>
        <div>
          <dt className="font-bold uppercase tracking-wide">What they buy</dt>
          <dd className="mt-1 text-ink-muted">{whatTheyBuy}</dd>
        </div>
        <div>
          <dt className="font-bold uppercase tracking-wide">Proof shape</dt>
          <dd className="mt-1 text-ink-muted">{proof}</dd>
        </div>
      </dl>
    </article>
  );
}
