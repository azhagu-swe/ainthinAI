import { BarChart3, BookOpen, Search, ShieldCheck, Volume2 } from 'lucide-react';
import type { DrawerMode } from '../data/types';

interface TopBarProps {
  activeDrawer: DrawerMode;
  onToggleDrawer: (drawer: DrawerMode) => void;
  onOpenFeaturedVerse: () => void;
  audioPlaying: boolean;
}

/**
 * Strict 3-zone Top Bar Contract:
 * [Single-element Brand Wordmark] — [4 concise single-line nav links] — [1 primary action]
 */
export function TopBar({
  activeDrawer,
  onToggleDrawer,
  onOpenFeaturedVerse,
  audioPlaying,
}: TopBarProps) {
  const navItems: {
    id: DrawerMode;
    label: string;
    Icon: typeof Search;
  }[] = [
    { id: 'search', label: 'Search', Icon: Search },
    { id: 'linter', label: 'Poetic Linter', Icon: ShieldCheck },
    { id: 'analytics', label: 'Analytics', Icon: BarChart3 },
    {
      id: 'audio',
      label: audioPlaying ? 'Soundscape (On)' : 'Soundscape',
      Icon: Volume2,
    },
  ];

  return (
    <header className="relative z-30 flex h-14 w-full shrink-0 items-center justify-between gap-2 border-b border-line bg-surface px-3 sm:gap-4 sm:px-4 md:gap-8 md:px-6">
      {/* Zone 1: Single-element Brand Wordmark */}
      <a
        href="#top"
        onClick={(e) => {
          e.preventDefault();
          onToggleDrawer('none');
        }}
        className="font-display shrink-0 whitespace-nowrap text-base font-semibold tracking-tight text-ink min-[360px]:text-lg sm:text-2xl"
      >
        Ainthinai
      </a>

      {/* Zone 2: Concise single-line navigation links (icon-compact on <640px to prevent clipping) */}
      <nav
        aria-label="Scholarly tools"
        className="flex items-center gap-0.5 sm:gap-5 md:gap-7"
      >
        {navItems.map(({ id, label, Icon }) => {
          const isActive = activeDrawer === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onToggleDrawer(isActive ? 'none' : id)}
              aria-expanded={isActive}
              aria-controls={`drawer-${id}`}
              aria-label={label}
              className={`flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center whitespace-nowrap border-b-2 px-1 text-xs font-medium transition-colors active:translate-y-px sm:min-h-[40px] sm:min-w-0 sm:px-0 md:text-sm ${
                isActive
                  ? 'border-accent text-accent'
                  : 'border-transparent text-ink-muted hover:border-line-strong hover:text-ink'
              }`}
            >
              <Icon className="h-4 w-4 sm:hidden" aria-hidden="true" />
              <span className="hidden sm:inline">{label}</span>
            </button>
          );
        })}
      </nav>

      {/* Zone 3: Single Primary Action */}
      <div className="shrink-0">
        <button
          type="button"
          onClick={onOpenFeaturedVerse}
          aria-label="Read featured folio"
          className="flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center whitespace-nowrap bg-accent px-2.5 py-1.5 text-xs font-medium text-on-accent transition-colors hover:bg-accent-hover active:translate-y-px sm:min-h-[40px] sm:min-w-0 sm:px-4 sm:py-2"
        >
          <BookOpen className="h-4 w-4 sm:hidden" aria-hidden="true" />
          <span className="hidden sm:inline">Read Folio</span>
        </button>
      </div>
    </header>
  );
}
