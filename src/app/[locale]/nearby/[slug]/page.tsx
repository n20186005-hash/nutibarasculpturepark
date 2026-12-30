import type {Metadata} from 'next';
import type {ReactNode} from 'react';
import {notFound} from 'next/navigation';
import {setRequestLocale} from 'next-intl/server';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import {getBaseUrl} from '@/lib/env';
import {medellinItineraryLabel, medellinItineraryPath} from '@/lib/medellin-itinerary-url';
import {guides, labels, locales, type GuideLocale} from '@/lib/city-guides';
import {accessTypes, guidePractical, lodging} from '@/lib/guide-practical';
import {formatGuideRating, guideRatings} from '@/lib/guide-ratings';
import featuredGuideDetails from '@/lib/featured-guide-details.json';
import featuredGuidePlanning from '@/lib/featured-guide-planning.json';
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

const headingClass = 'font-display text-2xl font-semibold mb-2';

export default async function CityGuide({params}: Props) {
  const {locale, slug} = await params;
  const index = guides.findIndex(place => place.slug === slug);
  if (index < 0 || !locales.includes(locale)) notFound();
  setRequestLocale(locale);

  const place = guides[index];
  const text = place.locales[locale];
  const t = labels[locale];
  const v = visitLabels[locale];
  const visit = visitDetails[slug];
  const localVisit = visit[locale];
  const experience = guideExperiences[slug];
  const localExperience = experience?.[locale];
  const practical = guidePractical[slug];
  const transit = practical.localizedTransit?.[locale] || practical.transit;
  const observation = featuredGuideDetails[slug as keyof typeof featuredGuideDetails]?.[locale];
  const plan = featuredGuidePlanning[slug as keyof typeof featuredGuidePlanning]?.[locale];
  const detailLabels = {
    es: {observation: 'Qué observar', management: 'Fuente de gestión y visita', directions: 'Cómo llegar con Google Maps', orientation: '¿Dónde empiezo el recorrido?', localName: 'Nombre local', manager: 'Gestión del lugar', highlights: 'Lo más destacado', photoQuestion: '¿Desde dónde conviene tomar una foto?', more: 'Más lugares para visitar'},
    en: {observation: 'What to look for', management: 'Management and visitor information', directions: 'Get directions in Google Maps', orientation: 'Where should I start my walk?', localName: 'Local name', manager: 'Site management', highlights: 'Highlights', photoQuestion: 'Where is a good place to take a photo?', more: 'More places to visit'},
    zh: {observation: '现场观察重点', management: '管理与参观资料', directions: '在 Google 地图规划路线', orientation: '从哪里开始步行游览？', localName: '当地名称', manager: '管理主体与参观范围', highlights: '景区特色', photoQuestion: '在哪里拍照最合适？', more: '更多周边专页'},
  }[locale];
  const accessType = accessTypes[practical.kind];
  const nearby = guides.find(guide => guide.slug === experience?.related);
  const next = guides[(index + 1) % guides.length];
  const linkedGuides = guides.filter(guide =>
    guide.slug !== nearby?.slug && guide.slug !== next.slug && guideExperiences[guide.slug]?.related === slug,
  );
  const photoCredit = 'photoCredit' in place ? place.photoCredit : undefined;
  const location = `${visit.location}, Medellín, Antioquia`;
  const official = ('visitSource' in place && place.visitSource) || place.source;
  const operator = practical.operator || official;
  const scheduleSource = practical.hoursSource || operator;
  const rating = guideRatings[slug];
  const ratingText = rating && formatGuideRating(rating, locale);
  const mapParams = new URLSearchParams({api: '1', query: `${place.name}, ${visit.location}, Medellín, Colombia`});
  const directionsParams = new URLSearchParams({api: '1', destination: `${place.name}, ${visit.location}, Medellín, Colombia`});
  if (rating) directionsParams.set('destination_place_id', rating.placeId);
  const directions = 'https://www.google.com/maps/dir/?' + directionsParams;
  if (rating) mapParams.set('query_place_id', rating.placeId);
  const map = 'https://www.google.com/maps/search/?' + mapParams;
  const previousAccess = localVisit?.access;
  const previousGeneric = 'Consulta horarios y condiciones de entrada en la ficha del lugar.';
  const hasPreviousAccess = Boolean(previousAccess && visit.es?.access !== previousGeneric);
  const hours = practical.hours?.[locale] || (hasPreviousAccess ? previousAccess : undefined) || accessType.hours[locale];
  const admission = practical.admission?.[locale] || accessType.admission[locale];
  const duration = `${practical.duration} ${v.minutes}`;
  const photography = localExperience?.photo || practical.photography?.[locale];
  const facts: Array<[string, ReactNode]> = [
    [v.location, location],
    [v.venueType, accessType.type[locale]],
    [v.visitLength, duration],
    [v.reference, transit],
    [v.official, <a key="official" className="underline" href={official}>{v.visitInfo}</a>],
  ];
  if (plan) {
    facts.unshift([detailLabels.localName, place.name]);
    facts.push(
      [v.hours, hours],
      [v.admission, admission],
      [detailLabels.manager, <a key="management" className="underline" href="#about">{text.manager}</a>],
    );
    if (ratingText) {
      facts.push([v.reviews, <a key="rating" className="underline" href={map}>{ratingText.summary} · {ratingText.source}</a>]);
    }
  }

  const previousAdvice = localExperience?.advice || text.fieldNotes;
  const faqs: Array<[string, ReactNode]> = [
    localExperience?.faq ? [localExperience.faq[0], localExperience.faq[1]] : [text.question, text.answer],
    [v.timeQuestion, duration],
    [v.planQuestion, practical.tips[locale]],
    observation && localVisit?.route?.[0] ? [detailLabels.orientation, localVisit.route[0]] : [t.arrival, text.walk],
    [v.whereQuestion, location],
    [v.ticketQuestion, admission],
    [v.scheduleQuestion, <a className="underline" href={scheduleSource}>{v.visitInfo}</a>],
  ];
  if (plan) {
    faqs.unshift([plan.question, plan.answer]);
    if (photography) faqs.push([detailLabels.photoQuestion, photography]);
  }
  if (nearby) faqs.push([v.nearbyQuestion, <a className="underline" href={`/${locale}/nearby/${nearby.slug}`}>{nearby.locales[locale].title}</a>]);

  const structured = {
    '@context': 'https://schema.org',
    '@type': 'TouristAttraction',
    name: place.name,
    description: text.history,
    image: new URL(place.photo, getBaseUrl()).href,
    url: getBaseUrl() + '/' + locale + '/nearby/' + slug,
    hasMap: map,
    address: {'@type': 'PostalAddress', streetAddress: visit.location, addressLocality: 'Medellín', addressRegion: 'Antioquia', addressCountry: 'CO'},
  };

  const aboutSection = (
    <section id="about" className="mb-8 rounded-xl border p-5" style={{background:'var(--card-bg)', borderColor:'var(--border-color)'}}>
      <h2 className={headingClass}>{v.about(text.title)}</h2>
      <p className="leading-relaxed">{text.manager}</p>
      {plan && <p className="mt-3 leading-relaxed">{accessType.type[locale]} · {location}</p>}
      <a className="mt-2 inline-block underline" href={operator}>{observation ? detailLabels.management : v.visitInfo}</a>
    </section>
  );

  return <>
    <Header solid />
    <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-24 pb-16" style={{color:'var(--text-primary)'}}>
      <nav className="mb-5 flex flex-wrap gap-4 text-sm">
        <a href={`/${locale}/#nearby`}>← {t.nearby}</a>
        {slug === 'pueblito-paisa-cerro-nutibara' && (
          <a className="underline" href={`/${locale}${medellinItineraryPath}`}>{medellinItineraryLabel[locale]}</a>
        )}
        {locales.map((language, i) => <a key={language} href={`/${language}/nearby/${slug}`} hrefLang={language} aria-current={locale === language ? 'page' : undefined}>{['Español', 'English', '中文'][i]}</a>)}
      </nav>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(structured).replace(/</g, '\\u003c')}} />
      <div className="mb-8">
        <h1 className="font-display text-3xl sm:text-5xl font-semibold mb-3">{text.title}</h1>
        <p className="font-medium mb-3">{plan?.tagline || `${accessType.type[locale]} · Medellín`}</p>
        <p className="leading-relaxed mb-3">{hours}</p>
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <a className="underline" href={map}>{t.map} · {text.title}</a>
          <a className="underline" href={map}>{ratingText?.summary || v.reviewsLink}</a>
        </div>
      </div>

      {!plan && aboutSection}

      <figure className="mb-8">
        <img src={place.photo} alt={text.title} className="w-full max-h-[480px] object-contain rounded-xl" />
        <figcaption className="mt-2 text-sm"><a href={place.source}>{photoCredit || (new URL(place.source).hostname === 'www.medellin.travel' ? t.source : v.photoInfo)}</a></figcaption>
      </figure>
      <section className="mb-8">
        <h2 className={headingClass}>{v.explore}</h2>
        <p className="leading-relaxed">{plan ? text.history : (observation || text.history)}</p>
      </section>
      <section className="mb-8">
        <h2 className={headingClass}>{v.advice}</h2>
        <p className="leading-relaxed">{previousAdvice || plan?.answer || practical.tips[locale]}</p>
        {plan && previousAdvice && <p className="mt-2 leading-relaxed">{plan.answer}</p>}
        {plan && <p className="mt-2 leading-relaxed">{v.visitLength} · {duration}</p>}
      </section>
      {plan && <section className="mb-8">
        <h2 className={headingClass}>{detailLabels.highlights}</h2>
        <p className="leading-relaxed">{observation}</p>
      </section>}
      {plan && aboutSection}
      <section className="mb-8">
        <h2 className={headingClass}>{v.facts}</h2>
        <dl className="divide-y rounded-xl border" style={{borderColor:'var(--border-color)'}}>
          {facts.map(([heading, value]) => <div key={heading} className="grid gap-1 px-4 py-3 sm:grid-cols-3">
            <dt className="font-semibold">{heading}</dt><dd className="sm:col-span-2">{value}</dd>
          </div>)}
        </dl>
      </section>
      <section className="mb-8">
        <h2 className={headingClass}>{v.hours}</h2>
        <p className="leading-relaxed">{hours}</p>
        {hasPreviousAccess && previousAccess !== hours && <p className="mt-2 leading-relaxed">{previousAccess}</p>}
        <a className="underline" href={scheduleSource}>{v.visitInfo}</a>
      </section>
      <section className="mb-8">
        <h2 className={headingClass}>{v.admission}</h2>
        <p className="leading-relaxed">{admission}</p>
      </section>
      <section className="mb-8">
        <h2 className={headingClass}>{v.transport}</h2>
        <p className="font-medium mb-2">{transit}</p>
        <p className="leading-relaxed">{text.walk}</p>
        <a className="underline" href={observation ? directions : map}>{observation ? detailLabels.directions : t.map}</a>
      </section>
      <section className="mb-8">
        <h2 className={headingClass}>{t.history}</h2>
        {localExperience && <p className="leading-relaxed">{localExperience.background}</p>}
        {text.context && <p className="leading-relaxed">{text.context}</p>}
      </section>
      <section className="mb-8">
        <h2 className={headingClass}>{t.route}</h2>
        <ol className="list-decimal space-y-2 pl-6 leading-relaxed">{localVisit?.route?.map(step => <li key={step}>{step}</li>)}</ol>
      </section>
      <section className="mb-8">
        <h2 className={headingClass}>{v.tips}</h2>
        <p className="leading-relaxed">{practical.tips[locale]}</p>
      </section>
      <section className="mb-8">
        <h2 className={headingClass}>{v.photography}</h2>
        <p className="leading-relaxed">{photography}</p>
      </section>
      <section className="mb-8">
        <h2 className={headingClass}>{v.lodging}</h2>
        <p className="leading-relaxed">{lodging[practical.zone][locale]}</p>
      </section>
      <section className="mb-8">
        <h2 className={headingClass}>{v.reviews}</h2>
        {ratingText && <p className="mb-2 leading-relaxed"><strong>{ratingText.summary}</strong> · {ratingText.source}</p>}
        <a className="underline" href={map}>{v.reviewsLink}</a>
      </section>
      <section className="mb-8">
        <h2 className={headingClass}>{v.directions}</h2>
        <p className="leading-relaxed">{location}</p>
        <a className="underline" href={map}>{t.map} · {text.title}</a>
      </section>
      <section>
        <h2 className={headingClass}>{t.faq}</h2>
        <dl className="space-y-4">{faqs.map(([question, answer]) => <div key={question}><dt className="font-semibold">{question}</dt><dd>{answer}</dd></div>)}</dl>
      </section>
      {(plan || linkedGuides.length > 0) && <nav className="mt-8" aria-label={t.nearby}>
        <h2 className={headingClass}>{plan ? detailLabels.more : t.nearby}</h2>
        <ul className="space-y-2">
          {plan && nearby && nearby.slug !== next.slug && <li>
            <a className="underline" href={`/${locale}/nearby/${nearby.slug}`}>{nearby.locales[locale].title}</a>
          </li>}
          {linkedGuides.map(guide => <li key={guide.slug}>
          <a className="underline" href={`/${locale}/nearby/${guide.slug}`}>{guide.locales[locale].title}</a>
        </li>)}
          {plan && <li><a className="underline" href={`/${locale}/nearby/${next.slug}`}>{next.locales[locale].title}</a></li>}
        </ul>
      </nav>}
      {!plan && <p className="mt-8">{t.next} · <a className="underline" href={`/${locale}/nearby/${next.slug}`}>{next.locales[locale].title}</a></p>}
    </main>
    <Footer/>
  </>;
}
