import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import type { Metadata, Viewport } from 'next'
import { notFound } from 'next/navigation'
import { hasLocale, NextIntlClientProvider } from 'next-intl'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { preload } from 'react-dom'

import TalkingAvatarSlot from '@/components/avatar/TalkingAvatarSlot'
import Footer from '@/components/Footer'
import { routing } from '@/i18n/routing'
import { shareImage } from '@/lib/site'
import '../globals.css'

const BASE_URL = (process.env.NEXT_PUBLIC_BASE_URL ?? 'https://www.zewar.xyz').replace(/\/$/, '')

// Self-hosted IBM Plex Sans Arabic (OFL, public/fonts; @font-face in globals.css).
// Declared as plain CSS rather than next/font so the files are preloaded only on the ar locale:
// next/font preloads every font of a segment, which made EN pages download ~180KB of Arabic glyphs.
const ARABIC_PRELOAD_FONTS = [
  '/fonts/ibm-plex-sans-arabic-arabic-400-normal.woff2',
  '/fonts/ibm-plex-sans-arabic-arabic-500-normal.woff2',
  '/fonts/ibm-plex-sans-arabic-arabic-600-normal.woff2',
  '/fonts/ibm-plex-sans-arabic-arabic-700-normal.woff2',
]

export async function generateMetadata({ params }: { params: Promise<{locale: string}> }): Promise<Metadata> {
  const {locale} = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  const t = await getTranslations({ locale, namespace: 'Metadata' })
  const image = shareImage(`/${locale}`, `${t('creator')} — ${t('jobTitle')}`)

  return {
    metadataBase: new URL(BASE_URL),

    title: t('title'),
    description: t('description'),
    authors: [{ name: t('creator'), url: BASE_URL }],
    creator: t('creator'),
    publisher: t('publisher'),

    alternates: {
      canonical: `/${locale}`,
      languages: {
        'en': '/en',
        'ar': '/ar',
        'x-default': '/en'
      }
    },

    // The picture is drawn by ./opengraph-image.tsx; named here so its description is in the page language
    openGraph: {
      type: 'website',
      locale: locale === 'ar' ? 'ar_KW' : 'en_US',
      url: `/${locale}`,
      title: t('title'),
      description: t('description'),
      siteName: t('appName'),
      images: [image],
    },

    twitter: {
      card: 'summary_large_image',
      title: t('title'),
      description: t('description'),
      images: [image],
    },

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1
      }
    },

    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    appleWebApp: {
      capable: true,
      statusBarStyle: 'default',
      title: t('appName'),
    },
    applicationName: t('appName'),
  }
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#1e293b' },
    { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
  ],
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({locale}))
}

// Only the locales above exist: any other first segment (e.g. /api/whatever, which the proxy
// matcher skips) is a 404 instead of rendering the site with lang="api" and a bogus canonical.
export const dynamicParams = false

export default async function RootLayout({
  children,
  params
}: {
  children: React.ReactNode
  params: Promise<{locale: string}>
}) {
  const {locale} = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)

  const t = await getTranslations({ locale, namespace: 'Metadata' })
  const isArabic = locale === 'ar'

  if (isArabic) {
    for (const href of ARABIC_PRELOAD_FONTS) {
      preload(href, { as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' })
    }
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${BASE_URL}/#person`,
        name: isArabic ? 'أحمد زيور' : 'Ahmed Zewar',
        alternateName: isArabic ? 'Ahmed Zewar' : 'أحمد زيور',
        jobTitle: t('jobTitle'),
        description: t('personDescription'),
        url: `${BASE_URL}/${locale}`,
        email: 'ahmed@zewar.xyz',
        image: `${BASE_URL}/images/ahmed-zewar-portrait.webp`,
        sameAs: ['https://www.linkedin.com/in/ahmedziwar/'],
        knowsAbout: [
          'AI readiness and strategy',
          'Digital transformation',
          'AI assistants and AI avatar systems',
          'Document intelligence',
          'Legal-content portals',
          'AI model gateways',
          'AI governance and cost control',
          'Process automation agents',
          'Multi-model orchestration',
          'Self-hosted AI infrastructure',
          'Data science',
          'Digital media and marketing'
        ],
        knowsLanguage: ['en', 'ar'],
        hasCredential: {
          '@type': 'EducationalOccupationalCredential',
          name: 'Microsoft Professional Program in Data Science',
          credentialCategory: 'Professional certificate program',
          recognizedBy: { '@type': 'Organization', name: 'Microsoft' }
        },
        address: { '@type': 'PostalAddress', addressCountry: 'KW' }
      },
      {
        '@type': 'ProfessionalService',
        '@id': `${BASE_URL}/#service`,
        name: t('appName'),
        description: t('serviceDescription'),
        url: `${BASE_URL}/${locale}`,
        email: 'ahmed@zewar.xyz',
        telephone: '+96560672773',
        image: `${BASE_URL}/images/AMZ-logo-tr.png`,
        address: { '@type': 'PostalAddress', addressCountry: 'KW' },
        areaServed: [
          { '@type': 'Country', name: 'Kuwait' },
          { '@type': 'Place', name: 'Gulf Cooperation Council (GCC)' }
        ],
        availableLanguage: ['en', 'ar'],
        founder: { '@id': `${BASE_URL}/#person` },
        sameAs: ['https://www.linkedin.com/in/ahmedziwar/']
      }
    ]
  }

  return (
    <html lang={locale} dir={isArabic ? 'rtl' : 'ltr'} data-scroll-behavior="smooth">
      <head>
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="msapplication-tap-highlight" content="no" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
      </head>
      <body className="font-sans">
        {/* No messages on the client: client components get their strings as props from
            server components (lib/messages.ts), so no message JSON ships to the browser.
            The provider still supplies the locale to next-intl's Link (error and not-found pages). */}
        <NextIntlClientProvider messages={null}>
          {children}
          <Footer locale={locale} />
          <TalkingAvatarSlot />
        </NextIntlClientProvider>
        {/* Vercel injects these scripts only on its platform; elsewhere they 404 and log console errors */}
        {process.env.VERCEL && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </body>
    </html>
  )
}
