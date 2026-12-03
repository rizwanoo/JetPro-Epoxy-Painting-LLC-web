import {ArrowRight} from 'lucide-react';

interface BorderlessCTAProps {
  label: string;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  tone?: 'cobalt' | 'light' | 'slate' | 'champagne';
  size?: 'sm' | 'md' | 'lg';
  type?: 'button' | 'submit';
  disabled?: boolean;
  className?: string;
}

export function BorderlessCTA({
  label,
  onClick,
  href,
  target,
  rel,
  tone = 'cobalt',
  size = 'md',
  type = 'button',
  disabled = false,
  className = '',
}: BorderlessCTAProps) {
  const toneClass =
    tone === 'light'
      ? 'text-white hover:text-[#D4A44C]'
      : tone === 'champagne'
        ? 'text-[#D4A44C] hover:text-white'
        : tone === 'slate'
          ? 'text-[#303A46] hover:text-[#9E1B1B]'
          : 'text-[#9E1B1B] hover:text-[#303A46]';

  const sizeClass =
    size === 'lg'
      ? 'text-sm sm:text-[15px] py-2.5'
      : size === 'sm'
        ? 'text-xs py-1.5'
        : 'text-xs sm:text-[13px] py-2';

  const sharedClasses = `cta-borderless ${toneClass} ${sizeClass} focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E1B1B] disabled:opacity-50 disabled:cursor-not-allowed ${className}`;

  if (href) {
    return (
      <a href={href} target={target} rel={rel} onClick={onClick} className={sharedClasses}>
        <span>{label}</span>
        <ArrowRight className="w-4 h-4 cta-arrow shrink-0" aria-hidden="true" />
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={sharedClasses}>
      <span>{label}</span>
      <ArrowRight className="w-4 h-4 cta-arrow shrink-0" aria-hidden="true" />
    </button>
  );
}
