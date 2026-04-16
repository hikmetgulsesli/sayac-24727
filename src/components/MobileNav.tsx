export function MobileNav() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md px-6 py-3 flex justify-around items-center border-t border-slate-100">
      <button className="flex flex-col items-center space-y-1 text-indigo-700">
        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>home</span>
        <span className="text-[10px] font-bold">ANA SAYFA</span>
      </button>
      <button className="flex flex-col items-center space-y-1 text-slate-400">
        <span className="material-symbols-outlined">history</span>
        <span className="text-[10px] font-bold">GEÇMİŞ</span>
      </button>
      <button className="flex flex-col items-center space-y-1 text-slate-400">
        <span className="material-symbols-outlined">analytics</span>
        <span className="text-[10px] font-bold">VERİ</span>
      </button>
    </div>
  );
}
