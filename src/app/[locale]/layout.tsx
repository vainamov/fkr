import '@/styles/globals.css';
import '@/styles/theme.scss';
import '../../../public/index.css';

import { beVietnamPro } from '@/fonts';
import { Metadata } from 'next';
import { cookies } from 'next/headers';
import { PropsWithChildren } from 'react';
import { Providers } from './providers';

const APP_NAME = 'Fabian Krahtz';
const APP_DEFAULT_TITLE = 'Fabian Krahtz — fkr.fi';
const APP_TITLE_TEMPLATE = '%s — fkr.fi';
const APP_DESCRIPTION =
  'I am an Application Developer based in Hannover, Germany';

export const metadata: Metadata = {
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: APP_DEFAULT_TITLE,
  },
  applicationName: APP_NAME,
  description: APP_DESCRIPTION,
  formatDetection: {
    telephone: false,
  },
  icons: [
    {
      rel: 'icon',
      url: '/favicon.ico',
    },
  ],
  // manifest: '/manifest.json',
  metadataBase: new URL('http://localhost:3000'),
  openGraph: {
    description: APP_DESCRIPTION,
    siteName: APP_NAME,
    title: {
      default: APP_DEFAULT_TITLE,
      template: APP_TITLE_TEMPLATE,
    },
    type: 'website',
  },
  themeColor: '#FFFFFF',
  title: {
    default: APP_DEFAULT_TITLE,
    template: APP_TITLE_TEMPLATE,
  },
  twitter: {
    card: 'summary',
    description: APP_DESCRIPTION,
    title: {
      default: APP_DEFAULT_TITLE,
      template: APP_TITLE_TEMPLATE,
    },
  },
  viewport: 'width=device-width, initial-scale=1',
};

// export function generateStaticParams() {
//   return [{ locale: 'en' }, { locale: 'de' }];
// }

export default async function RootLayout({
  children,
  params: { locale },
}: PropsWithChildren<{ params: { locale?: string } }>) {
  const theme = cookies().get('theme');

  return (
    <html data-theme={theme?.value ?? 'detect'} lang={locale}>
      <head />

      <body className={beVietnamPro.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
