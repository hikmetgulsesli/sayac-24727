import { useCounter } from '../hooks/useCounter';

export function Counter() {
  const { value, increment, decrement, reset } = useCounter();

  const displayValue = String(value).padStart(3, '0');

  return (
    <div className="relative w-full max-w-2xl">
      {/* Decorative background elements */}
      <div className="absolute -top-24 -left-24 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-secondary-container/20 rounded-full blur-3xl"></div>

      {/* Main Counter Card */}
      <div className="relative bg-surface-container-lowest p-8 md:p-16 rounded-xl tonal-shadow flex flex-col items-center justify-center overflow-hidden border border-outline-variant/10">
        {/* Label */}
        <div className="mb-8">
          <span className="font-sans text-[10px] font-bold tracking-[0.2em] uppercase text-primary/60 bg-primary/5 px-4 py-1 rounded-full">
            Canlı Sayaç
          </span>
        </div>

        {/* Central Counter Display */}
        <div className="relative mb-12 flex items-center justify-center">
          {/* Subtle ring background */}
          <div className="absolute inset-0 scale-150 opacity-5">
            <svg className="w-full h-full" viewBox="0 0 100 100">
              <circle cx="50" cy="50" fill="none" r="45" stroke="currentColor" strokeWidth="2"></circle>
            </svg>
          </div>
          <div className="font-mono text-8xl md:text-[10rem] font-extrabold text-primary tracking-tighter leading-none select-none">
            {displayValue}
          </div>
        </div>

        {/* Action Controls Cluster */}
        <div className="w-full max-w-md flex flex-col gap-6">
          {/* Main Increment/Decrement Row */}
          <div className="flex gap-4 w-full">
            <button
              onClick={decrement}
              className="flex-1 group relative bg-surface-container-high hover:bg-surface-container-highest transition-all duration-300 rounded-lg p-6 flex flex-col items-center justify-center active:scale-95"
            >
              <div className="text-secondary font-headline font-extrabold text-2xl group-hover:scale-110 transition-transform">-1</div>
              <span className="font-sans text-[10px] font-medium tracking-widest uppercase mt-2 text-secondary/70">AZALT</span>
            </button>
            <button
              onClick={increment}
              className="flex-1 group relative bg-primary hover:bg-primary-dim transition-all duration-300 rounded-lg p-6 flex flex-col items-center justify-center active:scale-95 shadow-lg shadow-primary/20"
            >
              <div className="text-on-primary font-headline font-extrabold text-2xl group-hover:scale-110 transition-transform">+1</div>
              <span className="font-sans text-[10px] font-medium tracking-widest uppercase mt-2 text-on-primary/80">ARTIR</span>
            </button>
          </div>

          {/* Reset Action */}
          <div className="flex justify-center">
            <button
              onClick={reset}
              className="group flex items-center space-x-2 px-8 py-3 rounded-full hover:bg-surface-container-low transition-colors active:scale-95"
            >
              <span className="material-symbols-outlined text-slate-400 group-hover:rotate-180 transition-transform duration-500">refresh</span>
              <span className="font-sans text-[10px] font-semibold tracking-widest uppercase text-slate-500">SIFIRLA</span>
            </button>
          </div>
        </div>
      </div>

      {/* Info Cards */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2 bg-surface-container p-6 rounded-lg flex items-center justify-between border border-white/50">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-full bg-white/50 flex items-center justify-center">
              <span className="material-symbols-outlined text-primary">trending_up</span>
            </div>
            <div>
              <div className="font-headline font-bold text-sm">Günlük Hedef</div>
              <div className="text-xs text-slate-500">100 birim hedefine ulaşıldı</div>
            </div>
          </div>
          <div className="h-1.5 w-24 bg-white/50 rounded-full overflow-hidden">
            <div className="h-full bg-primary w-[42%]"></div>
          </div>
        </div>
        <div className="bg-secondary-container/10 p-6 rounded-lg flex flex-col justify-center border border-secondary-container/20">
          <div className="font-sans text-[9px] font-bold tracking-widest uppercase text-secondary/60 mb-1">SON İŞLEM</div>
          <div className="font-mono font-bold text-lg text-secondary">+1 ARTIRILDI</div>
        </div>
      </div>
    </div>
  );
}
