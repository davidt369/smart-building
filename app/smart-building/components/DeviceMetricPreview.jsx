import { getDevicePreviewMetrics } from "../lib/deviceSummary";

/** Vista compacta: hasta 2 métricas en la tarjeta cerrada. */
export function DeviceMetricPreview({ device }) {
  const metrics = getDevicePreviewMetrics(device);
  if (metrics.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-400">
      {metrics.map((m) => (
        <span key={m.label}>
          <span className="text-slate-500">{m.label}: </span>
          <span className="text-slate-200 font-mono">{m.value}</span>
        </span>
      ))}
    </div>
  );
}
