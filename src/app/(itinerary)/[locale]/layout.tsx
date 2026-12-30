import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function ItineraryLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!routing.locales.some((language) => language === locale)) notFound();

  return (
    <html lang={locale === 'zh' ? 'zh-CN' : locale}>
      <head>
        <meta name="google-adsense-account" content="ca-pub-9279583389810634" />
        <template data-adsense-disabled="" dangerouslySetInnerHTML={{ __html: "<script async src=\"https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9279583389810634\" crossorigin=\"anonymous\"></script>" }} />
      </head>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
