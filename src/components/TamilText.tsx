import type { ReactNode } from 'react';

export interface TamilTextProps {
  children: ReactNode;
  className?: string;
}

/**
 * Marks Tamil-script content with `lang="ta"` so screen readers switch to a
 * Tamil voice instead of reading the script with the page's English voice.
 */
export function TamilText({ children, className }: TamilTextProps) {
  return (
    <span lang="ta" className={className}>
      {children}
    </span>
  );
}
