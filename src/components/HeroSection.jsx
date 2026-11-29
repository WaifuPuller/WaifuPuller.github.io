import { ArrowDownRight, ArrowUpRight, Terminal } from 'lucide-react';
import { profile } from '../data/profile';
import { ClipReveal } from './ClipReveal';
import { CrimsonMoonWatermark, CrimsonXMark } from './CrimsonMark';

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
      className="relative flex min-h-screen flex-col justify-between overflow-hidden border-b border-[#232329] bg-[#060608] pt-24 pb-8 md:pt-36 md:pb-12"
    >
      {/* Geometric Crimson Moon Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-[-18%] z-0 -translate-y-1/2 sm:right-[-6%] lg:right-8"
      >
        <CrimsonMoonWatermark className="h-[360px] w-[360px] sm:h-[460px] sm:w-[460px] lg:h-[540px] lg:w-[540px]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 md:px-10">
        <ClipReveal triggerOnMount delay={0.05}>
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#232329] pb-4">
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-[#9898A2]">
              <CrimsonXMark className="h-2.5 w-2.5 text-[#C8102E]" strokeWidth={2} />
              <span>
                {hero.index} // {hero.eyebrow}
              </span>
            </div>
            <div className="inline-flex items-center gap-2 font-mono text-xs text-[#9898A2]">
              <Terminal className="h-3.5 w-3.5 text-[#FF1E42]" />
              <span>{identity.status}</span>
            </div>
          </div>
        </ClipReveal>
      </div>

      <div className="relative z-10 mx-auto my-auto w-full max-w-6xl px-6 py-10 md:px-10 md:py-20">
        <ClipReveal triggerOnMount delay={0.12}>
          <p className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-[#9898A2]">
            {identity.name} — {identity.role}
          </p>
        </ClipReveal>

        <h1 className="font-display text-4xl font-semibold leading-[1.02] tracking-tight text-[#F4F2EE] sm:text-6xl md:text-7xl lg:text-[5.25rem]">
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
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-[#9898A2] sm:text-lg">
            {hero.bio}
          </p>
        </ClipReveal>

        <ClipReveal triggerOnMount delay={0.46}>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={hero.ctaPrimary.target}
              onClick={(e) => handleScroll(e, hero.ctaPrimary.target)}
              className="inline-flex items-center gap-2 border border-[#C8102E] bg-[#C8102E] px-5 py-3 font-mono text-xs font-medium uppercase tracking-widest text-[#F4F2EE] transition-colors hover:border-[#FF1E42] hover:bg-[#FF1E42]"
            >
              <span>{hero.ctaPrimary.label}</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href={hero.ctaSecondary.target}
              onClick={(e) => handleScroll(e, hero.ctaSecondary.target)}
              className="inline-flex items-center gap-2 border border-[#232329] bg-[#0E0E12] px-5 py-3 font-mono text-xs font-medium uppercase tracking-widest text-[#F4F2EE] transition-colors hover:border-[#C8102E]"
            >
              <span>{hero.ctaSecondary.label}</span>
              <ArrowUpRight className="h-4 w-4 text-[#9898A2]" />
            </a>
          </div>
        </ClipReveal>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 md:px-10">
        <ClipReveal triggerOnMount delay={0.54}>
          <div className="grid gap-6 border-t border-[#232329] pt-6 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:items-center">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#9898A2]">
                <CrimsonXMark className="h-2 w-2 text-[#C8102E]" strokeWidth={2.2} />
                {hero.metadata.location.label}
              </span>
              <span className="mt-1.5 block font-mono text-xs text-[#F4F2EE]">
                {hero.metadata.location.value}
              </span>
            </div>

            <span aria-hidden="true" className="hidden text-[#C8102E]/70 sm:inline-flex">
              <CrimsonXMark className="h-2.5 w-2.5" strokeWidth={1.6} />
            </span>

            <div>
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#9898A2]">
                <CrimsonXMark className="h-2 w-2 text-[#C8102E]" strokeWidth={2.2} />
                {hero.metadata.focus.label}
              </span>
              <span className="mt-1.5 block font-mono text-xs text-[#F4F2EE]">
                {hero.metadata.focus.value}
              </span>
            </div>

            <span aria-hidden="true" className="hidden text-[#C8102E]/70 sm:inline-flex">
              <CrimsonXMark className="h-2.5 w-2.5" strokeWidth={1.6} />
            </span>

            <div className="sm:text-right">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#9898A2] sm:justify-end">
                <CrimsonXMark className="h-2 w-2 text-[#C8102E]" strokeWidth={2.2} />
                {hero.metadata.scroll.label}
              </span>
              <a
                href={hero.metadata.scroll.target}
                onClick={(e) => handleScroll(e, hero.metadata.scroll.target)}
                className="mt-1.5 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#F4F2EE] transition-colors hover:text-[#FF1E42]"
              >
                <span>{hero.metadata.scroll.value}</span>
                <ArrowDownRight className="h-3.5 w-3.5 text-[#C8102E]" />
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
