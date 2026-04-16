import { ButtonHTMLAttributes, forwardRef } from 'react';

type CounterButtonVariant = 'increment' | 'decrement';

interface CounterButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  variant: CounterButtonVariant;
}

const CONFIG: Record<CounterButtonVariant, {
  label: string;
  sign: string;
  containerClass: string;
  textClass: string;
  subtextClass: string;
  shadowClass: string;
}> = {
  increment: {
    label: 'ARTIR',
    sign: '+1',
    containerClass:
      'bg-primary hover:bg-primary-dim',
    textClass: 'text-on-primary',
    subtextClass: 'text-on-primary/80',
    shadowClass: 'shadow-lg shadow-primary/20',
  },
  decrement: {
    label: 'AZALT',
    sign: '-1',
    containerClass:
      'bg-surface-container-high hover:bg-surface-container-highest',
    textClass: 'text-secondary',
    subtextClass: 'text-secondary/70',
    shadowClass: '',
  },
};

export const CounterButton = forwardRef<HTMLButtonElement, CounterButtonProps>(
  ({ variant, className = '', ...rest }, ref) => {
    const cfg = CONFIG[variant];

    return (
      <button
        ref={ref}
        className={[
          'flex-1 group relative',
          cfg.containerClass,
          'transition-all duration-300 rounded-lg p-6',
          'flex flex-col items-center justify-center',
          'active:scale-95',
          cfg.shadowClass,
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
          'cursor-pointer',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        aria-label={variant === 'increment' ? 'Artır' : 'Azalt'}
        {...rest}
      >
        <div
          className={[
            'font-headline font-extrabold text-2xl',
            'group-hover:scale-110 transition-transform',
            cfg.textClass,
          ].join(' ')}
        >
          {cfg.sign}
        </div>
        <span
          className={[
            'font-sans text-[10px] font-medium tracking-widest uppercase mt-2',
            cfg.subtextClass,
          ].join(' ')}
        >
          {cfg.label}
        </span>
      </button>
    );
  },
);

CounterButton.displayName = 'CounterButton';
