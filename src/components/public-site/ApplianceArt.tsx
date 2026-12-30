import Image from 'next/image';

export type ArtVariant =
  | 'washing-machine-repair'
  | 'ac-repair'
  | 'fridge-repair'
  | 'microwave-repair'
  | 'ro-repair'
  | 'rentals'
  | 'refurbished';

const artMap: Record<ArtVariant, { src: string; alt: string }> = {
  'washing-machine-repair': {
    src: '/images/3d/washer.jpg',
    alt: 'Front-load washing machine',
  },
  'ac-repair': {
    src: '/images/3d/ac.jpg',
    alt: 'Split air conditioner indoor unit',
  },
  'fridge-repair': {
    src: '/images/3d/fridge.jpg',
    alt: 'Double-door refrigerator',
  },
  'microwave-repair': {
    src: '/images/3d/microwave.jpg',
    alt: 'Countertop microwave oven',
  },
  'ro-repair': {
    src: '/images/3d/ro.jpg',
    alt: 'RO water purifier',
  },
  rentals: {
    src: '/images/3d/ac.jpg',
    alt: 'Split air conditioner available for rental enquiry',
  },
  refurbished: {
    src: '/images/3d/refurbished.jpg',
    alt: 'Checked used appliance with verification badge',
  },
};

export function ApplianceArt({
  variant,
  size = 'card',
}: {
  variant: ArtVariant;
  size?: 'hero' | 'card' | 'tile';
}) {
  const item = artMap[variant];
  const toneClass = variant === 'refurbished' ? 'fs-art fs-art-warm' : 'fs-art';
  const sizes =
    size === 'hero'
      ? '(max-width: 700px) 280px, (max-width: 960px) 320px, 390px'
      : size === 'tile'
        ? '(max-width: 700px) 100vw, 240px'
        : '(max-width: 700px) 100vw, (max-width: 960px) 50vw, 340px';

  return (
    <div className={`${toneClass} fs-art-${size}`}>
      <Image
        src={item.src}
        alt={item.alt}
        fill
        preload={size === 'hero'}
        sizes={sizes}
      />
    </div>
  );
}
