import { Mail } from 'lucide-react';
import { profile } from '../data/profile';
import { CrimsonXMark } from './CrimsonMark';
import { GitHubIcon } from './GitHubIcon';

export function Navbar({ onNavigate }) {
  const { identity, socials } = profile;

  const handleAnchorClick = (event, target) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate(target);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#232329] bg-[#060608]/95 backdrop-blur-sm">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:px-10"
      >
        <a
          href="#hero"
          onClick={(e) => handleAnchorClick(e, '#hero')}
          className="group inline-flex items-center gap-2.5 font-display text-lg font-semibold tracking-[0.14em] text-[#F4F2EE] transition-colors hover:text-white"
        >
          <span>{identity.monogram}</span>
          <CrimsonXMark
            className="h-2.5 w-2.5 text-[#C8102E] transition-transform duration-300 group-hover:rotate-45 group-hover:text-[#FF1E42]"
            strokeWidth={2}
          />
        </a>

        <div className="flex items-center gap-6">
          <a
            href={socials.github.href}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={socials.github.label}
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#9898A2] transition-colors hover:text-[#F4F2EE]"
          >
            <GitHubIcon className="h-4 w-4 transition-colors group-hover:text-[#FF1E42]" />
            <span className="hidden sm:inline">{socials.github.label}</span>
          </a>

          <span aria-hidden="true" className="h-3.5 w-px bg-[#232329]" />

          <a
            href={socials.email.href}
            aria-label={socials.email.label}
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#9898A2] transition-colors hover:text-[#F4F2EE]"
          >
            <Mail className="h-4 w-4 transition-colors group-hover:text-[#FF1E42]" />
            <span className="hidden sm:inline">{socials.email.label}</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
