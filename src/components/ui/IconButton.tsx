import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cx } from './cx';

export interface IconButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'aria-label'> {
  /** Accessible name; also used as the native tooltip. */
  label: string;
  icon: ReactNode;
  variant?: 'secondary' | 'ghost';
  size?: 'sm' | 'md';
}

/**
 * Square icon-only control with a mandatory accessible label. Touch targets
 * stay 44px on coarse/mobile screens and tighten to 32px on desktop.
 */
export function IconButton({
  label,
  icon,
  variant = 'secondary',
  size = 'md',
  className,
  type = 'button',
  ...rest
}: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      className={cx(
        'flex shrink-0 items-center justify-center border transition-[color,background-color,border-color,transform] active:translate-y-px',
        variant === 'secondary'
          ? 'border-line bg-surface text-ink hover:border-accent'
          : 'border-transparent text-ink-muted hover:text-ink',
        size === 'md' ? 'h-11 w-11 md:h-8 md:w-8' : 'h-8 w-8',
        className,
      )}
      {...rest}
    >
      {icon}
    </button>
  );
}
