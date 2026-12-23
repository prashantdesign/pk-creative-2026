import React from 'react';
import type { SiteContent } from '@/types';
import Header from '@/components/public/header';
import Footer from '@/components/public/footer';
import Motion from '@/components/public/motion';

/** Header, footer, maintenance screen and the animation switch: the frame around every public page. */
export default function SiteShell({
  content,
  children,
}: {
  content: SiteContent | null;
  children: React.ReactNode;
}) {
  if (content?.isMaintenanceModeEnabled) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center p-6 text-center">
        <h1 className="display display-lg">Back soon</h1>
        <p className="mt-4 max-w-md text-lg text-muted-foreground">
          This site is being updated. Please check back in a little while.
        </p>
      </div>
    );
  }

  return (
    <div className={`site flex min-h-screen flex-col bg-background ${content?.areAnimationsEnabled === false ? 'no-animations' : ''}`}>
      <Header siteName={content?.siteName} logoUrl={content?.logoUrl} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      {content?.areAnimationsEnabled !== false && <Motion />}
      <Footer content={content} />
    </div>
  );
}
