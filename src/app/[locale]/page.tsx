import type { Metadata } from 'next'
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server'

import About from '@/components/sections/About'
import EnhancedContact from '@/components/sections/EnhancedContact'
import EnhancedHero from '@/components/sections/EnhancedHero'
import FAQ from '@/components/sections/FAQ'
import LatestArticles from '@/components/sections/LatestArticles'
import Portfolio from '@/components/sections/Portfolio'
import Process from '@/components/sections/Process'
import Services from '@/components/sections/Services'
import SiteHeader from '@/components/SiteHeader'
import type { MessageTree } from '@/lib/messages'
import { shareImage } from '@/lib/site'

export async function generateMetadata({ params }: { params: Promise<{locale: string}> }): Promise<Metadata> {
  const {locale} = await params
  const t = await getTranslations({ locale, namespace: 'Metadata' })
  const image = shareImage(`/${locale}`, `${t('creator')} — ${t('jobTitle')}`)

  return {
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
  }
}

export default async function Home({
  params
}: {
  params: Promise<{locale: string}>
}) {
  const {locale} = await params
  setRequestLocale(locale)

  // Client components receive their strings as props (see lib/messages.ts)
  const messages = (await getMessages()) as unknown as Record<string, MessageTree>
  const contact = await getTranslations('Contact')

  return (
    <>
      <SiteHeader locale={locale} />

      <main id="content" tabIndex={-1} className="min-h-screen bg-slate-950 pt-16 focus:outline-none">
        <EnhancedHero />
        <Services />
        <Process />
        <Portfolio />
        <About />
        <FAQ />
        <LatestArticles locale={locale} />
        <EnhancedContact
          messages={messages.Contact}
          title={contact.rich('title', {
            gradient: (chunks) => (
              <span className="bg-linear-to-r/srgb from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                {chunks}
              </span>
            )
          })}
        />
      </main>
    </>
  )
}
