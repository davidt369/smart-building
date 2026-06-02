import { Network, Router, Shield, Globe } from "lucide-react";
import { IP_PLAN, VLANS } from "../lib/signals";
import { buildingData } from "../data/building";

export function NetworkView() {
  const isp = buildingData.internet;
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <Network className="w-7 h-7 text-indigo-400" /> Red y Arquitectura
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          Topología, direccionamiento IP, VLANs y medios de transmisión — {buildingData.location}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[#0f172a]/85 border border-slate-700/50 rounded-2xl p-6">
          <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
            <Router className="w-5 h-5 text-sky-400" /> Topología jerárquica
          </h3>
          <div className="font-mono text-xs text-slate-300 space-y-2 bg-slate-950/50 p-4 rounded-xl border border-slate-800">
            <div>ENTEL GPON 1 Gbps</div>
            <div className="pl-4">└─ ONT / Router 192.168.100.1</div>
            <div className="pl-8">└─ Firewall + Core Switch 10G (fibra MM)</div>
            <div className="pl-12">├─ Switch Piso 1-6 (fibra uplink)</div>
            <div className="pl-16">│  ├─ AP Wi-Fi / Gateway Zigbee</div>
            <div className="pl-16">│  └─ Cámaras, sensores (VLAN 20/30)</div>
            <div className="pl-12">└─ Servidor monitoreo (Raspberry Pi 4)</div>
          </div>
        </div>

        <div className="bg-[#0f172a]/85 border border-slate-700/50 rounded-2xl p-6">
          <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
            <Globe className="w-5 h-5 text-emerald-400" /> Enlace WAN
          </h3>
          <div className="space-y-2 text-sm text-slate-300">
            <p><span className="text-slate-500">Proveedor:</span> {isp.provider}</p>
            <p><span className="text-slate-500">Tecnología:</span> {isp.technology}</p>
            <p><span className="text-slate-500">Velocidad:</span> {isp.speed_down}/{isp.speed_up} Mbps simétrico</p>
            <p><span className="text-slate-500">Backbone interno:</span> Fibra óptica vertical 10 Gbps</p>
          </div>
        </div>
      </div>

      <div className="bg-[#0f172a]/85 border border-slate-700/50 rounded-2xl p-6">
        <h3 className="font-semibold text-white mb-4">Direccionamiento IP — {IP_PLAN.subnet}</h3>
        <p className="text-xs text-slate-500 mb-4">Gateway: {IP_PLAN.gateway}</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-slate-400 border-b border-slate-700">
                <th className="text-left py-2">Segmento</th>
                <th className="text-left py-2">Rango</th>
                <th className="text-left py-2">Uso</th>
              </tr>
            </thead>
            <tbody className="text-slate-300">
              {IP_PLAN.ranges.map((r) => (
                <tr key={r.name} className="border-b border-slate-800">
                  <td className="py-2 font-medium">{r.name}</td>
                  <td className="py-2 font-mono text-indigo-300">192.168.100{r.range}</td>
                  <td className="py-2 text-slate-400">{r.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {VLANS.map((v) => (
          <div key={v.id} className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-4">
            <div className="text-xs text-slate-500">VLAN {v.id}</div>
            <div className="font-bold text-white">{v.name}</div>
            <div className="text-xs text-slate-400 mt-2">{v.devices}</div>
          </div>
        ))}
      </div>

      <div className="bg-[#0f172a]/85 border border-slate-700/50 rounded-2xl p-6">
        <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
          <Shield className="w-5 h-5 text-rose-400" /> Seguridad de red
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <Stat label="WPA3" value="Activo en APs" ok />
          <Stat label="Firewall" value="142 reglas" ok />
          <Stat label="TLS" value="MQTT + WebSocket" ok />
          <Stat label="Procesamiento" value="Local (Pi 4)" ok />
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value, ok }) {
  return (
    <div className="bg-slate-900/50 rounded-lg p-3">
      <div className="text-xs text-slate-500">{label}</div>
      <div className={`font-semibold mt-1 ${ok ? "text-emerald-400" : "text-amber-400"}`}>{value}</div>
    </div>
  );
}
