import { ArrowDownRight, ArrowUpRight, Terminal } from 'lucide-react';
import { profile } from '../data/profile';
import { ClipReveal } from './ClipReveal';

export function HeroSection({ onNavigate }) {
  const { identity, hero } = profile;

  const handleScroll = (event, target) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate(target);
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-between border-b border-[#27272A] pt-28 pb-10 md:pt-36 md:pb-12"
    >
      <div className="mx-auto w-full max-w-6xl px-6 md:px-10">
        <ClipReveal triggerOnMount delay={0.05}>
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#27272A] pb-4">
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-[#A1A1AA]">
              <span className="inline-block h-2 w-2 bg-[#B91C1C]" aria-hidden="true" />
              <span>
                {hero.index} // {hero.eyebrow}
              </span>
            </div>
            <div className="inline-flex items-center gap-2 font-mono text-xs text-[#A1A1AA]">
              <Terminal className="h-3.5 w-3.5 text-[#B91C1C]" />
              <span>{identity.status}</span>
            </div>
          </div>
        </ClipReveal>
      </div>

      <div className="mx-auto my-auto w-full max-w-6xl px-6 py-16 md:px-10 md:py-20">
        <ClipReveal triggerOnMount delay={0.12}>
          <p className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-[#A1A1AA]">
            {identity.name} — {identity.role}
          </p>
        </ClipReveal>

        <h1 className="font-display text-4xl font-semibold leading-[0.98] tracking-tight text-[#F4F4F5] sm:text-6xl md:text-7xl lg:text-8xl">
          {hero.headlineLines.map((line, index) => (
            <ClipReveal
              key={line}
              triggerOnMount
              delay={0.18 + index * 0.1}
              as="span"
              className="block"
            >
              {line}
            </ClipReveal>
          ))}
        </h1>

        <ClipReveal triggerOnMount delay={0.38}>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            {hero.bio}
          </p>
        </ClipReveal>

        <ClipReveal triggerOnMount delay={0.46}>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={hero.ctaPrimary.target}
              onClick={(e) => handleScroll(e, hero.ctaPrimary.target)}
              className="inline-flex items-center gap-2 border border-[#B91C1C] bg-[#B91C1C] px-5 py-3 font-mono text-xs font-medium uppercase tracking-widest text-[#F4F4F5] transition-colors hover:bg-[#991B1B]"
            >
              <span>{hero.ctaPrimary.label}</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href={hero.ctaSecondary.target}
              onClick={(e) => handleScroll(e, hero.ctaSecondary.target)}
              className="inline-flex items-center gap-2 border border-[#27272A] bg-[#121215] px-5 py-3 font-mono text-xs font-medium uppercase tracking-widest text-[#F4F4F5] transition-colors hover:border-[#F4F4F5]"
            >
              <span>{hero.ctaSecondary.label}</span>
              <ArrowUpRight className="h-4 w-4 text-[#A1A1AA]" />
            </a>
          </div>
        </ClipReveal>
      </div>

      <div className="mx-auto w-full max-w-6xl px-6 md:px-10">
        <ClipReveal triggerOnMount delay={0.54}>
          <div className="grid gap-6 border-t border-[#27272A] pt-6 sm:grid-cols-3 sm:items-end">
            <div>
              <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-[#71717A]">
                {hero.metadata.location.label}
              </span>
              <span className="mt-1.5 block font-mono text-xs text-[#F4F4F5]">
                {hero.metadata.location.value}
              </span>
            </div>

            <div>
              <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-[#71717A]">
                {hero.metadata.focus.label}
              </span>
              <span className="mt-1.5 block font-mono text-xs text-[#F4F4F5]">
                {hero.metadata.focus.value}
              </span>
            </div>

            <div className="sm:text-right">
              <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-[#71717A]">
                {hero.metadata.scroll.label}
              </span>
              <a
                href={hero.metadata.scroll.target}
                onClick={(e) => handleScroll(e, hero.metadata.scroll.target)}
                className="mt-1.5 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#F4F4F5] transition-colors hover:text-[#B91C1C]"
              >
                <span>{hero.metadata.scroll.value}</span>
                <ArrowDownRight className="h-3.5 w-3.5 text-[#B91C1C]" />
              </a>
            </div>
          </div>
        </ClipReveal>
      </div>
    </section>
  );
}

export { HeroSection as Hero };
export default HeroSection;
