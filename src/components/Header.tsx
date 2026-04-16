export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#f5f7f9] dark:bg-slate-950">
      <div className="flex justify-between items-center px-6 py-4 w-full max-w-7xl mx-auto">
        <div className="text-xl font-black text-indigo-600 dark:text-indigo-400 tracking-tighter">
          SAYACIM
        </div>
        <nav className="hidden md:flex items-center space-x-8">
          <a className="text-indigo-700 dark:text-indigo-300 font-semibold transition-colors duration-300" href="#">
            Giriş
          </a>
          <a className="text-slate-500 dark:text-slate-400 hover:bg-slate-200/50 dark:hover:bg-slate-800/50 transition-colors duration-300 px-3 py-1 rounded-md" href="#">
            Geçmiş
          </a>
          <a className="text-slate-500 dark:text-slate-400 hover:bg-slate-200/50 dark:hover:bg-slate-800/50 transition-colors duration-300 px-3 py-1 rounded-md" href="#">
            İstatistikler
          </a>
        </nav>
        <div className="flex items-center space-x-2">
          <button className="p-2 text-slate-500 hover:bg-slate-200/50 rounded-full transition-all active:scale-95">
            <span className="material-symbols-outlined">info</span>
          </button>
          <button className="p-2 text-slate-500 hover:bg-slate-200/50 rounded-full transition-all active:scale-95">
            <span className="material-symbols-outlined">settings</span>
          </button>
        </div>
      </div>
    </header>
  );
}
