interface JetProLogoProps {
  variant?: 'light' | 'dark';
  size?: 'nav' | 'footer' | 'hero';
  className?: string;
}

export function JetProLogo({variant = 'dark', size = 'nav', className = ''}: JetProLogoProps) {
  const dimensions =
    size === 'footer'
      ? 'h-24 sm:h-28 lg:h-32'
      : size === 'hero'
        ? 'h-24 sm:h-28'
        : 'h-14 sm:h-[70px] lg:h-[82px]';

  const shadowClass =
    variant === 'light'
      ? 'drop-shadow-[0_6px_18px_rgba(0,0,0,0.45)]'
      : 'drop-shadow-[0_4px_12px_rgba(48,58,70,0.22)]';

  return (
    <span className={`inline-flex items-center select-none shrink-0 ${className}`}>
      <img
        src="/assets/images/jetpro/jetpro-logo-original.png"
        alt="JetPro Epoxy & Painting LLC"
        referrerPolicy="no-referrer"
        className={`${dimensions} w-auto object-contain shrink-0 ${shadowClass}`}
      />
    </span>
  );
}
