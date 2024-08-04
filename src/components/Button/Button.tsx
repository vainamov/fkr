import clsx from 'clsx';
import { forwardRef } from 'react';
import styles from './Button.module.scss';
import { ButtonProps } from './types';

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      className,
      onClick,
      size = 'medium',
      type = 'button',
      variant = 'default',
      ...props
    },
    ref
  ) => {
    return (
      <button
        {...props}
        className={clsx(styles.base, className)}
        mmh-size={size}
        mmh-variant={variant}
        onClick={onClick}
        ref={ref}
        type={type}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
