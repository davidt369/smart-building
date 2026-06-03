import { BarChart3 } from "lucide-react";
import { getDeviceSignalChain } from "../lib/signals";
import { getInspectorSpec } from "../lib/deviceSummary";

export function SignalInspector({ device, embedded = false }) {
  const chain = getDeviceSignalChain(device);
  if (!chain) return null;

  const { rows, powerBudget: pb } = getInspectorSpec(chain, device);
  if (rows.length === 0 && !pb) return null;

  return (
    <div className={embedded ? "" : "mt-3 pt-3 border-t border-slate-800"}>
      <div className="text-xs font-semibold text-indigo-400 mb-2 uppercase tracking-wider inline-flex items-center gap-1.5">
        <BarChart3 className="w-3.5 h-3.5" /> Inspector de Señal
      </div>
      {rows.length > 0 && (
        <div className="space-y-1 text-[11px] text-slate-400">
          {rows.map((r) => (
            <Row key={r.label} label={r.label} value={r.value} />
          ))}
        </div>
      )}
      {pb && (
        <div className={rows.length > 0 ? "mt-2 pt-2 border-t border-slate-800/50" : ""}>
          <div className="text-[11px] font-semibold text-amber-400 mb-1">Presupuesto de potencia</div>
          <Row label="TX" value={`${pb.txDbm} dBm`} valueClass="text-emerald-400" />
          <Row label="Atenuación" value={`${pb.attenTotal} dB`} valueClass="text-amber-400" />
          <Row label="RX calc." value={`${pb.rxDbm} dBm`} valueClass="text-sky-400" />
          <Row
            label="Margen"
            value={`${pb.margin} dB`}
            valueClass={pb.margin > 5 ? "text-emerald-400" : "text-rose-400"}
          />
        </div>
      )}
    </div>
  );
}

function Row({ label, value, valueClass = "text-slate-300" }) {
  return (
    <div className="flex justify-between gap-3">
      <span>{label}</span>
      <span className={`${valueClass} text-right font-mono`}>{value}</span>
    </div>
  );
}
