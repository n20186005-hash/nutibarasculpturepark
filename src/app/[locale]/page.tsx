import { getMessages, setRequestLocale } from 'next-intl/server';
import { getBaseUrl } from '@/lib/env';
import { siteConfig } from '@/lib/site-config';
import { buildTouristAttractionJsonLd, buildFaqJsonLd, buildPueblitoJsonLd } from '@/lib/seo';
import featuredGuideDetails from '@/lib/featured-guide-details.json';
import {guides, labels, type GuideLocale} from '@/lib/city-guides';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import BasicInfo from '@/components/BasicInfo';
import About from '@/components/About';
import Intro from '@/components/Intro';
import SculptureSection from '@/components/SculptureSection';
import WeatherSection from '@/components/WeatherSection';
import SeasonGuide from '@/components/SeasonGuide';
import DeepDive from '@/components/DeepDive';
import HistoryTimeline from '@/components/HistoryTimeline';
import Legends from '@/components/Legends';
import DidYouKnow from '@/components/DidYouKnow';
import RouteSection from '@/components/RouteSection';
import VisitPlans from '@/components/VisitPlans';
import HoursSection from '@/components/HoursSection';
import TicketsSection from '@/components/TicketsSection';
import TransportSection from '@/components/TransportSection';
import FacilitySection from '@/components/FacilitySection';
import Stewardship from '@/components/Stewardship';
import Gallery from '@/components/Gallery';
import FaqSection from '@/components/FaqSection';
import SourcesSection from '@/components/SourcesSection';
import MapEmbed from '@/components/MapEmbed';
import Footer from '@/components/Footer';

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const messages = await getMessages();
  const baseUrl = getBaseUrl();
  const faqItems = (messages.faq as {items?: Array<{question: string; answer: string}>})?.items;
  const faqJsonLd = Array.isArray(faqItems) && faqItems.length ? buildFaqJsonLd(faqItems) : null;

  return (
    <>
      {/* Geo hint for search engines */}
        <meta name="geo.region" content={`${siteConfig.countryCode}-${siteConfig.city}`} />
        <meta name="geo.placename" content={`${siteConfig.attractionFullName}, ${siteConfig.city}, ${siteConfig.stateProvince}`} />
        <meta name="geo.position" content={`${siteConfig.latitude};${siteConfig.longitude}`} />
        <meta name="ICBM" content={`${siteConfig.latitude}, ${siteConfig.longitude}`} />

        {/* Schema.org — BreadcrumbList (geographic hierarchy) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              "itemListElement": [
                {
                  "@type": "ListItem",
                  "position": 1,
                  "name": siteConfig.country,
                  "item": `${baseUrl}/`
                },
                {
                  "@type": "ListItem",
                  "position": 2,
                  "name": siteConfig.stateProvince,
                  "item": `${baseUrl}/`
                },
                {
                  "@type": "ListItem",
                  "position": 3,
                  "name": siteConfig.city,
                  "item": `${baseUrl}/`
                }
              ]
            })
          }}
        />

        {/* Schema.org — TouristAttraction entity binding */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(buildTouristAttractionJsonLd(baseUrl)),
          }}
        />

        {/* Schema.org — Pueblito Paisa (contained landmark entity) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(buildPueblitoJsonLd(baseUrl)),
          }}
        />

        {/* Schema.org — FAQPage */}
        {faqJsonLd && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(faqJsonLd),
            }}
          />
        )}

      <Header />
      <main>
        <Hero />
        <BasicInfo />
        <About />
        <Intro />
        <SculptureSection />
        <WeatherSection />
        <SeasonGuide />
        <DeepDive />
        <HistoryTimeline />
        <Legends />
        <DidYouKnow />
        <RouteSection />
        <VisitPlans />
        <HoursSection />
        <TicketsSection />
        <TransportSection />
        <FacilitySection />
        <Stewardship />
        <Gallery />
        <FaqSection />
        <section id="nearby" className="section-padding scroll-mt-16"><div className="max-w-6xl mx-auto">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold mb-6">{labels[locale as GuideLocale].nearby}</h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{[...guides].sort((a, b) => Number(Object.hasOwn(featuredGuideDetails, b.slug)) - Number(Object.hasOwn(featuredGuideDetails, a.slug))).map(p => <li key={p.slug}>
            <a className="block rounded-xl border p-4 hover:underline" style={{background:'var(--card-bg)', borderColor:'var(--border-color)'}} href={'/'+locale+'/nearby/'+p.slug}>{p.locales[locale as GuideLocale].title}</a>
          </li>)}</ul>
        </div></section>
        <SourcesSection />
        <MapEmbed />
      </main>
      <Footer />
    </>
  );
}
