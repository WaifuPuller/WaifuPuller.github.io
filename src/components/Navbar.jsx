import { Mail } from 'lucide-react';
import { profile } from '../data/profile';
import { GitHubIcon } from './GitHubIcon';

export function Navbar({ onNavigate }) {
  const { identity, socials } = profile;

  const handleAnchorClick = (event, target) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate(target);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#27272A] bg-[#09090B]/95 backdrop-blur-sm">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:px-10"
      >
        <a
          href="#hero"
          onClick={(e) => handleAnchorClick(e, '#hero')}
          className="group inline-flex items-center gap-2 font-display text-lg font-semibold tracking-tight text-[#F4F4F5] transition-colors hover:text-white"
        >
          <span>{identity.monogram}</span>
          <span
            aria-hidden="true"
            className="inline-block h-1.5 w-1.5 bg-[#B91C1C] transition-transform duration-200 group-hover:scale-125"
          />
        </a>

        <div className="flex items-center gap-6">
          <a
            href={socials.github.href}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={socials.github.label}
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#A1A1AA] transition-colors hover:text-[#F4F4F5]"
          >
            <GitHubIcon className="h-4 w-4" />
            <span className="hidden sm:inline">{socials.github.label}</span>
          </a>

          <span aria-hidden="true" className="h-3.5 w-px bg-[#27272A]" />

          <a
            href={socials.email.href}
            aria-label={socials.email.label}
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#A1A1AA] transition-colors hover:text-[#F4F4F5]"
          >
            <Mail className="h-4 w-4" />
            <span className="hidden sm:inline">{socials.email.label}</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
