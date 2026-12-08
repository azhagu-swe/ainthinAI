import { EmptyState } from './EmptyState';

export interface EntityLinkItem {
  id: string;
  title: string;
  /** Optional Tamil subtitle, rendered with `lang="ta"`. */
  subtitle?: string;
}

export interface EntityLinkListProps {
  items: EntityLinkItem[];
  onSelect: (id: string) => void;
  emptyTitle: string;
  emptyDescription?: string;
  /** Trailing affordance label (defaults to "Read"). */
  actionLabel?: string;
}

/**
 * The repeated "list of related entities → open it" pattern used across the
 * folio drawers, with a real empty state instead of a silent blank area.
 */
export function EntityLinkList({
  items,
  onSelect,
  emptyTitle,
  emptyDescription,
  actionLabel = 'Read',
}: EntityLinkListProps) {
  if (items.length === 0) {
    return <EmptyState title={emptyTitle} description={emptyDescription} />;
  }

  return (
    <div className="mt-2 divide-y divide-divider border-t border-divider">
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={() => onSelect(item.id)}
          className="flex w-full items-center justify-between gap-3 py-2.5 text-left transition-colors hover:text-accent active:translate-y-px"
        >
          <span className="min-w-0">
            <span className="block truncate text-sm font-medium text-ink">
              {item.title}
            </span>
            {item.subtitle && (
              <span
                lang="ta"
                className="font-tamil-serif block truncate text-xs text-ink-muted"
              >
                {item.subtitle}
              </span>
            )}
          </span>
          <span className="shrink-0 text-xs text-accent">{actionLabel}</span>
        </button>
      ))}
    </div>
  );
}
