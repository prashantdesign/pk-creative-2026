import React from 'react';
import type { Metadata } from 'next';
import { FirebaseClientProvider } from '@/firebase';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/toaster';
import ClientAdminLayout from './client-layout';

export const metadata: Metadata = {
  title: 'PK Creative Admin',
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  manifest: '/pk-admin/manifest.webmanifest',
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  // Firebase, the live theme and toasts are only needed here: public pages are plain server-rendered HTML.
  return (
    <FirebaseClientProvider>
      <ThemeProvider>
        <ClientAdminLayout>{children}</ClientAdminLayout>
        <Toaster />
      </ThemeProvider>
    </FirebaseClientProvider>
  );
}
