import { Cpu, Check, AlertTriangle } from "lucide-react";
import { SIMULATION_TESTS, MONITORING_EQUIV } from "../lib/signals";

export function SimulationView() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <Cpu className="w-7 h-7 text-violet-400" /> Simulación (Packet Tracer / Wireshark)
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          Resultados de pruebas del diseño — Cap. 7.6 del proyecto
        </p>
      </div>

      <div className="bg-[#0f172a]/85 border border-slate-700/50 rounded-2xl p-6 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-slate-400 border-b border-slate-700">
              <th className="text-left py-2">Prueba</th>
              <th className="text-left py-2">Herramienta</th>
              <th className="text-left py-2">Esperado</th>
              <th className="text-left py-2">Medido</th>
              <th className="text-left py-2">Estado</th>
            </tr>
          </thead>
          <tbody>
            {SIMULATION_TESTS.map((t) => (
              <tr key={t.test} className="border-b border-slate-800 text-slate-300">
                <td className="py-3">{t.test}</td>
                <td className="py-3 text-slate-400">{t.tool}</td>
                <td className="py-3 font-mono text-xs">{t.expected}</td>
                <td className="py-3 font-mono text-xs text-sky-300">{t.measured}</td>
                <td className="py-3">
                  <StatusBadge status={t.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-[#0f172a]/85 border border-slate-700/50 rounded-2xl p-6">
        <h3 className="font-semibold text-white mb-4">Equivalencia con herramientas de monitoreo (Cap. 3.6.3)</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {MONITORING_EQUIV.map((m) => (
            <div key={m.doc} className="flex gap-3 p-3 rounded-lg bg-slate-800/30 border border-slate-700/40">
              <span className="font-bold text-indigo-400 w-20 shrink-0">{m.doc}</span>
              <div>
                <div className="text-xs text-slate-500">{m.role}</div>
                <div className="text-sm text-slate-300">{m.here}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const ok = status === "APROBADO";
  const Icon = ok ? Check : AlertTriangle;
  return (
    <span
      className={`inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full ${
        ok ? "bg-emerald-500/10 text-emerald-400" : "bg-amber-500/10 text-amber-400"
      }`}
    >
      <Icon className="w-3 h-3" /> {status}
    </span>
  );
}
