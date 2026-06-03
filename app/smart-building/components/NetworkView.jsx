import { Network, Router, Shield, Globe, Server, Monitor, Cpu, Radio, Camera, ArrowRight, ArrowDown, Wifi, Database } from "lucide-react";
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

      <div className="bg-[#0f172a]/85 border border-slate-700/50 rounded-2xl p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-32 bg-indigo-500/10 blur-[100px] rounded-full pointer-events-none"></div>
        <h3 className="font-semibold text-white mb-6 flex items-center gap-2">
          <Router className="w-5 h-5 text-sky-400" /> Arquitectura de Topología y Flujo de Datos
        </h3>
        
        {/* Visual Topology Diagram */}
        <div className="flex flex-col lg:flex-row gap-4 items-stretch justify-between bg-slate-900/50 p-6 rounded-xl border border-slate-800/80 relative">
          
          {/* Edge Devices */}
          <div className="flex flex-col gap-3 w-full lg:w-1/5 z-10">
            <div className="text-center mb-2">
              <span className="bg-slate-800 text-slate-300 text-[10px] uppercase font-bold px-3 py-1 rounded-full border border-slate-700">1. Capa de Borde (Edge)</span>
            </div>
            <div className="bg-slate-800/80 p-3 rounded-lg border border-slate-700 flex items-center gap-3 hover:bg-slate-700 transition-colors">
              <Camera className="w-5 h-5 text-rose-400" />
              <div>
                <div className="text-xs font-bold text-white">Cámaras IP</div>
                <div className="text-[10px] text-slate-400">VLAN 30 (CCTV)</div>
              </div>
            </div>
            <div className="bg-slate-800/80 p-3 rounded-lg border border-slate-700 flex items-center gap-3 hover:bg-slate-700 transition-colors">
              <Cpu className="w-5 h-5 text-amber-400" />
              <div>
                <div className="text-xs font-bold text-white">Sensores IoT</div>
                <div className="text-[10px] text-slate-400">Zigbee / MQTT (VLAN 20)</div>
              </div>
            </div>
            <div className="bg-slate-800/80 p-3 rounded-lg border border-slate-700 flex items-center gap-3 hover:bg-slate-700 transition-colors">
              <Wifi className="w-5 h-5 text-emerald-400" />
              <div>
                <div className="text-xs font-bold text-white">Usuarios Wi-Fi</div>
                <div className="text-[10px] text-slate-400">VLAN 40 / 50</div>
              </div>
            </div>
            
            <div className="mt-1 bg-slate-950/60 p-2 rounded border border-slate-700/50 text-center">
              <div className="text-[9px] text-slate-400 font-bold uppercase tracking-wider mb-0.5">Protocolos</div>
              <div className="text-[10px] text-emerald-300 font-mono">802.11ac / 802.15.4 / MQTT</div>
            </div>
          </div>

          <div className="flex items-center justify-center"><ArrowRight className="w-6 h-6 text-slate-500 hidden lg:block animate-pulse" /><ArrowDown className="w-6 h-6 text-slate-500 lg:hidden animate-pulse" /></div>

          {/* Access Layer */}
          <div className="flex flex-col gap-2 w-full lg:w-1/5 z-10 justify-center">
            <div className="text-center mb-2">
              <span className="bg-indigo-900/50 text-indigo-300 text-[10px] uppercase font-bold px-3 py-1 rounded-full border border-indigo-700/50">2. Capa de Acceso</span>
            </div>
            <div className="bg-indigo-900/40 p-4 rounded-lg border border-indigo-500/30 text-center relative shadow-[0_0_15px_rgba(99,102,241,0.1)] hover:bg-indigo-800/40 transition-colors">
              <Radio className="w-6 h-6 text-indigo-400 mx-auto mb-2" />
              <div className="text-sm font-bold text-white">AP / Gateways</div>
              <div className="text-[10px] text-indigo-300">Pisos 1-6</div>
            </div>
            <div className="flex justify-center my-1"><ArrowDown className="w-4 h-4 text-slate-500" /></div>
            <div className="bg-indigo-900/40 p-4 rounded-lg border border-indigo-500/30 text-center shadow-[0_0_15px_rgba(99,102,241,0.1)] hover:bg-indigo-800/40 transition-colors">
              <Router className="w-6 h-6 text-indigo-400 mx-auto mb-2" />
              <div className="text-sm font-bold text-white">Switch de Piso</div>
              <div className="text-[10px] text-indigo-300">Uplink Fibra 10G</div>
            </div>
            
            <div className="mt-1 bg-slate-950/60 p-2 rounded border border-indigo-700/30 text-center">
              <div className="text-[9px] text-slate-400 font-bold uppercase tracking-wider mb-0.5">Protocolos</div>
              <div className="text-[10px] text-indigo-300 font-mono">Ethernet / 802.1Q (VLAN)</div>
            </div>
          </div>

          <div className="flex items-center justify-center"><ArrowRight className="w-6 h-6 text-slate-500 hidden lg:block animate-pulse" /><ArrowDown className="w-6 h-6 text-slate-500 lg:hidden animate-pulse" /></div>

          {/* Core Layer & Processing */}
          <div className="flex flex-col gap-4 w-full lg:w-1/5 z-10 justify-center">
            <div className="text-center mb-2">
              <span className="bg-sky-900/50 text-sky-300 text-[10px] uppercase font-bold px-3 py-1 rounded-full border border-sky-700/50">3. Capa Core y Local</span>
            </div>
            <div className="bg-sky-900/40 p-4 rounded-lg border border-sky-500/30 text-center shadow-[0_0_15px_rgba(14,165,233,0.1)] hover:bg-sky-800/40 transition-colors">
              <Shield className="w-6 h-6 text-sky-400 mx-auto mb-2" />
              <div className="text-sm font-bold text-white">Core Switch L3</div>
              <div className="text-[10px] text-sky-300">+ Firewall Integrado</div>
            </div>
            <div className="flex items-center gap-2 bg-emerald-900/30 p-3 rounded-lg border border-emerald-500/30 hover:bg-emerald-800/30 transition-colors">
              <Database className="w-5 h-5 text-emerald-400" />
              <div className="text-left">
                <div className="text-xs font-bold text-white">Servidor IoT Local</div>
                <div className="text-[10px] text-emerald-300">Raspberry Pi 4</div>
              </div>
            </div>
            
            <div className="mt-1 bg-slate-950/60 p-2 rounded border border-sky-700/30 text-center">
              <div className="text-[9px] text-slate-400 font-bold uppercase tracking-wider mb-0.5">Protocolos</div>
              <div className="text-[10px] text-sky-300 font-mono">IPv4 / TCP / UDP / OSPF</div>
            </div>
          </div>

          <div className="flex items-center justify-center"><ArrowRight className="w-6 h-6 text-slate-500 hidden lg:block animate-pulse" /><ArrowDown className="w-6 h-6 text-slate-500 lg:hidden animate-pulse" /></div>

          {/* Visualization / Output */}
          <div className="flex flex-col gap-4 w-full lg:w-1/5 z-10 justify-center">
            <div className="text-center mb-2">
              <span className="bg-fuchsia-900/50 text-fuchsia-300 text-[10px] uppercase font-bold px-3 py-1 rounded-full border border-fuchsia-700/50">4. Presentación / WAN</span>
            </div>
            <div className="bg-fuchsia-900/40 p-4 rounded-lg border border-fuchsia-500/30 text-center shadow-[0_0_20px_rgba(217,70,239,0.2)] hover:bg-fuchsia-800/40 transition-colors">
              <Monitor className="w-8 h-8 text-fuchsia-400 mx-auto mb-2" />
              <div className="text-sm font-bold text-white">Dashboard App</div>
              <div className="text-[10px] text-fuchsia-300">Monitoreo UI</div>
            </div>
            
            <div className="border-t border-dashed border-slate-600 my-1"></div>
            
            <div className="bg-slate-800/80 p-3 rounded-lg border border-slate-700 flex items-center justify-center gap-2 hover:bg-slate-700 transition-colors">
              <Globe className="w-4 h-4 text-slate-400" />
              <div className="text-center">
                <div className="text-xs font-bold text-white">ENTEL GPON</div>
                <div className="text-[10px] text-slate-400">Enlace Exterior (1 Gbps)</div>
              </div>
            </div>
            
            <div className="mt-1 bg-slate-950/60 p-2 rounded border border-fuchsia-700/30 text-center">
              <div className="text-[9px] text-slate-400 font-bold uppercase tracking-wider mb-0.5">Protocolos</div>
              <div className="text-[10px] text-fuchsia-300 font-mono">HTTP/TLS / WSS / React</div>
            </div>
          </div>

          {/* Background decorative lines */}
          <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent hidden lg:block"></div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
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

        <div className="bg-[#0f172a]/85 border border-slate-700/50 rounded-2xl p-6 lg:col-span-2">
          <h3 className="font-semibold text-white mb-6 flex items-center gap-2">
            <Shield className="w-5 h-5 text-rose-400" /> Pila de Protocolos TCP/IP y Seguridad
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            
            {/* Protocolos de Red */}
            <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
              <div className="text-indigo-400 font-bold mb-3 border-b border-slate-700 pb-2">Redes e Infraestructura</div>
              <ul className="space-y-2">
                <li><span className="text-slate-400 text-xs block">Acceso al Medio</span>
                  <span className="text-slate-200 font-mono text-xs">Ethernet 802.3, Wi-Fi 802.11ac, 802.1Q (VLANs), LACP</span>
                </li>
                <li><span className="text-slate-400 text-xs block">Internet (Ruteo)</span>
                  <span className="text-slate-200 font-mono text-xs">IPv4, ICMP, OSPF (Ruteo Core)</span>
                </li>
                <li><span className="text-slate-400 text-xs block">Transporte</span>
                  <span className="text-slate-200 font-mono text-xs">TCP (Confiable), UDP (CCTV streaming)</span>
                </li>
              </ul>
            </div>

            {/* Protocolos Informáticos */}
            <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
              <div className="text-emerald-400 font-bold mb-3 border-b border-slate-700 pb-2">Sistemas Informáticos e IoT</div>
              <ul className="space-y-2">
                <li><span className="text-slate-400 text-xs block">Aplicación IoT</span>
                  <span className="text-slate-200 font-mono text-xs">MQTT 3.1.1 (Pub/Sub Sensores)</span>
                </li>
                <li><span className="text-slate-400 text-xs block">Web & APIs</span>
                  <span className="text-slate-200 font-mono text-xs">HTTP/2, RESTful API, JSON</span>
                </li>
                <li><span className="text-slate-400 text-xs block">Tiempo Real</span>
                  <span className="text-slate-200 font-mono text-xs">WebSocket Secure (WSS)</span>
                </li>
              </ul>
            </div>

            {/* Seguridad y Cifrado */}
            <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
              <div className="text-rose-400 font-bold mb-3 border-b border-slate-700 pb-2">Cifrado y Seguridad Perimetral</div>
              <ul className="space-y-2">
                <li><span className="text-slate-400 text-xs block">Redes Inalámbricas</span>
                  <span className="text-slate-200 font-mono text-xs">WPA3-SAE con AES-CCMP</span>
                </li>
                <li><span className="text-slate-400 text-xs block">Cifrado de Tránsito (L4/L7)</span>
                  <span className="text-slate-200 font-mono text-xs">TLS 1.3 (HTTPS, MQTTS, WSS)</span>
                </li>
                <li><span className="text-slate-400 text-xs block">Seguridad Perimetral</span>
                  <span className="text-slate-200 font-mono text-xs">Firewall SPI (142 Reglas), Aislamiento VLANs</span>
                </li>
              </ul>
            </div>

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
