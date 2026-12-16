export type SiteExample = {
  id: string;
  title: string;
  summary: string;
  /** Size label for proof shelf when applicable. */
  size?: 'Small' | 'Medium' | 'Large' | 'XL' | 'XXL';
  /** shipped = live product; anonymous = process proof; idea = not done; spear = tip-of-spear habit. */
  status?: 'shipped' | 'anonymous' | 'idea' | 'spear';
  url?: string;
};

/** Work shelf ordered by size proof, then later site ideas. No third-party Wix credit. */
export const siteExamples: SiteExample[] = [
  {
    id: 'third-party-project',
    title: 'Third-party project',
    size: 'Small',
    status: 'anonymous',
    summary:
      'Anonymous voice stand-up. Process only: their material into a voice repo, then pieces that still sound like them. No book content on this shelf. We\'ve run this loop.',
  },
  {
    id: 'shimmering-stars',
    title: 'Shimmering Stars',
    size: 'Medium',
    status: 'shipped',
    url: 'https://shimmeringstars.org',
    summary:
      'Live product stamp from the same shop. The clock proof: deliverables getting faster on a real site, not a vanity commit chart.',
  },
  {
    id: 'brand-persona',
    title: 'Brand public persona',
    size: 'Large',
    status: 'idea',
    summary:
      'Anonymous brand-persona stand-up. Public houses and doors that hold, plus design tokens into the theme when that shape fits. Not shipped yet.',
  },
  {
    id: 'tip-of-spear',
    title: 'Macovin + Meanwhile',
    size: 'XL',
    status: 'spear',
    url: 'https://github.com/MeanwhileJS/meanwhile',
    summary:
      'Tip of the spear. This company site and the open factory. Rails and gates as exhaust from shipping. Process evolves in the project by automating the next agentic layer.',
  },
  {
    id: 'rnd-employees',
    title: 'R&D super-task',
    size: 'XXL',
    status: 'idea',
    summary:
      'Pocket R&D. Lean cycle as one super-task, plus persona agents as employees on tickets. Not a cold buy.',
  },
  {
    id: 'elder-care',
    title: 'Caring through the end',
    status: 'idea',
    summary:
      'Later / secondary site idea. One place with what you need when you’re caring for someone at the end of life.',
  },
  {
    id: 'texas-workers-rights',
    title: 'Job rights, one role at a time',
    status: 'idea',
    summary:
      'Later / secondary site idea. Real answers for a specific job, starting with one role. Plain language you can use under stress.',
  },
];
