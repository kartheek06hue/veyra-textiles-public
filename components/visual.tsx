import { getImageProps } from 'next/image';
import { assetPath } from '@/lib/paths';

type VisualProps = {
  file: string;
  alt: string;
  className?: string;
  sizes: string;
  priority?: boolean;
  wide?: boolean;
};

export function Visual({ file, alt, className, sizes, priority, wide }: VisualProps) {
  const { props } = getImageProps({
    src: assetPath(`/images/${file}.webp`),
    alt,
    width: wide ? 1440 : 720,
    height: wide ? 960 : 600,
    loading: priority ? 'eager' : 'lazy',
    fetchPriority: priority ? 'high' : undefined,
    className,
    unoptimized: true,
  });
  const widths = wide ? [480, 800, 1100, 1440] : [360, 540, 720];

  return (
    <picture>
      {/* The static export serves the pre-generated WebP variants directly. */}
      <img {...props} sizes={sizes} srcSet={widths.map((width) => `${assetPath(`/images/${file}${width === widths.at(-1) ? '' : `-${width}`}.webp`)} ${width}w`).join(', ')} />
    </picture>
  );
}
