export function Footer() {
  return (
    <footer className="bg-transparent py-8">
      <div className="flex flex-col items-center justify-center space-y-2 w-full">
        <div className="flex space-x-6 mb-2">
          <a className="font-sans text-[10px] font-medium tracking-widest uppercase text-slate-400 dark:text-slate-500 hover:text-indigo-500 transition-colors" href="#">
            Kullanım
          </a>
          <a className="font-sans text-[10px] font-medium tracking-widest uppercase text-slate-400 dark:text-slate-500 hover:text-indigo-500 transition-colors" href="#">
            Gizlilik
          </a>
        </div>
        <div className="font-sans text-[10px] font-medium tracking-widest uppercase text-slate-400 opacity-80">
          © 2024 KINETIC SOFTNESS V1.0.0
        </div>
      </div>
    </footer>
  );
}
