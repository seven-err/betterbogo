import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Globe, Info, Newspaper } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import Container from '../components/ui/Container';
import Section from '../components/ui/Section';
import SectionHeader from '../components/ui/SectionHeader';
import SEO from '../components/SEO';

const FACEBOOK_PAGE_URL = 'https://www.facebook.com/lgubogo';
const CITY_WEBSITE_URL = 'https://cityofbogocebu.gov.ph';

// Meta caps the Page Plugin at 500px wide. To fill a wider column we render the
// plugin at 500px and scale the frame visually (see `scale` below).
const PLUGIN_WIDTH = 500;
const MAX_SCALE = 2;
// Height that fits the plugin's whole timeline (a few recent posts, then the
// "See more on Facebook" button). On desktop the plugin is laid out at this
// height and the frame moves it up as the page scrolls, instead of scrolling
// inside the frame. The plugin loads a fixed batch, so this is not a "load
// more" limit — Meta's plugin simply has no infinite scroll.
const DESKTOP_PLUGIN_HEIGHT = 3500;

const externalLinkClass =
  'inline-flex items-center justify-between gap-3 rounded-xl border px-5 py-3 text-sm font-semibold no-underline transition-colors';

type Layout = {
  /** Width of the plugin itself, in CSS pixels (up to 500). */
  width: number;
  /** Visual scale so the 500px plugin fills the column. */
  scale: number;
  /** Visible height of the frame on screen, in CSS pixels. */
  frameHeight: number;
  /** Page y-offset the frame sticks to on desktop. */
  stickyTop: number;
};

const INITIAL_LAYOUT: Layout = {
  width: PLUGIN_WIDTH,
  scale: 1,
  frameHeight: 800,
  stickyTop: 140,
};

function buildPluginSrc(width: number, height: number) {
  return (
    'https://www.facebook.com/plugins/page.php' +
    `?href=${encodeURIComponent(FACEBOOK_PAGE_URL)}` +
    '&tabs=timeline' +
    `&width=${Math.round(width)}` +
    `&height=${height}` +
    '&small_header=false' +
    '&adapt_container_width=true' +
    '&hide_cover=false' +
    '&show_facepile=false' +
    '&locale=en_US'
  );
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export default function News() {
  const { t } = useTranslation();
  const feedRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [layout, setLayout] = useState<Layout>(INITIAL_LAYOUT);
  const [offset, setOffset] = useState(0);
  const [isDesktop, setIsDesktop] = useState(
    () => window.matchMedia('(min-width: 1024px)').matches
  );

  // Desktop (lg and up) uses the page scroll to move the feed. Smaller screens
  // keep the frame as a normal touch-scrollable box.
  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)');
    const onChange = () => setIsDesktop(query.matches);
    onChange();
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const column = feedRef.current;
    if (!column) return;
    let timer: number | undefined;

    const measure = () => {
      const columnWidth = column.clientWidth;
      if (!columnWidth) return;
      const width = Math.min(columnWidth, PLUGIN_WIDTH);
      const scale =
        columnWidth > PLUGIN_WIDTH
          ? Math.min(columnWidth / PLUGIN_WIDTH, MAX_SCALE)
          : 1;
      const frameHeight = Math.min(
        1100,
        Math.max(520, window.innerHeight - 200)
      );
      const header = document.querySelector('header');
      const stickyTop = (header?.offsetHeight ?? 140) + 16;
      setLayout(prev =>
        prev.width === width &&
        prev.scale === scale &&
        prev.frameHeight === frameHeight &&
        prev.stickyTop === stickyTop
          ? prev
          : { width, scale, frameHeight, stickyTop }
      );
    };

    // Changing the plugin height reloads the frame, so wait until a resize
    // settles before applying a new size.
    const schedule = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(measure, 200);
    };

    measure();
    const observer = new ResizeObserver(schedule);
    observer.observe(column);
    window.addEventListener('resize', schedule);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', schedule);
      window.clearTimeout(timer);
    };
  }, []);

  const visualHeight = DESKTOP_PLUGIN_HEIGHT * layout.scale;
  const travel = Math.max(0, visualHeight - layout.frameHeight);

  // Move the desktop feed with the scroll position of its track: the frame
  // sticks to the top of the screen while the page scrolls through the track.
  useEffect(() => {
    if (!isDesktop) return;
    let raf = 0;

    const update = () => {
      raf = 0;
      const track = trackRef.current;
      if (!track) return;
      const next = clamp(
        layout.stickyTop - track.getBoundingClientRect().top,
        0,
        travel
      );
      setOffset(Math.round(next));
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [isDesktop, layout, travel]);

  // Small screens: the plugin list inside the frame scrolls by touch, so the
  // plugin height must equal the visible frame height.
  const touchPluginHeight = Math.max(
    70,
    Math.round(layout.frameHeight / layout.scale)
  );
  const frameWidth = Math.round(layout.width * layout.scale);

  const frameClass =
    'mx-auto overflow-hidden rounded-2xl border border-ed-rule-strong bg-white';

  return (
    <main className="flex-grow bg-ed-paper text-ed-ink">
      <SEO
        title="News from the City of Bogo"
        description="News, advisories and announcements from the official City Government of Bogo Facebook Page, shown live on BetterBogo."
        keywords="Bogo City news, City of Bogo announcements, Bogo City advisories, Bogo City Facebook Page, BetterBogo news"
      />

      {/* Masthead band */}
      <section className="border-b-4 border-ed-moss bg-ed-navy-2 py-14 text-ed-on-band max-md:py-8">
        <Container>
          <Breadcrumbs
            className="mb-8"
            items={[
              { label: t('common.home'), href: '/' },
              { label: t('navbar.news'), href: '/news' },
            ]}
            onBand
          />

          <div className="max-w-[750px]">
            <span className="eyebrow text-ed-stone">{t('news.eyebrow')}</span>
            <h1 className="mt-3 font-display text-[clamp(32px,5vw,56px)] font-bold leading-[1.05] tracking-[-0.02em] text-ed-on-band max-md:text-[28px]">
              {t('news.title')}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-ed-on-band/85 max-md:text-[15px] max-md:leading-snug">
              {t('news.intro')}
            </p>
          </div>
        </Container>
      </section>

      <Section>
        <SectionHeader
          index="01"
          label={t('news.feedLabel')}
          title={t('news.feedTitle')}
          description={t('news.feedNote')}
        />

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
          <div ref={feedRef} className="w-full lg:col-span-8">
            {isDesktop ? (
              <div
                ref={trackRef}
                style={{ height: layout.frameHeight + travel }}
              >
                <div
                  className="sticky"
                  style={{ top: layout.stickyTop, height: layout.frameHeight }}
                >
                  <div
                    className={`${frameClass} h-full`}
                    style={{ width: frameWidth }}
                  >
                    <iframe
                      title={t('news.pluginTitle')}
                      src={buildPluginSrc(PLUGIN_WIDTH, DESKTOP_PLUGIN_HEIGHT)}
                      style={{
                        display: 'block',
                        width: layout.width,
                        height: DESKTOP_PLUGIN_HEIGHT,
                        border: 0,
                        transform: `translateY(-${offset}px) scale(${layout.scale})`,
                        transformOrigin: 'top left',
                      }}
                      allowFullScreen
                      allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div
                className={frameClass}
                style={{ width: frameWidth, height: layout.frameHeight }}
              >
                <iframe
                  title={t('news.pluginTitle')}
                  src={buildPluginSrc(layout.width, touchPluginHeight)}
                  style={{
                    display: 'block',
                    width: layout.width,
                    height: touchPluginHeight,
                    border: 0,
                    transform: `scale(${layout.scale})`,
                    transformOrigin: 'top left',
                  }}
                  allowFullScreen
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                />
              </div>
            )}

            <p className="mt-3 flex items-start gap-2 text-sm text-ed-ink-3">
              <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                {t('news.pageNotLoading')}{' '}
                <a
                  href={FACEBOOK_PAGE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-ed-navy underline decoration-ed-navy/35 underline-offset-4 hover:decoration-ed-navy"
                >
                  facebook.com/lgubogo
                </a>
              </span>
            </p>
          </div>

          <aside className="lg:sticky lg:top-[calc(var(--header-height,0px)+1.5rem)] lg:col-span-4">
            <div className="rounded-2xl border border-ed-rule-strong bg-ed-paper-2 p-6 sm:p-7">
              <span className="eyebrow text-ed-navy">
                {t('news.followLabel')}
              </span>
              <h2 className="mt-3 font-display text-2xl font-bold leading-tight tracking-[-0.01em] text-ed-ink">
                {t('news.followTitle')}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-ed-ink-2">
                {t('news.followNote')}
              </p>

              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={FACEBOOK_PAGE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${externalLinkClass} border-ed-navy bg-ed-navy text-white hover:border-ed-navy-ink hover:bg-ed-navy-ink`}
                >
                  <span className="inline-flex items-center gap-2">
                    <Newspaper className="h-4 w-4" aria-hidden="true" />
                    {t('news.openFacebook')}
                  </span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={CITY_WEBSITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${externalLinkClass} border-ed-rule-strong bg-ed-paper text-ed-ink hover:border-ed-navy hover:text-ed-navy`}
                >
                  <span className="inline-flex items-center gap-2">
                    <Globe className="h-4 w-4" aria-hidden="true" />
                    {t('news.website')}
                  </span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </aside>
        </div>
      </Section>
    </main>
  );
}
