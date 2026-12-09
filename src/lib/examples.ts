export type SiteExample = {
  id: string;
  title: string;
  summary: string;
  /** shipped = live MVP; idea = coming work. Defaults to idea when omitted. */
  status?: 'shipped' | 'idea';
  url?: string;
};

/** Short blurbs for the Work page. Source: macovin/project-ideas. */
export const siteExamples: SiteExample[] = [
  {
    id: 'shimmering-stars',
    title: 'Shimmering Stars',
    status: 'shipped',
    url: 'https://shimmeringstars.org',
    summary:
      'A live astrology site we already run in the same factory. Birth charts and the product week around them. It shipped. Live factory proof by product name.',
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
