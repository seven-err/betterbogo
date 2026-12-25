import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router';
import {
  Users,
  MapPin,
  Map,
  Home,
  Vote,
  Banknote,
  ArrowRight,
  ArrowUpRight,
} from 'lucide-react';
import Section from '../ui/Section';
import SectionHeader from '../ui/SectionHeader';
import { useTranslation } from '../../hooks/useTranslation';
import { CITY_STATS } from '../../data/cityData';
import { BOGO_MAP_VIEWBOX, bogoBarangays } from '../../data/bogoBarangays';

// Six headline numbers arranged in a 3x2 grid beside the interactive map.
const HEADLINE = [
  { ...CITY_STATS[0], icon: Users }, // Population
  { ...CITY_STATS[1], icon: MapPin }, // Barangays
  { ...CITY_STATS[2], icon: Map }, // Land area
  { ...CITY_STATS[4], icon: Home }, // Households
  { ...CITY_STATS[9], icon: Vote }, // Registered voters
  { ...CITY_STATS[6], icon: Banknote }, // City revenue
];

function parseValue(
  v: string
): { num: number; prefix: string; suffix: string; decimals: number } | null {
  const m = v.match(/^([^\d]*)([\d,]+\.?\d*)(.*)$/);
  if (!m) return null;
  const prefix = m[1];
  const numStr = m[2].replace(/,/g, '');
  const num = parseFloat(numStr);
  if (isNaN(num)) return null;
  const decimals = (numStr.split('.')[1] || '').length;
  return { num, prefix, suffix: m[3], decimals };
}

function formatNumber(n: number, decimals: number): string {
  return n.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function CountUp({ value }: { value: string }) {
  const parsed = useMemo(() => parseValue(value), [value]);
  const [numericText, setNumericText] = useState(() =>
    parsed ? formatNumber(0, parsed.decimals) : value
  );
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    if (!parsed) return;
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId: number | null = null;

    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          if (prefersReduced) {
            setNumericText(formatNumber(parsed.num, parsed.decimals));
            return;
          }
          const duration = 1200;
          const start = performance.now();
          const tick = (now: number) => {
            const t = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - t, 3);
            const current = t < 1 ? parsed.num * eased : parsed.num;
            setNumericText(formatNumber(current, parsed.decimals));
            if (t < 1) {
              rafId = requestAnimationFrame(tick);
            }
          };
          rafId = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [parsed]);

  if (!parsed) return <span>{value}</span>;
  const trimmedSuffix = parsed.suffix.trim();
  const hasSpacedSuffix = parsed.suffix.startsWith(' ');

  return (
    <span ref={ref} className="inline-flex items-baseline whitespace-nowrap">
      {parsed.prefix && (
        <span className="mr-0.5 text-[0.72em] font-bold text-ed-moss">
          {parsed.prefix}
        </span>
      )}
      {numericText}
      {trimmedSuffix && (
        <span
          className={[
            'font-semibold tracking-[-0.01em] text-ed-seal/90',
            hasSpacedSuffix ? 'ml-1 text-[0.48em]' : 'ml-0.5 text-[0.68em]',
          ].join(' ')}
        >
          {trimmedSuffix}
        </span>
      )}
    </span>
  );
}

export default function CityDataSection() {
  const { t } = useTranslation();
  const [selected, setSelected] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);

  const activeName = hovered ?? selected;
  const active = activeName
    ? (bogoBarangays.find(barangay => barangay.name === activeName) ?? null)
    : null;

  const mapsUrl = active
    ? `https://www.google.com/maps/search/?api=1&query=${active.lat},${active.lon}`
    : null;

  return (
    <Section id="city-data" tone="paper" className="!bg-white md:pt-14">
      <SectionHeader
        label={t('cityData.label')}
        title={t('cityData.title')}
        className="md:mb-8"
        action={
          <Link
            to="/city-data"
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-ed-navy no-underline transition-colors hover:text-ed-ink"
          >
            <span className="underline decoration-ed-navy/30 underline-offset-4 group-hover:decoration-ed-navy">
              {t('cityData.seeMore')}
            </span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden
            />
          </Link>
        }
      />

      <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
        {/* Left: tight 3x2 headline number cards */}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-5">
          {HEADLINE.map(stat => {
            const Icon = stat.icon;
            return (
              <Link
                key={stat.label}
                to="/city-data"
                className="group relative isolate flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-ed-navy-ink bg-gradient-to-br from-ed-navy-2 via-ed-navy-ink to-ed-navy-ink p-4 text-ed-on-band no-underline shadow-[0_2px_4px_rgba(27,42,34,0.1),0_14px_30px_-22px_rgba(27,42,34,0.45)] ring-1 ring-inset ring-ed-on-band/10 transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-0.5 hover:border-ed-moss/55 hover:shadow-[0_20px_40px_-24px_rgba(27,42,34,0.6)] sm:p-5"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-ed-moss/90 via-ed-seal/55 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100"
                />
                <span
                  aria-hidden
                  className="pointer-events-none absolute -right-10 -top-10 -z-10 h-28 w-28 rounded-full bg-ed-moss/15 opacity-50 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                />

                <div className="flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-ed-on-band/15 bg-ed-on-band/10 text-ed-seal transition-[transform,background-color,border-color] duration-300 ease-out group-hover:-rotate-6 group-hover:border-ed-moss/45 group-hover:bg-ed-moss/20">
                      <Icon className="h-4 w-4" aria-hidden />
                    </span>
                    <p className="truncate text-[11px] font-semibold uppercase tracking-[0.11em] text-ed-seal">
                      {t(stat.labelKey, stat.label)}
                    </p>
                  </div>
                  <ArrowUpRight
                    aria-hidden
                    className="h-3.5 w-3.5 shrink-0 text-ed-on-band/50 transition-all duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ed-on-band"
                  />
                </div>

                <p className="my-4 font-display text-[clamp(28px,2.4vw,38px)] font-extrabold leading-none tracking-[-0.03em] tabular-nums text-ed-on-band">
                  <CountUp value={stat.value} />
                </p>

                <div>
                  <div className="flex items-center gap-2" aria-hidden>
                    <span className="h-[2px] w-6 bg-ed-moss transition-all duration-300 group-hover:w-11" />
                    <span className="h-px flex-1 bg-ed-on-band/15" />
                  </div>
                  <p className="mt-2 font-mono text-[10px] tracking-[0.04em] text-ed-on-band/70 sm:text-[11px]">
                    {stat.when} · {stat.source}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Right: Larger interactive 29-barangay map */}
        <div
          id="barangays"
          className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-ed-rule bg-ed-paper p-5 shadow-[0_1px_2px_rgba(27,42,34,0.05),0_16px_36px_-26px_rgba(27,42,34,0.38)] sm:p-6 lg:col-span-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="eyebrow text-ed-navy">{t('barangays.label')}</p>
              <h3 className="mt-1 font-display text-lg font-bold leading-snug tracking-[-0.015em] text-ed-ink">
                {t('barangays.title')}
              </h3>
            </div>
            <Link
              to="/government/departments/barangays"
              className="group inline-flex items-center gap-1.5 rounded-full border border-ed-rule bg-ed-paper-2 px-3 py-1.5 text-xs font-semibold text-ed-navy no-underline transition-colors hover:border-ed-navy hover:bg-ed-navy hover:text-ed-on-band"
            >
              <span>{t('barangays.directory')}</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden
              />
            </Link>
          </div>

          <div className="my-2 flex flex-1 items-center justify-center">
            <svg
              viewBox={BOGO_MAP_VIEWBOX}
              role="group"
              aria-label={t('barangays.mapLabel')}
              className="block h-auto w-full max-w-[480px] sm:max-w-[540px] lg:max-w-[580px]"
            >
              {bogoBarangays.map(barangay => {
                const isActive = barangay.name === activeName;
                return (
                  <path
                    key={barangay.name}
                    d={barangay.path}
                    role="button"
                    tabIndex={0}
                    aria-label={barangay.name}
                    aria-pressed={barangay.name === selected}
                    onClick={() =>
                      setSelected(prev =>
                        prev === barangay.name ? null : barangay.name
                      )
                    }
                    onMouseEnter={() => setHovered(barangay.name)}
                    onMouseLeave={() => setHovered(null)}
                    onFocus={() => setHovered(barangay.name)}
                    onBlur={() => setHovered(null)}
                    onKeyDown={event => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        setSelected(prev =>
                          prev === barangay.name ? null : barangay.name
                        );
                      }
                    }}
                    className={[
                      'cursor-pointer stroke-ed-paper stroke-[1.5] transition-colors focus:outline-none focus-visible:outline-none',
                      isActive
                        ? 'fill-ed-navy-2'
                        : 'fill-ed-rule hover:fill-ed-moss',
                    ].join(' ')}
                  />
                );
              })}
              {bogoBarangays
                .filter(barangay => barangay.label)
                .map(barangay => (
                  <text
                    key={barangay.name}
                    x={barangay.labelX}
                    y={barangay.labelY}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    pointerEvents="none"
                    paintOrder="stroke"
                    stroke="#ffffff"
                    strokeWidth={3}
                    className="fill-ed-ink-3 text-[13px] font-medium"
                  >
                    {barangay.name}
                  </text>
                ))}
            </svg>
          </div>

          {active ? (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-ed-navy-ink px-4 py-3 text-ed-on-band">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-display text-base font-bold text-ed-on-band">
                    {active.name}
                  </p>
                  <span className="rounded-full bg-ed-on-band/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ed-seal">
                    {active.poblacion
                      ? t('barangays.poblacion')
                      : t('barangays.barangay')}
                  </span>
                </div>
                <p className="mt-0.5 font-mono text-[11px] text-ed-on-band/70">
                  {t('barangays.psgc')}: {active.code}
                </p>
              </div>

              {mapsUrl && (
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-ed-seal px-3.5 text-xs font-semibold text-ed-ink no-underline transition-colors hover:bg-ed-seal/85"
                >
                  <MapPin className="h-3.5 w-3.5" aria-hidden />
                  {t('barangays.viewOnMaps')}
                </a>
              )}
            </div>
          ) : (
            <div className="flex items-center justify-between gap-3 rounded-xl border border-ed-rule bg-ed-paper-2 px-4 py-3 text-xs leading-relaxed text-ed-ink-2">
              <p>{t('barangays.description')}</p>
            </div>
          )}
        </div>
      </div>

      {/* Synchronized A-Z barangay quick selector */}
      <div className="mt-5 rounded-2xl border border-ed-rule bg-ed-paper-2/70 px-5 py-4">
        <div className="flex flex-wrap gap-x-3.5 gap-y-1.5">
          {bogoBarangays.map(barangay => (
            <button
              key={barangay.name}
              type="button"
              onClick={() =>
                setSelected(prev =>
                  prev === barangay.name ? null : barangay.name
                )
              }
              onMouseEnter={() => setHovered(barangay.name)}
              onMouseLeave={() => setHovered(null)}
              aria-pressed={barangay.name === selected}
              className={[
                'cursor-pointer border-b-2 pb-0.5 text-xs no-underline transition-colors sm:text-[13px]',
                barangay.name === selected
                  ? 'border-ed-navy font-semibold text-ed-ink'
                  : 'border-transparent text-ed-ink-2 hover:text-ed-navy',
              ].join(' ')}
            >
              {barangay.name}
            </button>
          ))}
        </div>
        <p className="mt-3 text-[11px] leading-relaxed text-ed-ink-4">
          {t('barangays.source')}
        </p>
      </div>
    </Section>
  );
}
