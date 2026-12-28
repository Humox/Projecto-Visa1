interface BrandLogoProps {
  variant?: 'light' | 'dark';
}

export function BrandLogo({ variant = 'light' }: BrandLogoProps) {
  const isDarkSurface = variant === 'dark';

  return (
    <div className="flex items-center gap-gutter-sm shrink-0">
      <div
        className={`shrink-0 flex items-center justify-center overflow-hidden ${
          isDarkSurface
            ? 'w-24 h-24 rounded-md bg-white p-1.5 shadow-sm'
            : 'w-16 h-16 md:w-[76px] md:h-[76px] rounded'
        }`}
      >
        <img
          src="./assets/aistudio/image_a5c5d700.png"
          alt="Logo VIZA Ingeniería SPA"
          width={640}
          height={640}
          className={`w-full h-full object-contain ${
            isDarkSurface ? '' : 'mix-blend-multiply'
          }`}
        />
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`font-headline tracking-tight whitespace-nowrap ${
            isDarkSurface
              ? 'text-headline-sm text-light-on-primary'
              : 'text-title-lg md:text-headline-sm text-light-primary'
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
