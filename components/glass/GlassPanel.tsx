import type { ElementType, HTMLAttributes, ReactNode } from 'react';

type GlassPanelProps = {
  /** `light` for the sand page, `tint` for panels that sit on a photograph. */
  tone?: 'light' | 'tint';
  /** `panel` blurs what is behind it. `card` does not: use it for cards that repeat in a grid. */
  surface?: 'panel' | 'card';
  as?: ElementType;
  className?: string;
  children: ReactNode;
} & HTMLAttributes<HTMLElement>;

/**
 * One glass surface. The look lives in `app/globals.css` (`.glass`,
 * `.glass-tint`, `.glass-card`), with solid fallbacks for browsers without
 * backdrop blur and for visitors who ask for less transparency.
 *
 * Text placed on a tinted panel must not carry an ink colour utility
 * (`text-ink`, `text-ink-soft`, `text-ocean-deep`); the panel already sets
 * light text.
 */
export default function GlassPanel({
  tone = 'light',
  surface = 'panel',
  as: Tag = 'div',
  className = '',
  children,
  ...rest
}: GlassPanelProps) {
  const surfaceClass =
    tone === 'tint' ? 'glass-tint' : surface === 'card' ? 'glass-card' : 'glass';

  return (
    <Tag className={`${surfaceClass} ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  );
}
