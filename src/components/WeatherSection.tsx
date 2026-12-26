import { useLocale, useTranslations } from 'next-intl';
import { officialForecastCopy, officialForecastUrl } from '@/lib/official-weather';

export default function WeatherSection() {
  const locale = useLocale();
  const t = useTranslations('weather');
  const copy = officialForecastCopy[locale as keyof typeof officialForecastCopy] ?? officialForecastCopy.es;

  return (
    <section id="weather" className="section-padding">
      <div className="max-w-5xl mx-auto">
        <SectionHeading title={t('title')} />
        <p className="text-lg leading-relaxed mb-8" style={{ color: 'var(--text-secondary)' }}>{copy.intro}</p>
        <a href={officialForecastUrl} rel="noreferrer" className="underline underline-offset-4">
          {copy.link}
        </a>
      </div>
    </section>
  );
}

function SectionHeading({ title }: { title: string }) {
  return (
    <>
      <h2
        className="font-display text-3xl sm:text-4xl font-semibold mb-2"
        style={{ color: 'var(--text-primary)' }}
      >
        {title}
      </h2>
      <div className="w-12 h-0.5 mb-6" style={{ background: 'var(--accent)' }} />
    </>
  );
}
