import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {setRequestLocale} from 'next-intl/server';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import {getBaseUrl} from '@/lib/env';
import {guides, labels, locales, type GuideLocale} from '@/lib/city-guides';
import {guideExperiences, visitLabels, visitDetails} from '@/lib/guide-visits';

type Props = {params: Promise<{locale: GuideLocale; slug: string}>};
export function generateStaticParams() {
  return guides.map(({slug}) => ({slug}));
}
export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {locale, slug} = await params;
  const place = guides.find(p => p.slug === slug);
  if (!place || !locales.includes(locale)) notFound();
  const text = place.locales[locale];
  const canonical = getBaseUrl() + '/' + locale + '/nearby/' + slug;
  const languages = Object.fromEntries(locales.map(l => [l, getBaseUrl() + '/' + l + '/nearby/' + slug]));
  return {
    title: text.title + ' · Medellín', description: text.history,
    alternates: {canonical, languages: {...languages, 'x-default': languages.es}},
    openGraph: {type: 'article', url: canonical, title: text.title, description: text.history, images: [place.photo]},
    twitter: {card: 'summary_large_image', title: text.title, description: text.history, images: [place.photo]},
  };
}
export default async function CityGuide({params}: Props) {
  const {locale, slug} = await params;
  const index = guides.findIndex(p => p.slug === slug);
  if (index < 0 || !locales.includes(locale)) notFound();
  setRequestLocale(locale);
  const place = guides[index];
  const text = place.locales[locale];
  const t = labels[locale];
  const v = visitLabels[locale];
  const visit = visitDetails[place.slug];
  const experience = guideExperiences[slug];
  const localExperience = experience?.[locale];
  const related = guides.find(guide => guide.slug === experience?.related);
  const next = guides[(index + 1) % guides.length];
  const location = visit?.location || place.name;
  const map = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent([place.name, visit?.location, 'Medellín, Colombia'].filter(Boolean).join(', '));
  const visitorWebsite = ('visitSource' in place && place.visitSource) || place.source;
  const access = visit?.[locale]?.access || v.publicInfo;
  const route = visit?.[locale]?.route;
  const commonFaqs = [[v.whereQuestion, location + ', Medellín'], [v.scheduleQuestion, access]];
  const faqs = localExperience && related ? [
    localExperience.faq, [t.arrival, text.walk], ...commonFaqs,
    [v.nearbyQuestion, <a className="underline" href={`/${locale}/nearby/${related.slug}`}>{related.locales[locale].title}</a>],
  ] : [[text.question, text.answer], [t.arrival, text.walk], [t.access, text.manager], ...commonFaqs];
  const facts = [[v.location, location + ', Medellín, Antioquia'],
    [v.official, <a key="official" className="underline" href={visitorWebsite}>{v.visitInfo}</a>]];
  const structured = {
    '@context': 'https://schema.org',
    '@type': 'TouristAttraction',
    name: place.name,
    description: text.history,
    image: new URL(place.photo, getBaseUrl()).href,
    url: getBaseUrl() + '/' + locale + '/nearby/' + slug,
    hasMap: map,
    address: {'@type': 'PostalAddress', streetAddress: visit?.location, addressLocality: 'Medellín', addressRegion: 'Antioquia', addressCountry: 'CO'},
  };
  return <>
    <Header solid />
    <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-24 pb-16" style={{color:'var(--text-primary)'}}>
      <nav className="mb-5 flex flex-wrap gap-4 text-sm"><a href={'/'+locale+'/#nearby'}>← {t.nearby}</a>
        {locales.map((l,i)=><a key={l} href={'/'+l+'/nearby/'+slug} hrefLang={l} aria-current={locale===l ? 'page' : undefined}>{['Español','English','中文'][i]}</a>)}
      </nav>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(structured).replace(/</g, '\\u003c')}} />
      <h1 className="font-display text-3xl sm:text-5xl font-semibold mb-6">{text.title}</h1>
      <p className="mb-4 leading-relaxed">{text.history}</p>
      <p className="mb-8 flex flex-wrap gap-4 text-sm">
        <a className="underline" href={map}>{t.map} · {text.title}</a>
        <a className="underline" href={map}>{v.reviewsLink}</a>
      </p>
      <section id="about" className="mb-8 rounded-xl border p-5" style={{background:'var(--card-bg)', borderColor:'var(--border-color)'}}>
        <h2 className="font-display text-2xl font-semibold mb-2">{localExperience ? v.about(text.title) : t.manager}</h2>
        <p>{text.manager}</p>
      </section>
      <figure className="mb-8"><img src={place.photo} alt={text.title} className="w-full max-h-[480px] object-contain rounded-xl"/><figcaption className="mt-2 text-sm"><a href={place.source}>{new URL(place.source).hostname === 'www.medellin.travel' ? t.source : v.photoInfo}</a></figcaption></figure>
      {(localExperience || text.context || text.fieldNotes) && <section className="mb-6">
        <h2 className="font-display text-2xl font-semibold mb-2">{t.history}</h2>
        {localExperience && <p className="leading-relaxed">{localExperience.background}</p>}
        {text.context && <p className="leading-relaxed">{text.context}</p>}
        {text.fieldNotes && <p className="leading-relaxed mt-3">{text.fieldNotes}</p>}
      </section>}
      {localExperience && <section className="mb-8">
        <h2 className="font-display text-2xl font-semibold mb-2">{v.advice}</h2>
        <p>{localExperience.advice}</p>
      </section>}
      <section className="mb-8">
        <h2 className="font-display text-2xl font-semibold mb-3">{v.facts}</h2>
        <dl className="divide-y rounded-xl border" style={{borderColor:'var(--border-color)'}}>
          {facts.map(([heading, value], index) => <div key={index} className="grid gap-1 px-4 py-3 sm:grid-cols-3">
            <dt className="font-semibold">{heading}</dt><dd className="sm:col-span-2">{value}</dd>
          </div>)}
        </dl>
      </section>
      <section className="mb-8">
        <h2 className="font-display text-2xl font-semibold mb-2">{v.schedule}</h2>
        <p>{access}</p>
        <a className="underline" href={visitorWebsite}>{v.visitInfo}</a>
      </section>
      <section className="mb-8">
        <h2 className="font-display text-2xl font-semibold mb-2">{v.transport}</h2>
        <p>{text.walk}</p>
        <a className="underline" href={map}>{t.map}</a>
      </section>
      {route && <section className="mb-8">
        <h2 className="font-display text-2xl font-semibold mb-2">{t.route}</h2>
        <ol className="list-decimal space-y-2 pl-6">{route.map(step => <li key={step}>{step}</li>)}</ol>
      </section>}
      {localExperience && <section className="mb-8">
        <h2 className="font-display text-2xl font-semibold mb-2">{v.photography}</h2>
        <p>{localExperience.photo}</p>
      </section>}
      <section className="mb-8">
        <h2 className="font-display text-2xl font-semibold mb-2">{v.reviews}</h2>
        <a className="underline" href={map}>{v.reviewsLink}</a>
      </section>
      <section><h2 className="font-display text-2xl font-semibold mb-3">{t.faq}</h2><dl className="space-y-4">{faqs.map(([q,a])=><div key={String(q)}><dt className="font-semibold">{q}</dt><dd>{a}</dd></div>)}</dl></section>
      <p className="mt-8">{t.next} · <a className="underline" href={'/'+locale+'/nearby/'+next.slug}>{next.locales[locale].title}</a></p>
    </main><Footer/>
  </>;
}
