import type { FeatureGridBlock as FeatureGridBlockType } from '@/payload-types';
import { Section } from './Section';

// Feature grid: centered heading/subheading over a responsive card grid. Cards
// use surface-relative borders so they read on any background variant.
export function FeatureGrid({
  heading,
  subheading,
  features,
  background,
}: FeatureGridBlockType) {
  return (
    <Section
      background={background}
      fallback="light"
      innerClassName="max-w-6xl"
    >
      {heading ? (
        <h2 className="text-center text-3xl font-bold tracking-tight">
          {heading}
        </h2>
      ) : null}
      {subheading ? (
        <p className="mx-auto mt-3 max-w-2xl text-center opacity-70">
          {subheading}
        </p>
      ) : null}
      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {(features ?? []).map((feature) => (
          <div
            key={feature.id}
            className="rounded-xl border border-current/15 p-6"
          >
            {feature.iconUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={feature.iconUrl} alt="" className="mb-4 h-10 w-10" />
            ) : null}
            <h3 className="text-lg font-semibold">{feature.title}</h3>
            {feature.description ? (
              <p className="mt-2 whitespace-pre-line opacity-70">
                {feature.description}
              </p>
            ) : null}
          </div>
        ))}
      </div>
    </Section>
  );
}
