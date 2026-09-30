import type { HeroBlock as HeroBlockType } from '@/payload-types';
import { surfaceButtonClasses } from './Section';

// Default hero. `imageUrl` may be an image OR a video URL (switched on the
// extension), rendered as a full-bleed background with a neutral dark overlay
// for legibility; with no media it falls back to a simple centered hero.
// Generated designs restyle this component; the prop contract stays fixed.
const VIDEO_RE = /\.(mp4|mov|webm|m4v|ogg)(\?|#|$)/i;

export function Hero({
  eyebrow,
  heading,
  subheading,
  primaryCtaLabel,
  primaryCtaHref,
  secondaryCtaLabel,
  secondaryCtaHref,
  imageUrl,
}: HeroBlockType) {
  const isVideo = !!imageUrl && VIDEO_RE.test(imageUrl);
  const hasImage = !!imageUrl && !isVideo;
  const hasMedia = isVideo || hasImage;

  // Over media: white text on a dark overlay. Without media: neutral on white.
  const onMedia = hasMedia ? 'text-white' : 'text-neutral-900';
  // Media gives a dark surface (button inverts to white); no media is light.
  const primaryCls = surfaceButtonClasses(hasMedia);
  const secondaryCls = hasMedia
    ? 'border border-white/50 text-white hover:bg-white/10'
    : 'border border-neutral-300 text-neutral-900 hover:bg-neutral-50';

  return (
    <section
      className={`relative flex items-center justify-center overflow-hidden px-6 md:px-12 ${onMedia} ${
        hasMedia ? 'min-h-[70vh]' : ''
      }`}
    >
      {isVideo ? (
        <video
          muted
          autoPlay
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        >
          <source src={imageUrl ?? undefined} />
        </video>
      ) : null}
      {hasImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={imageUrl ?? undefined}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />
      ) : null}
      {hasMedia ? (
        <div
          className="pointer-events-none absolute inset-0 bg-black/50"
          aria-hidden="true"
        />
      ) : null}

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center gap-5 py-20 text-center md:py-28">
        {eyebrow ? (
          <p className="text-sm font-semibold uppercase tracking-wide opacity-70">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          {heading}
        </h1>
        {subheading ? (
          <p className="max-w-2xl text-lg leading-relaxed opacity-80">
            {subheading}
          </p>
        ) : null}
        {(primaryCtaLabel && primaryCtaHref) ||
        (secondaryCtaLabel && secondaryCtaHref) ? (
          <div className="mt-2 flex flex-wrap items-center justify-center gap-4">
            {primaryCtaLabel && primaryCtaHref ? (
              <a
                href={primaryCtaHref}
                className={`rounded-md px-5 py-2.5 text-sm font-medium transition-colors ${primaryCls}`}
              >
                {primaryCtaLabel}
              </a>
            ) : null}
            {secondaryCtaLabel && secondaryCtaHref ? (
              <a
                href={secondaryCtaHref}
                className={`rounded-md px-5 py-2.5 text-sm font-medium transition-colors ${secondaryCls}`}
              >
                {secondaryCtaLabel}
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}
