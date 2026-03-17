const Loader = () => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
    <div className="relative flex flex-col items-center gap-6">
      <span className="relative block w-20 h-20">
        <span className="absolute inset-0 rounded-full bg-tarunai-gold/20 animate-ping"></span>
        <span className="absolute inset-0 rounded-full border-4 border-white/5 border-t-4 border-tarunai-gold animate-spin"></span>
      </span>
      <p className="text-[11px] tracking-[0.5em] uppercase text-white/60">Crafting your royal experience</p>
    </div>
  </div>
);

export default Loader;
