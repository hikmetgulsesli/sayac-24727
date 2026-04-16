import { ButtonHTMLAttributes, forwardRef } from 'react';

interface ResetButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {}

export const ResetButton = forwardRef<HTMLButtonElement, ResetButtonProps>(
  ({ className = '', ...rest }, ref) => {
    return (
      <button
        ref={ref}
        className={[
          'group flex items-center space-x-2 px-8 py-3 rounded-full',
          'hover:bg-surface-container-low transition-colors active:scale-95',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
          'cursor-pointer',
          className,
        ].join(' ')}
        aria-label="Sayacı sıfırla"
        {...rest}
      >
        <span className="material-symbols-outlined text-slate-400 group-hover:rotate-180 transition-transform duration-500">
          refresh
        </span>
        <span className="font-sans text-[10px] font-semibold tracking-widest uppercase text-slate-500">
          SIFIRLA
        </span>
      </button>
    );
  },
);

ResetButton.displayName = 'ResetButton';
