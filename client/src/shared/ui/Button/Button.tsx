import type { ButtonHTMLAttributes } from 'react';

import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { type VariantProps } from 'class-variance-authority';

import { buttonVariants } from './button.styles';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof buttonVariants>;

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return (
    <button
      className={twMerge(
        clsx(
          buttonVariants({
            variant,
            size,
          }),
          className,
        ),
      )}
      {...props}
    />
  );
}
