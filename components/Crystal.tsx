import type { CrystalName } from '@/lib/crystals';

/** Each shape is one path. The spiral is a thick line, the others are filled. `facets` are the sides that catch the light. */
const SHAPES: Record<CrystalName, { path: string; facets: string; line?: true }> = {
  star: {
    path: 'M12 2l3 6.3 6.9.9-5 4.8 1.2 6.8L12 17.5l-6.1 3.3 1.2-6.8-5-4.8L9 8.3z',
    facets: 'M12 2v10.2L9 8.3zM21.9 9.2 12 12.2l3-3.9zM18.1 20.8 12 12.2l4.9 1.8zM5.9 20.8 12 12.2v5.3zM2.1 9.2 12 12.2l-4.9 1.8z',
  },
  bolt: {
    path: 'M14.5 1.8 5 13.4h5.4L8.8 22.2 19 10.3h-6z',
    facets: 'M14.5 1.8 5 13.4l8-3.1zM10.4 13.4 19 10.3 8.8 22.2z',
  },
  spiral: {
    path: 'M9.5 12a2.5 2.5 0 0 1 5 0 5 5 0 0 1-10 0 7.5 7.5 0 0 1 15 0 10 10 0 0 1-5 8.66',
    facets: 'M5.2 9.2a7.5 7.5 0 0 1 9.8-4',
    line: true,
  },
};

type Props = {
  name: CrystalName;
  hole?: boolean;
  /** Without the white edge, which would cover most of a tiny one. */
  small?: boolean;
  className?: string;
};

/** A crystal like a toy block, with a white edge and a purple side. As `hole` it is the place where that block fits. */
export default function Crystal({ name, hole = false, small = false, className }: Props) {
  const { path, facets, line } = SHAPES[name];
  const paint = line ? { fill: 'none', strokeLinecap: 'round' as const } : { strokeLinejoin: 'round' as const };
  const [edge, body] = line ? [hole || small ? 3.6 : 5, small ? 3.6 : 3] : [small ? 1 : 2.4, small ? 1 : 0];
  return (
    <svg viewBox='-1 -1 26 27' aria-hidden='true' className={className}>
      {hole ? (
        <>
          <path d={path} {...paint} stroke='#7b7b7d' strokeWidth={edge} transform='translate(0 1)' />
          <path d={path} {...paint} fill={line ? 'none' : '#1d1d1d'} stroke='#1d1d1d' strokeWidth={edge} />
        </>
      ) : (
        <>
          <path d={path} {...paint} fill={line ? 'none' : '#4b116f'} stroke='#4b116f' strokeWidth={edge} transform='translate(0 2)' />
          <path d={path} {...paint} stroke='#fff' strokeWidth={edge} />
          <path d={path} {...paint} fill={line ? 'none' : '#fc0'} stroke='#fc0' strokeWidth={body} />
          <path
            d={facets}
            fill={line ? 'none' : '#fff'}
            stroke={line ? '#fff' : 'none'}
            strokeWidth='1'
            strokeLinecap='round'
            opacity={line ? 0.9 : 0.5}
          />
        </>
      )}
    </svg>
  );
}
