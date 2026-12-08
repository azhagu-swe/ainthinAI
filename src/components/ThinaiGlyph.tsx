import { TOLKAPPIYAM_MATRIX } from '../data/tolkappiyamMatrix';
import type { ShapeGlyph, ThinaiId } from '../data/types';

interface ThinaiGlyphProps {
  thinai: ThinaiId | 'puram';
  size?: number;
  className?: string;
}

const THINAI_COLOR_VARS: Record<ThinaiId | 'puram', string> = {
  kurinji: 'var(--thinai-kurinji)',
  mullai: 'var(--thinai-mullai)',
  marutam: 'var(--thinai-marutam)',
  neytal: 'var(--thinai-neytal)',
  palai: 'var(--thinai-palai)',
  puram: 'var(--thinai-puram)',
};

/**
 * WCAG 2.2 SC 1.4.1 non-color shape encoding paired with each Thinai palette:
 * Kurinji = Peak triangle, Mullai = Leaf diamond, Marutam = Field square,
 * Neytal = Wave circle, Palai = Arid hexagon, Puram = Octagonal crest.
 */
export function ThinaiGlyph({
  thinai,
  size = 14,
  className = '',
}: ThinaiGlyphProps) {
  const glyph: ShapeGlyph =
    thinai === 'puram' ? 'crest' : TOLKAPPIYAM_MATRIX[thinai].glyph;
  const color = THINAI_COLOR_VARS[thinai];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={`inline-block shrink-0 ${className}`}
    >
      {glyph === 'peak' && (
        <polygon points="8,2 14,13.5 2,13.5" fill={color} />
      )}
      {glyph === 'leaf' && (
        <polygon points="8,1.5 14,8 8,14.5 2,8" fill={color} />
      )}
      {glyph === 'field' && (
        <rect x="2.5" y="2.5" width="11" height="11" fill={color} />
      )}
      {glyph === 'wave' && <circle cx="8" cy="8" r="5.5" fill={color} />}
      {glyph === 'arid' && (
        <polygon points="8,1.5 13.5,4.7 13.5,11.3 8,14.5 2.5,11.3 2.5,4.7" fill={color} />
      )}
      {glyph === 'crest' && (
        <polygon
          points="5.5,2 10.5,2 14,5.5 14,10.5 10.5,14 5.5,14 2,10.5 2,5.5"
          fill={color}
        />
      )}
    </svg>
  );
}
