import { cva } from 'class-variance-authority';

export const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-md font-medium transition-colors disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary: 'bg-slate-900 text-white hover:bg-slate-800',

        secondary: 'border border-slate-300 bg-white hover:bg-slate-100',

        ghost: 'hover:bg-slate-100',
      },

      size: {
        sm: 'h-9 px-3 text-sm',

        md: 'h-10 px-4',

        lg: 'h-12 px-6 text-lg',
      },
    },

    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
);
