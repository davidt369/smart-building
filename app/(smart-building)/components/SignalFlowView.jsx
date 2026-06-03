"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import {
  Shuffle,
  Flame,
  Thermometer,
  DoorOpen,
  Zap,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  RotateCcw,
  ChevronRight,
  Radio,
  Globe,
  Antenna,
  Circle,
  Laptop,
  BarChart3,
} from "lucide-react";
import { FLOW_SCENARIOS } from "../data/flowScenarios";
import { signalBadgeCls, signalBadgeText } from "../lib/utils";
import { OscilloscopePanel } from "./OscilloscopePanel";
import { SignalInspector } from "./SignalInspector";

const ICONS = {
  flame: Flame,
  globe: Globe,
  antenna: Antenna,
  shuffle: Shuffle,
  circle: Circle,
  laptop: Laptop,
  chart: BarChart3,
  thermometer: Thermometer,
  door: DoorOpen,
  zap: Zap,
};

const SCENARIO_TABS = [
  { key: "smoke", label: "Humo 401", icon: Flame, color: "rose" },
  { key: "temp", label: "Temp 601", icon: Thermometer, color: "emerald" },
  { key: "door", label: "Puerta 301", icon: DoorOpen, color: "amber" },
  { key: "power", label: "Consumo 501", icon: Zap, color: "sky" },
];

const STATUS_STYLES = {
  critical: "border-rose-500/60 bg-rose-500/10 shadow-[0_0_24px_rgba(244,63,94,0.15)]",
  warning: "border-amber-500/50 bg-amber-500/10",
  alert: "border-indigo-500/50 bg-indigo-500/15",
  normal: "border-slate-700 bg-slate-800/30",
};

const TAB_ACTIVE = {
  rose: "bg-rose-500/20 text-rose-200 border-rose-500/40",
  emerald: "bg-emerald-500/20 text-emerald-200 border-emerald-500/40",
  amber: "bg-amber-500/20 text-amber-200 border-amber-500/40",
  sky: "bg-sky-500/20 text-sky-200 border-sky-500/40",
};

export function SignalFlowView({ faseOnda }) {
  const [scenarioKey, setScenarioKey] = useState("smoke");
  const [activeStep, setActiveStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  const scenario = FLOW_SCENARIOS[scenarioKey];
  const nodes = scenario?.nodes || [];
  const totalSteps = nodes.length;
  const safeStep = totalSteps > 0 ? Math.min(activeStep, totalSteps - 1) : 0;

  const resetPlayback = useCallback(() => {
    setActiveStep(0);
    setPlaying(false);
  }, []);

  useEffect(() => {
    resetPlayback();
  }, [scenarioKey, resetPlayback]);

  useEffect(() => {
    if (totalSteps === 0) return;
    if (!playing) return;
    const id = setInterval(() => {
      setActiveStep((s) => {
        if (s >= totalSteps - 1) {
          setPlaying(false);
          return s;
        }
        return s + 1;
      });
    }, 1400);
    return () => clearInterval(id);
  }, [playing, totalSteps]);

  const activeNode = nodes[safeStep];
  const waveDevice = activeNode?.waveDevice || null;

  const cumulativeLatency = useMemo(() => {
    return nodes.slice(0, safeStep + 1).reduce((sum, n) => sum + (n.latencyMs || 0), 0);
  }, [nodes, safeStep]);

  return (
    <div className="space-y-6">
      <header className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 flex items-center justify-center">
            <Shuffle className="w-6 h-6 text-indigo-400" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">Flujo de señal</h1>
            <p className="text-slate-400 text-sm mt-1 max-w-xl">
              Recorre el camino del dato salto a salto. En cada paso verás la forma de onda en ese medio.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {SCENARIO_TABS.map((t) => {
            const Icon = t.icon;
            const on = scenarioKey === t.key;
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => setScenarioKey(t.key)}
                className={`px-3 py-2 rounded-xl text-sm font-medium border flex items-center gap-1.5 transition-all ${
                  on ? TAB_ACTIVE[t.color] : "bg-slate-800 text-slate-400 border-slate-700 hover:text-slate-200"
                }`}
              >
                <Icon className="w-4 h-4" />
                {t.label}
              </button>
            );
          })}
        </div>
      </header>

      <div className="bg-gradient-to-br from-slate-900/90 to-indigo-950/30 border border-slate-700/50 rounded-2xl p-5 lg:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div>
            <span
              className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${
                scenario?.eventColor === "rose"
                  ? "bg-rose-500/10 text-rose-300 border-rose-500/30"
                  : scenario?.eventColor === "amber"
                    ? "bg-amber-500/10 text-amber-300 border-amber-500/30"
                    : scenario?.eventColor === "sky"
                      ? "bg-sky-500/10 text-sky-300 border-sky-500/30"
                      : "bg-emerald-500/10 text-emerald-300 border-emerald-500/30"
              }`}
            >
              {scenario?.eventLabel || ''}
            </span>
            <h2 className="text-lg font-bold text-white mt-2">{scenario?.title || ''}</h2>
            <p className="text-sm text-slate-400">{scenario?.subtitle || ''}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={resetPlayback}
              className="p-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-400 hover:text-white"
              title="Reiniciar"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setActiveStep((s) => Math.max(0, s - 1))}
              disabled={activeStep === 0}
              className="p-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-400 hover:text-white disabled:opacity-40"
            >
              <SkipBack className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium flex items-center gap-2"
            >
              {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {playing ? "Pausar" : "Reproducir ruta"}
            </button>
            <button
              type="button"
              onClick={() => setActiveStep((s) => Math.min(totalSteps - 1, s + 1))}
              disabled={activeStep >= totalSteps - 1}
              className="p-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-400 hover:text-white disabled:opacity-40"
            >
              <SkipForward className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="mb-2 flex justify-between text-xs text-slate-500">
          <span>
            Paso {safeStep + 1} de {totalSteps}: <strong className="text-slate-300">{activeNode?.name || ''}</strong>
          </span>
          <span>Latencia acumulada: ~{cumulativeLatency} ms</span>
        </div>
        <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden mb-6">
          <div
            className="h-full bg-indigo-500 transition-all duration-500"
            style={{ width: totalSteps > 0 ? `${((safeStep + 1) / totalSteps) * 100}%` : '0%' }}
          />
        </div>

        <div className="hidden lg:flex items-stretch gap-1 overflow-x-auto pb-2">
          {nodes.map((node, i) => {
            const Icon = ICONS[node.icon] || Radio;
            const isActive = i === activeStep;
            const isPast = i < activeStep;
            return (
              <div key={node.name} className="flex items-center shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setActiveStep(i);
                    setPlaying(false);
                  }}
                  className={`rounded-xl p-3 min-w-[130px] text-left border transition-all ${
                    isActive ? STATUS_STYLES[node.status] + " scale-105 z-10" : isPast ? "border-indigo-500/30 bg-indigo-500/5 opacity-80" : STATUS_STYLES.normal + " opacity-60 hover:opacity-100"
                  }`}
                >
                  <Icon className={`w-5 h-5 mb-2 ${isActive ? "text-indigo-300" : "text-slate-500"}`} />
                  <div className="font-semibold text-white text-xs">{node.name}</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">{node.role}</div>
                  <span className={`inline-block mt-2 text-[9px] px-1.5 py-0.5 rounded ${signalBadgeCls(node.protoKey)}`}>
                    {signalBadgeText(node.protoKey)}
                  </span>
                </button>
                {scenario && i < scenario.arrows?.length && (
                  <div className="flex flex-col items-center px-1 min-w-[72px]">
                    <ChevronRight className={`w-4 h-4 ${isPast || isActive ? "text-indigo-400" : "text-slate-600"}`} />
                    <span className="text-[9px] text-slate-500 text-center leading-tight mt-0.5">
                      {scenario.arrows[i]?.label || ''}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="lg:hidden space-y-2">
          {nodes.map((node, i) => {
            const Icon = ICONS[node.icon] || Radio;
            const isActive = i === activeStep;
            return (
              <button
                key={node.name}
                type="button"
                onClick={() => {
                  setActiveStep(i);
                  setPlaying(false);
                }}
                className={`w-full flex items-center gap-3 p-3 rounded-xl border text-left ${
                  isActive ? STATUS_STYLES[node.status] : "border-slate-800 bg-slate-900/50"
                }`}
              >
                <span className="text-xs font-mono text-slate-500 w-5">{i + 1}</span>
                <Icon className="w-5 h-5 text-slate-400 shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-white text-sm">{node.name}</div>
                  <div className="text-xs text-slate-500 truncate">{node.protocol}</div>
                </div>
                {isActive && <span className="text-[10px] text-indigo-400 font-semibold">ACTIVO</span>}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 space-y-4">
          <div className="bg-slate-900/50 border border-indigo-500/20 rounded-2xl p-5">
            <h3 className="text-sm font-semibold text-indigo-300 mb-1">Señal en este salto</h3>
            <p className="text-xs text-slate-400 mb-4">
              {activeNode?.role || ''} · {activeNode?.protocol || ''} · {activeNode?.meta || ''}
            </p>
            <OscilloscopePanel device={waveDevice} faseOnda={faseOnda} compact />
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-slate-900/50 border border-slate-700/50 rounded-2xl p-5">
            <h3 className="font-semibold text-white text-sm mb-3">Resumen del evento</h3>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-slate-500">Saltos</dt>
                <dd className="text-white font-mono">{nodes.length - 1}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Latencia total</dt>
                <dd className="text-indigo-300 font-mono">{scenario?.payload?.latency_ms || 0} ms</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Tipo</dt>
                <dd className="text-emerald-400">Digital</dd>
              </div>
            </dl>
          </div>

          {waveDevice && (
            <div className="bg-slate-900/50 border border-slate-700/50 rounded-2xl p-4">
              <SignalInspector device={waveDevice} embedded />
            </div>
          )}

          {scenario?.payload && (
            <div className="bg-slate-900/50 border border-slate-700/50 rounded-2xl p-4">
              <h3 className="font-semibold text-white text-sm mb-2">Dato transmitido</h3>
              <p className="text-xs text-slate-300 font-mono leading-relaxed">
                {[
                  scenario.payload.event,
                  scenario.payload.id,
                  scenario.payload.temperature != null ? `${scenario.payload.temperature}°C` : null,
                  scenario.payload.watts != null ? `${scenario.payload.watts} W` : null,
                ]
                  .filter(Boolean)
                  .join(" · ") || "Evento digital"}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

