type Props = {
  size: string;
  title: string;
  problem: string;
  whyNotDiy: string;
  whatTheyBuy: string;
  proof: string;
};

export function CaseCard({
  size,
  title,
  problem,
  whyNotDiy,
  whatTheyBuy,
  proof,
}: Props) {
  return (
    <article className="panel flex flex-col border-[3px] border-ink bg-surface p-6 text-ink md:p-8">
      <p className="eyebrow">{size}</p>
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
          <dt className="font-bold uppercase tracking-wide">What they walk away with</dt>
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
