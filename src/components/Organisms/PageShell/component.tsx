import { ReactNode } from 'react';
import { SiteHeader } from '@/components/Organisms/SiteHeader';
import { SiteFooter } from '@/components/Organisms/SiteFooter';
import { StickyCta } from '@/components/Organisms/StickyCta';

type PageShellProps = {
  children: ReactNode;
};

export function PageShell({ children }: PageShellProps) {
  return (
    <div className="flex min-h-screen w-full flex-col bg-surface text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:border-[3px] focus:border-ink focus:bg-primary focus:px-4 focus:py-2 focus:font-bold focus:text-primary-fg focus:outline-none"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main-content" className="flex-1 pb-24 md:pb-0" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter />
      <StickyCta />
    </div>
  );
}
