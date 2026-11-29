import { ArrowDownRight, Terminal } from 'lucide-react';
import { profile } from '../data/profile';

export function Hero({ onNavigate }) {
  const { identity, hero } = profile;

  const handleScroll = (event, target) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate(target);
  };

  return (
    <section
      id="hero"
      className="relative border-b border-[#27272A] pt-32 pb-24 md:pt-44 md:pb-32"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#27272A] pb-4">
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

        <div className="max-w-4xl">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-[#A1A1AA]">
            {identity.name} — {identity.role}
          </p>
          <h1 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-[#F4F4F5] sm:text-6xl md:text-7xl">
            {hero.headline}
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            {hero.bio}
          </p>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-4">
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
          </a>
        </div>
      </div>
    </section>
  );
}

export { Hero as HeroSection };
