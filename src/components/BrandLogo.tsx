interface BrandLogoProps {
  variant?: 'light' | 'dark';
}

export function BrandLogo({ variant = 'light' }: BrandLogoProps) {
  const isDarkSurface = variant === 'dark';

  return (
    <div className="flex items-center gap-gutter-sm shrink-0">
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="36"
          height="36"
          rx="4"
          fill={isDarkSurface ? '#1F314C' : '#0F223D'}
        />
        <path
          d="M8 10L15.5 26H19.5L27 10H22.6L17.5 21.4L12.4 10H8Z"
          fill="#FFFFFF"
        />
        <rect x="8" y="27.5" width="20" height="2.5" fill="#E85D04" />
      </svg>
      <div className="flex flex-col leading-none">
        <span
          className={`font-headline text-title-lg tracking-tight whitespace-nowrap ${
            isDarkSurface ? 'text-light-on-primary' : 'text-light-primary'
          }`}
        >
          VIZA
        </span>
        <span
          className={`font-label text-label-sm uppercase whitespace-nowrap ${
            isDarkSurface ? 'text-light-on-primary-container' : 'text-steel-gray'
          }`}
        >
          Ingeniería SPA
        </span>
      </div>
    </div>
  );
}
