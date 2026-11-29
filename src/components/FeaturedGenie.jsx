import { Layers } from 'lucide-react';
import { profile } from '../data/profile';
import { ClipReveal } from './ClipReveal';

export function FeaturedGenie() {
  const { featuredGenie } = profile;

  return (
    <section
      id="featured-genie"
      className="border-b border-[#27272A] py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <ClipReveal>
          <div className="mb-10 flex items-center justify-between gap-4">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#A1A1AA]">
              {featuredGenie.index} // {featuredGenie.label}
            </span>
            <span className="h-px flex-1 bg-[#27272A]" aria-hidden="true" />
          </div>
        </ClipReveal>

        <ClipReveal variant="diagonal" delay={0.08}>
          <article className="border border-[#27272A] bg-[#121215] p-8 md:p-12">
            <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
              <div className="max-w-2xl">
                <div className="mb-6 inline-flex items-center gap-2 border border-[#27272A] bg-[#09090B] px-3 py-1.5 font-mono text-xs text-[#F4F4F5]">
                  <Layers className="h-3.5 w-3.5 text-[#B91C1C]" />
                  <span>{featuredGenie.label}</span>
                </div>

                <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F4F4F5] sm:text-4xl">
                  {featuredGenie.title}
                </h2>
                <p className="mt-3 font-mono text-sm text-[#A1A1AA]">
                  {featuredGenie.subtitle}
                </p>
                <p className="mt-6 text-base leading-relaxed text-[#A1A1AA]">
                  {featuredGenie.description}
                </p>
              </div>

              <div className="flex flex-col gap-2 border-t border-[#27272A] pt-6 md:min-w-60 md:border-t-0 md:border-l md:pt-0 md:pl-8">
                {featuredGenie.metadata.map((item) => (
                  <div
                    key={item}
                    className="border border-[#27272A] bg-[#09090B] px-3 py-2 font-mono text-xs tracking-wider text-[#A1A1AA]"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </article>
        </ClipReveal>
      </div>
    </section>
  );
}

export { FeaturedGenie as FeaturedGenieSection };
