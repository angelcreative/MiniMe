import React from 'react';
import { play } from '../services/sound';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean;
  variant?: Variant;
  size?: Size;
}

const VARIANTS: Record<Variant, string> = {
  primary: 'mm-btn',
  secondary: 'mm-btn mm-btn--pink',
  ghost: 'mm-link',
};

const SIZES: Record<Size, string> = {
  md: 'mm-btn--small',
  lg: '',
};

export const Spinner: React.FC<{ className?: string }> = ({ className = '' }) => (
  <span
    aria-hidden
    className={`inline-block w-4 h-4 rounded-full border-2 border-current border-r-transparent spin ${className}`}
  />
);

export const Button: React.FC<ButtonProps> = ({
  children,
  isLoading,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled,
  type = 'button',
  onClick,
  ...props
}) => (
  <button
    type={type}
    disabled={disabled || isLoading}
    aria-busy={isLoading || undefined}
    className={`${VARIANTS[variant]} ${variant === 'ghost' ? '' : SIZES[size]} ${className}`}
    {...props}
    onClick={(e) => {
      play('tap', { emphasis: variant === 'primary' ? 'normal' : 'subtle' });
      onClick?.(e);
    }}
  >
    {isLoading && <Spinner />}
    {children}
  </button>
);
