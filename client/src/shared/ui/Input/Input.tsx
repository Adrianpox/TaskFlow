import type { InputHTMLAttributes } from 'react';

import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

import { inputVariants } from './input.styles';

type InputProps = InputHTMLAttributes<HTMLInputElement>;

export function Input({ className, ...props }: InputProps) {
  return <input className={twMerge(clsx(inputVariants(), className))} {...props} />;
}
