import { ArrowUpRight, Mail, Package } from 'lucide-react';
import { profile } from '../data/profile';
import { ClipReveal } from './ClipReveal';
import { CrimsonXMark } from './CrimsonMark';
import { GitHubIcon } from './GitHubIcon';

function XMarkIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function FooterSection() {
  const { footer, identity, socials } = profile;
  const currentYear = new Date().getFullYear();

  const socialChannels = [
    { ...socials.github, icon: GitHubIcon, external: true },
    { ...socials.npm, icon: Package, external: true },
    { ...socials.x, icon: XMarkIcon, external: true },
    { ...socials.email, icon: Mail, external: false },
  ];

  return (
    <footer id="footer" className="bg-[#060608] py-14 md:py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <ClipReveal>
          <div className="mb-10 flex items-center justify-between gap-4">
            <span className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-[#9898A2]">
              <CrimsonXMark className="h-2.5 w-2.5 text-[#C8102E]" strokeWidth={2} />
              <span>
                {footer.roman} // {footer.label}
              </span>
            </span>
            <span className="h-px flex-1 bg-[#232329]" aria-hidden="true" />
          </div>
        </ClipReveal>

        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <ClipReveal delay={0.05}>
              <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-[#F4F2EE] sm:text-4xl">
                {footer.heading}
              </h2>
            </ClipReveal>
            <ClipReveal delay={0.12}>
              <p className="mt-4 text-sm leading-relaxed text-[#9898A2] sm:text-base">
                {footer.note}
              </p>
            </ClipReveal>
          </div>

          <ClipReveal variant="diagonal" delay={0.14}>
            <div className="flex flex-wrap items-center gap-3">
              {socialChannels.map((channel) => {
                const Icon = channel.icon;
                return (
                  <a
                    key={channel.label}
                    href={channel.href}
                    target={channel.external ? '_blank' : undefined}
                    rel={channel.external ? 'noreferrer noopener' : undefined}
                    className="group inline-flex items-center gap-2.5 border border-[#232329] bg-[#0E0E12] px-4 py-2.5 font-mono text-xs uppercase tracking-widest text-[#F4F2EE] transition-colors hover:border-[#C8102E]"
                  >
                    <Icon className="h-4 w-4 text-[#9898A2] transition-colors group-hover:text-[#F4F2EE]" />
                    <span>{channel.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#9898A2] transition-colors group-hover:text-[#FF1E42]" />
                  </a>
                );
              })}
            </div>
          </ClipReveal>
        </div>

        <ClipReveal delay={0.2}>
          <div className="mt-14 flex flex-col justify-between gap-3 border-t border-[#232329] pt-6 font-mono text-xs text-[#9898A2] sm:flex-row sm:items-center">
            <span className="inline-flex items-center gap-2">
              <CrimsonXMark className="h-2 w-2 text-[#C8102E]" strokeWidth={2.2} />
              <span>
                © {currentYear} {footer.copyright} — {identity.location}
              </span>
            </span>
            <span>{footer.colophon}</span>
          </div>
        </ClipReveal>
      </div>
    </footer>
  );
}

export { FooterSection as Footer };
export default FooterSection;
