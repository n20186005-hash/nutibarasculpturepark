import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getBaseUrl } from '@/lib/env';
import { medellinItineraryPath } from '@/lib/medellin-itinerary-url';
import es from './es.json';
import en from './en.json';
import zh from './zh.json';
import { axes, sources } from './route-data.json';
import RouteMap from './route-map';

const copy = { es, en, zh };
const languages = { es: 'Español', en: 'English', zh: '中文' };
const openGraphLocales = { es: 'es_CO', en: 'en_US', zh: 'zh_CN' };
const sourceUrls: Record<string, string> = sources;
const localeList = ['es', 'en', 'zh'] as const;

type Locale = (typeof localeList)[number];
type Props = { params: Promise<{ locale: string }> };

function isLocale(locale: string): locale is Locale {
  return localeList.some((language) => language === locale);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const text = copy[locale];
  const baseUrl = getBaseUrl();
  const alternatives = Object.fromEntries(
    localeList.map((language) => [language, `${baseUrl}/${language}${medellinItineraryPath}`]),
  );

  return {
    title: text.seoTitle,
    description: text.description,
    alternates: { canonical: alternatives[locale], languages: { ...alternatives, 'x-default': alternatives.es } },
    openGraph: {
      title: text.title,
      description: text.description,
      type: 'article',
      locale: openGraphLocales[locale],
      url: alternatives[locale],
    },
    twitter: { card: 'summary', title: text.title, description: text.description },
  };
}

export default async function MedellinItineraryPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const text = copy[locale];
  const prefix = `/${locale}`;
  const sourceLabels: Record<string, string> = text.sourceLabels;

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 leading-relaxed sm:px-8" style={{ fontSize: 'max(16px, 1rem)' }}>
      <header className="mb-8">
        <a className="underline underline-offset-4" href={`${prefix}/#nearby`}>{text.home}</a>
        <nav className="mt-4 flex flex-wrap gap-x-5 gap-y-2" aria-label={text.languages}>
          {localeList.map((language) => (
            <a
              key={language}
              className="underline underline-offset-4"
              href={`/${language}${medellinItineraryPath}`}
              hrefLang={language}
              lang={language}
              aria-current={locale === language ? 'page' : undefined}
            >
              {languages[language]}
            </a>
          ))}
        </nav>
        <h1 className="mt-6 max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl">{text.title}</h1>
        <p className="mt-4 max-w-3xl">{text.intro}</p>
      </header>

      <section aria-labelledby="map-heading" className="mb-12">
        <h2 id="map-heading" className="text-3xl font-semibold">{text.mapTitle}</h2>
        <div className="mt-5 grid items-start gap-6 md:grid-cols-2">
          <figure className="max-w-md">
            <RouteMap labels={text.diagramLabels} />
            <figcaption className="mt-3">{text.mapSummary}</figcaption>
          </figure>
          <nav aria-label={text.index} className="rounded-2xl border p-4 sm:p-6" style={{ borderColor: 'var(--border-color)' }}>
            <h3 className="mb-3 text-xl font-semibold">{text.index}</h3>
            {text.routes.map((route, routeIndex) => {
              const axis = axes[routeIndex];
              return (
                <div key={axis.id} className="mb-4 last:mb-0">
                  <a href={`#${axis.id}`} className="inline-flex items-center gap-2 font-semibold underline underline-offset-4">
                    <svg width="34" height="12" aria-hidden="true" focusable="false">
                      <path d="M0 6H34" stroke={axis.color} strokeWidth="4" strokeDasharray={axis.dashes} />
                    </svg>
                    {route.name}
                  </a>
                  <ol className="ms-8 list-decimal" start={routeIndex * 3 + 1}>
                    {route.stops.map(([name], stopIndex) => (
                      <li key={name}>
                        <a className="underline underline-offset-4" href={`#${axis.id}-${stopIndex + 1}`}>{name}</a>
                      </li>
                    ))}
                  </ol>
                </div>
              );
            })}
          </nav>
        </div>
      </section>

      <section aria-labelledby="routes-heading" className="mb-12">
        <h2 id="routes-heading" className="text-3xl font-semibold">{text.routeHeading}</h2>
        {text.routes.map((route, routeIndex) => {
          const axis = axes[routeIndex];
          return (
            <article
              key={axis.id}
              id={axis.id}
              className="mt-5 scroll-mt-5 rounded-2xl border p-4 sm:p-6"
              style={{ borderColor: 'var(--border-color)', borderInlineStart: `5px solid ${axis.color}` }}
            >
              <h3 className="text-2xl font-semibold">{route.name}</h3>
              <p className="mb-2 font-semibold">{route.duration}</p>
              <p>{route.why}</p>
              <ol className="ms-6 mt-4 list-decimal space-y-4" start={routeIndex * 3 + 1}>
                {route.stops.map(([name, plan], stopIndex) => {
                  const [slug, source] = axis.stops[stopIndex];
                  const href = slug === '@home' ? prefix : slug ? `${prefix}/nearby/${slug}` : sourceUrls[source];
                  return (
                    <li key={name} id={`${axis.id}-${stopIndex + 1}`} className="scroll-mt-5 ps-1">
                      <h4 className="font-semibold"><a className="underline underline-offset-4" href={href}>{name}</a></h4>
                      <p>{plan}</p>
                      {slug && <a href={sourceUrls[source]} className="underline underline-offset-4">{text.source}</a>}
                    </li>
                  );
                })}
              </ol>
              <p className="mt-4">{route.advice}</p>
              <p className="mt-2"><a className="font-medium underline underline-offset-4" href={sourceUrls[route.bookingKey]}>{route.booking}</a></p>
            </article>
          );
        })}
      </section>

      <section aria-labelledby="tips-heading" className="mb-12 max-w-3xl">
        <h2 id="tips-heading" className="text-3xl font-semibold">{text.tipsHeading}</h2>
        {text.tips.map(([title, advice, ...links]) => (
          <div key={title} className="mt-5">
            <h3 className="text-xl font-semibold">{title}</h3>
            <p>{advice}</p>
            {links.length > 0 && (
              <ul className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
                {links.map((source) => <li key={source}><a className="underline underline-offset-4" href={sourceUrls[source]}>{sourceLabels[source]}</a></li>)}
              </ul>
            )}
          </div>
        ))}
      </section>

      <section aria-labelledby="faq-heading" className="max-w-3xl">
        <h2 id="faq-heading" className="text-3xl font-semibold">{text.faqHeading}</h2>
        {text.faq.map(([question, answer]) => (
          <div key={question} className="mt-5">
            <h3 className="text-xl font-semibold">{question}</h3>
            <p>{answer}</p>
          </div>
        ))}
      </section>

      <footer className="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t pt-6" style={{ borderColor: 'var(--border-color)' }}>
        <a className="underline underline-offset-4" href={`${prefix}/privacy-policy`}>{text.privacy}</a>
        <a className="underline underline-offset-4" href={`${prefix}/cookie-settings`}>{text.cookies}</a>
      </footer>
    </main>
  );
}
