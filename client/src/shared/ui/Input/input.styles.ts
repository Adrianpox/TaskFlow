import { cva } from 'class-variance-authority';

export const inputVariants = cva(
  [
    'flex',
    'h-10',
    'w-full',
    'rounded-md',
    'border',
    'border-slate-300',
    'bg-white',
    'px-3',
    'py-2',
    'text-sm',
    'transition-colors',
    'placeholder:text-slate-400',
    'focus:border-slate-900',
    'focus:outline-none',
    'disabled:cursor-not-allowed',
    'disabled:opacity-50',
  ].join(' '),
);
