export function NavItem({ icon: Icon, label, isActive, onClick, badge }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all cursor-pointer ${
        isActive
          ? "bg-indigo-600/20 text-indigo-300 border border-indigo-500/30"
          : "text-slate-400 hover:bg-slate-800 hover:text-slate-200 border border-transparent"
      }`}
    >
      <Icon className="w-5 h-5" />
      <span>{label}</span>
      {badge > 0 && (
        <span className="ml-auto bg-rose-500 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">{badge}</span>
      )}
    </button>
  );
}
