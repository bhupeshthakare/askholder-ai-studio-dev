import { useTheme } from '../context/themeStore';
import { OFFICIAL_BRAND_LOGOS } from '../lib/brandAssets';

export interface BrandLogoProps {
  variant?: 'full' | 'wordmark' | 'mark';
  surface?: 'auto' | 'light' | 'dark';
  className?: string;
}

export function BrandLogo({
  variant = 'full',
  surface = 'auto',
  className = '',
}: BrandLogoProps) {
  const { resolvedTheme } = useTheme();
  const isDarkSurface = surface === 'dark' || (surface === 'auto' && resolvedTheme === 'dark');

  let src: string;
  let sizeClasses: string;

  if (variant === 'mark') {
    src = OFFICIAL_BRAND_LOGOS.mark;
    sizeClasses = 'h-8 w-8 shrink-0';
  } else if (variant === 'wordmark') {
    src = isDarkSurface ? OFFICIAL_BRAND_LOGOS.reversedDark : OFFICIAL_BRAND_LOGOS.wordmark;
    sizeClasses = 'h-8 w-auto min-w-[140px]';
  } else {
    src = isDarkSurface ? OFFICIAL_BRAND_LOGOS.reversedDark : OFFICIAL_BRAND_LOGOS.primaryLight;
    sizeClasses = 'h-9 sm:h-10 w-auto min-w-[160px]';
  }

  return (
    <img
      src={src}
      alt="ASKHolder — Your Voice. Their Answers."
      className={`${sizeClasses} object-contain select-none ${className}`.trim()}
    />
  );
}
