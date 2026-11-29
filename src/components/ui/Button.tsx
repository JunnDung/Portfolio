import { ArrowUpRight, ArrowRight, Play } from 'lucide-react';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'brand' | 'dark' | 'light' | 'outline' | 'outlineDark';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: () => void;
  icon?: 'arrow' | 'external' | 'play' | 'none';
  href?: string;
  type?: 'button' | 'submit' | 'reset';
}

export function Button({
  children,
  variant = 'brand',
  size = 'md',
  className = '',
  onClick,
  icon = 'none',
  href,
  type = 'button',
}: ButtonProps) {
  const baseStyles =
    'kp-shine group inline-flex items-center justify-center gap-2.5 font-mono uppercase tracking-[-0.01em] font-medium cursor-pointer rounded-[2px] select-none';

  const variants = {
    brand: 'bg-brand text-white hover:bg-brandDeep',
    dark: 'bg-ink text-white hover:bg-brand',
    light: 'bg-white text-ink hover:bg-brand hover:text-white',
    outline: 'bg-transparent text-ink border border-ink/25 hover:border-brand hover:text-brand',
    outlineDark:
      'bg-transparent text-inkLight border border-white/25 hover:border-brand hover:bg-brand hover:text-white',
  };

  const sizes = {
    sm: 'px-3.5 py-2 text-[11px]',
    md: 'px-5 py-3 text-xs',
    lg: 'px-6 py-3.5 text-xs md:text-[13px]',
  };

  const renderIcon = () => {
    if (icon === 'none') return null;
    if (icon === 'play') {
      return <Play className="w-3 h-3 fill-current" aria-hidden="true" />;
    }
    const IconComp = icon === 'external' ? ArrowUpRight : ArrowRight;
    return (
      <IconComp
        aria-hidden="true"
        className="w-3.5 h-3.5 transition-transform duration-300 ease-editorial group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    );
  };

  const content = (
    <>
      <span>{children}</span>
      {renderIcon()}
    </>
  );

  if (href) {
    const isExternal = href.startsWith('http') || href.startsWith('//');
    return (
      <a
        href={href}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {content}
    </button>
  );
}
