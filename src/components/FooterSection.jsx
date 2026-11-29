import { ArrowUpRight, Mail, Package } from 'lucide-react';
import { profile } from '../data/profile';
import { ClipReveal } from './ClipReveal';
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
    <footer id="footer" className="bg-[#09090B] py-14 md:py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <ClipReveal>
          <div className="mb-10 flex items-center justify-between gap-4">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#A1A1AA]">
              {footer.index} // {footer.label}
            </span>
            <span className="h-px flex-1 bg-[#27272A]" aria-hidden="true" />
          </div>
        </ClipReveal>

        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <ClipReveal delay={0.05}>
              <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-[#F4F4F5] sm:text-4xl">
                {footer.heading}
              </h2>
            </ClipReveal>
            <ClipReveal delay={0.12}>
              <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                {footer.note}
              </p>
            </ClipReveal>
          </div>

          <ClipReveal delay={0.16}>
            <div className="flex flex-wrap items-center gap-3">
              {socialChannels.map((channel) => {
                const Icon = channel.icon;
                return (
                  <a
                    key={channel.label}
                    href={channel.href}
                    target={channel.external ? '_blank' : undefined}
                    rel={channel.external ? 'noreferrer noopener' : undefined}
                    className="group inline-flex items-center gap-2.5 border border-[#27272A] bg-[#121215] px-4 py-2.5 font-mono text-xs uppercase tracking-widest text-[#F4F4F5] transition-colors hover:border-[#B91C1C]"
                  >
                    <Icon className="h-4 w-4 text-[#A1A1AA] transition-colors group-hover:text-[#F4F4F5]" />
                    <span>{channel.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#71717A] transition-colors group-hover:text-[#B91C1C]" />
                  </a>
                );
              })}
            </div>
          </ClipReveal>
        </div>

        <ClipReveal delay={0.2}>
          <div className="mt-14 flex flex-col justify-between gap-3 border-t border-[#27272A] pt-6 font-mono text-xs text-[#71717A] sm:flex-row sm:items-center">
            <span>
              © {currentYear} {footer.copyright} — {identity.location}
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
