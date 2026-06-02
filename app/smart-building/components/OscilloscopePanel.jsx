"use client";

import { useMemo } from "react";
import { Wifi, Plug, Radio, Waves } from "lucide-react";
import { getWavePaths } from "../lib/waveforms";
import { SIGNAL_SCENARIOS } from "../lib/signalScenarios";

const GRID_STYLE = {
  backgroundImage:
    "linear-gradient(#334155 1px, transparent 1px), linear-gradient(90deg, #334155 1px, transparent 1px)",
  backgroundSize: "20px 20px",
};

const COLOR_BTN = {
  emerald: "border-emerald-500/50 bg-emerald-500/15 text-emerald-300",
  amber: "border-amber-500/50 bg-amber-500/15 text-amber-300",
  rose: "border-rose-500/50 bg-rose-500/15 text-rose-300",
  violet: "border-violet-500/50 bg-violet-500/15 text-violet-300",
  cyan: "border-cyan-500/50 bg-cyan-500/15 text-cyan-300",
  sky: "border-sky-500/50 bg-sky-500/15 text-sky-300",
  yellow: "border-yellow-500/50 bg-yellow-500/15 text-yellow-300",
  lime: "border-lime-500/50 bg-lime-500/15 text-lime-300",
  orange: "border-orange-500/50 bg-orange-500/15 text-orange-300",
};

const GROUP_ORDER = ["Inalámbrico", "Alámbrico", "Analógica", "Atenuación y pérdida"];

function WaveCard({ title, badge, desc, path, color, icon: Icon, active }) {
  return (
    <div
      className={`bg-[#0e121e] border rounded-2xl overflow-hidden flex flex-col transition-all ${
        active ? "ring-2 ring-indigo-500/40 border-indigo-500/30" : "border-slate-800"
      }`}
    >
      <div className="p-4 border-b border-slate-800 bg-slate-900/40 flex justify-between items-center gap-2">
        <h3 className="font-bold flex items-center gap-2 text-sm" style={{ color }}>
          <Icon className="w-4 h-4 shrink-0" /> {title}
        </h3>
        <span className="text-[10px] bg-slate-800 border border-slate-700 text-slate-300 px-2 py-0.5 rounded font-mono shrink-0">
          {badge}
        </span>
      </div>
      <div className="p-4 flex-1 flex flex-col">
        <div className="h-44 bg-[#090c15] rounded-xl border border-slate-800 relative overflow-hidden mb-3 shadow-inner">
          <div className="absolute inset-0 opacity-20" style={GRID_STYLE} />
          <div className="absolute left-2 top-2 text-[9px] text-slate-600 font-mono z-10">CH1</div>
          <svg className="w-full h-full absolute inset-0" viewBox="0 0 400 100" preserveAspectRatio="none">
            <path
              d={path}
              fill="none"
              stroke={color}
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
              style={{ filter: `drop-shadow(0 0 6px ${color})` }}
            />
          </svg>
        </div>
        <p className="text-xs text-slate-400 leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}

export function OscilloscopePanel({
  device,
  faseOnda,
  activeScenarioId,
  onScenarioSelect,
  onClearDevice,
  compact = false,
}) {
  const waves = useMemo(() => getWavePaths(device, faseOnda), [device, faseOnda]);

  const groups = useMemo(() => {
    const g = {};
    SIGNAL_SCENARIOS.forEach((s) => {
      if (!g[s.group]) g[s.group] = [];
      g[s.group].push(s);
    });
    const ordered = {};
    GROUP_ORDER.forEach((key) => {
      if (g[key]) ordered[key] = g[key];
    });
    Object.keys(g).forEach((key) => {
      if (!ordered[key]) ordered[key] = g[key];
    });
    return ordered;
  }, []);

  const sourceLabel = device
    ? `Dispositivo: ${device.name}`
    : activeScenarioId
      ? getScenarioLabel(activeScenarioId)
      : "Elige un escenario de demostración";

  return (
    <div className={compact ? "space-y-4" : "space-y-5 mt-6"}>
      {!compact && (
        <div className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-4">
          <div className="flex items-start gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center shrink-0">
              <Waves className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
              <h3 className="font-semibold text-white text-sm">Laboratorio de formas de onda</h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Compara medios analógicos y digitales; usa «Atenuación y pérdida» para ver debilitamiento por
                distancia, cable, ruido o fallos.
              </p>
              <p className="text-xs text-indigo-300 mt-2 font-medium">{sourceLabel}</p>
            </div>
          </div>

          {Object.entries(groups).map(([group, items]) => (
            <div key={group} className="mb-3 last:mb-0">
              <div className="text-[10px] uppercase tracking-wider text-slate-500 mb-2">{group}</div>
              <div className="flex flex-wrap gap-2">
                {items.map((s) => {
                  const active = activeScenarioId === s.id && !device;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        onClearDevice?.();
                        onScenarioSelect?.(s.id);
                      }}
                      title={s.hint}
                      className={`px-3 py-2 rounded-lg text-xs font-medium border transition-all ${
                        active
                          ? COLOR_BTN[s.color] + " ring-1 ring-white/20"
                          : "bg-slate-800/80 text-slate-400 border-slate-700 hover:border-slate-500 hover:text-slate-200"
                      }`}
                    >
                      {s.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          {device && (
            <button
              type="button"
              onClick={() => onScenarioSelect?.(null)}
              className="mt-3 text-xs text-slate-500 hover:text-indigo-400 underline"
            >
              Volver a escenarios de demostración
            </button>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <WaveCard
          title={waves.rfTitle}
          badge={waves.rfBadge}
          desc={waves.rfDesc}
          path={waves.rf}
          color={waves.rfColor}
          icon={Wifi}
          active={!!device || !!activeScenarioId}
        />
        <WaveCard
          title={waves.logicTitle}
          badge={waves.logicBadge}
          desc={waves.logicDesc}
          path={waves.logic}
          color={waves.logicColor}
          icon={Plug}
          active={!!device || !!activeScenarioId}
        />
      </div>
    </div>
  );
}

function getScenarioLabel(id) {
  return SIGNAL_SCENARIOS.find((s) => s.id === id)?.label || id;
}
