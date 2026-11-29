import { ArrowUpRight, Mail } from 'lucide-react';
import { profile } from '../data/profile';
import { ClipReveal } from './ClipReveal';
import { GitHubIcon } from './GitHubIcon';

export function Footer() {
  const { footer, identity, socials } = profile;
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer" className="bg-[#09090B] py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <ClipReveal>
          <div className="mb-10 flex items-center justify-between gap-4">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#A1A1AA]">
              {footer.index} // {footer.label}
            </span>
            <span className="h-px flex-1 bg-[#27272A]" aria-hidden="true" />
          </div>
        </ClipReveal>

        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <ClipReveal delay={0.06}>
            <div>
              <h2 className="font-display text-2xl font-semibold tracking-tight text-[#F4F4F5]">
                {footer.heading}
              </h2>
              <p className="mt-3 max-w-md text-sm text-[#A1A1AA]">{footer.note}</p>
            </div>
          </ClipReveal>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={socials.github.href}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 border border-[#27272A] bg-[#121215] px-4 py-2.5 font-mono text-xs uppercase tracking-widest text-[#F4F4F5] transition-colors hover:border-[#B91C1C]"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>{socials.github.label}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#A1A1AA]" />
            </a>

            <a
              href={socials.email.href}
              className="inline-flex items-center gap-2 border border-[#27272A] bg-[#121215] px-4 py-2.5 font-mono text-xs uppercase tracking-widest text-[#F4F4F5] transition-colors hover:border-[#B91C1C]"
            >
              <Mail className="h-4 w-4" />
              <span>{socials.email.label}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#A1A1AA]" />
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-[#27272A] pt-6 font-mono text-xs text-[#A1A1AA] sm:flex-row sm:items-center">
          <span>
            © {currentYear} {footer.copyright}
          </span>
          <span>{identity.location}</span>
        </div>
      </div>
    </footer>
  );
}

export { Footer as FooterSection };
