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
        
        {/* Visual Topology Diagram: Network & Systems */}
        <div className="flex flex-col lg:flex-row gap-2 items-stretch justify-between bg-slate-900/50 p-4 rounded-xl border border-slate-800/80 relative overflow-x-auto">
          
          {/* 1. Borde / IoT */}
          <div className="flex flex-col gap-3 min-w-[160px] z-10">
            <div className="text-center mb-1">
              <span className="bg-slate-800 text-slate-300 text-[9px] uppercase font-bold px-2 py-1 rounded-full border border-slate-700">1. Dispositivos IoT</span>
            </div>
            <div className="bg-slate-800/80 p-2.5 rounded-lg border border-slate-700 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-amber-400 shrink-0" />
              <div>
                <div className="text-[11px] font-bold text-white leading-tight">Sensores 4-20mA</div>
                <div className="text-[9px] text-slate-400">Presión/Temp</div>
              </div>
            </div>
            <div className="bg-slate-800/80 p-2.5 rounded-lg border border-slate-700 flex items-center gap-2">
              <Radio className="w-4 h-4 text-violet-400 shrink-0" />
              <div>
                <div className="text-[11px] font-bold text-white leading-tight">Sensores Zigbee</div>
                <div className="text-[9px] text-slate-400">Humo, Puerta</div>
              </div>
            </div>
            <div className="bg-slate-800/80 p-2.5 rounded-lg border border-slate-700 flex items-center gap-2">
              <Camera className="w-4 h-4 text-rose-400 shrink-0" />
              <div>
                <div className="text-[11px] font-bold text-white leading-tight">Cámaras IP</div>
                <div className="text-[9px] text-slate-400">RTSP / ONVIF</div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center"><ArrowRight className="w-4 h-4 text-slate-500 hidden lg:block" /></div>

          {/* 2. Acceso & Gateways */}
          <div className="flex flex-col gap-3 min-w-[160px] z-10 justify-center">
            <div className="text-center mb-1">
              <span className="bg-indigo-900/50 text-indigo-300 text-[9px] uppercase font-bold px-2 py-1 rounded-full border border-indigo-700/50">2. Acceso & Gateways</span>
            </div>
            <div className="bg-indigo-900/40 p-2.5 rounded-lg border border-indigo-500/30 text-center">
              <Radio className="w-5 h-5 text-indigo-400 mx-auto mb-1" />
              <div className="text-[11px] font-bold text-white">AP / Switch Piso</div>
              <div className="text-[9px] text-indigo-300 font-mono">802.11ac / 802.1Q</div>
            </div>
            <div className="flex justify-center"><ArrowDown className="w-3 h-3 text-slate-500" /></div>
            <div className="bg-indigo-900/40 p-2.5 rounded-lg border border-indigo-500/30 text-center">
              <Cpu className="w-5 h-5 text-indigo-400 mx-auto mb-1" />
              <div className="text-[11px] font-bold text-white">ESP32 / Zigbee2MQTT</div>
              <div className="text-[9px] text-indigo-300">Gateways Edge</div>
            </div>
          </div>

          <div className="flex items-center justify-center"><ArrowRight className="w-4 h-4 text-slate-500 hidden lg:block" /></div>

          {/* 3. Core Network & Broker */}
          <div className="flex flex-col gap-3 min-w-[160px] z-10 justify-center">
            <div className="text-center mb-1">
              <span className="bg-sky-900/50 text-sky-300 text-[9px] uppercase font-bold px-2 py-1 rounded-full border border-sky-700/50">3. Core & Local Server</span>
            </div>
            <div className="bg-sky-900/40 p-2.5 rounded-lg border border-sky-500/30 text-center">
              <Shield className="w-5 h-5 text-sky-400 mx-auto mb-1" />
              <div className="text-[11px] font-bold text-white">Core Switch + FW</div>
              <div className="text-[9px] text-sky-300 font-mono">OSPF / VLAN Routing</div>
            </div>
            <div className="flex justify-center"><ArrowDown className="w-3 h-3 text-slate-500" /></div>
            <div className="bg-emerald-900/30 p-2.5 rounded-lg border border-emerald-500/30 text-center">
              <Database className="w-5 h-5 text-emerald-400 mx-auto mb-1" />
              <div className="text-[11px] font-bold text-white">Broker Mosquitto (Pi)</div>
              <div className="text-[9px] text-emerald-300 font-mono">MQTT (tcp://1883)</div>
            </div>
          </div>

          <div className="flex items-center justify-center"><ArrowRight className="w-4 h-4 text-slate-500 hidden lg:block" /></div>

          {/* 4. Backend Systems */}
          <div className="flex flex-col gap-3 min-w-[160px] z-10 justify-center">
            <div className="text-center mb-1">
              <span className="bg-emerald-900/50 text-emerald-300 text-[9px] uppercase font-bold px-2 py-1 rounded-full border border-emerald-700/50">4. Backend (Node.js)</span>
            </div>
            <div className="bg-emerald-900/40 p-3 rounded-lg border border-emerald-500/30">
              <Server className="w-5 h-5 text-emerald-400 mx-auto mb-2" />
              <div className="space-y-1.5 text-center">
                <div className="bg-slate-950/50 p-1 rounded text-[10px] text-emerald-100 font-mono">REST API</div>
                <div className="bg-slate-950/50 p-1 rounded text-[10px] text-emerald-100 font-mono">WebSocket Server</div>
                <div className="bg-slate-950/50 p-1 rounded text-[10px] text-emerald-100 font-mono">Motor Alertas</div>
                <div className="bg-slate-950/50 p-1 rounded text-[9px] text-emerald-300 font-mono">Cliente MQTT</div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center"><ArrowRight className="w-4 h-4 text-slate-500 hidden lg:block" /></div>

          {/* 5. Frontend & WAN */}
          <div className="flex flex-col gap-3 min-w-[160px] z-10 justify-center">
            <div className="text-center mb-1">
              <span className="bg-fuchsia-900/50 text-fuchsia-300 text-[9px] uppercase font-bold px-2 py-1 rounded-full border border-fuchsia-700/50">5. UI & WAN</span>
            </div>
            <div className="bg-fuchsia-900/40 p-2.5 rounded-lg border border-fuchsia-500/30 text-center">
              <Monitor className="w-6 h-6 text-fuchsia-400 mx-auto mb-1" />
              <div className="text-[11px] font-bold text-white">Dashboard React</div>
              <div className="text-[9px] text-fuchsia-300 font-mono">WebSocket (wss://)</div>
            </div>
            <div className="flex justify-center"><ArrowDown className="w-3 h-3 text-slate-500" /></div>
            <div className="bg-slate-800/80 p-2.5 rounded-lg border border-slate-700 text-center">
              <Globe className="w-5 h-5 text-slate-400 mx-auto mb-1" />
              <div className="text-[11px] font-bold text-white">ENTEL GPON</div>
              <div className="text-[9px] text-slate-400 font-mono">WAN 1 Gbps / Fiber</div>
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
        <h3 className="font-semibold text-white mb-6 flex items-center gap-2">
          <Shield className="w-5 h-5 text-emerald-400" /> Control de Acceso y Persistencia de Datos
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { label: "Identidad y Sesiones", value: "OAuth 2.0 + JWT + MFA", color: "text-blue-400" },
            { label: "Roles del Sistema", value: "RBAC (Admin, Técnico, Residente)", color: "text-indigo-400" },
            { label: "Almacenamiento Híbrido", value: "PostgreSQL + InfluxDB", color: "text-emerald-400" },
            { label: "Cifrado en Tránsito", value: "TLS 1.3 end-to-end", color: "text-cyan-400" },
            { label: "Defensa Activa", value: "Firewall + IDS/IPS", color: "text-rose-400" },
            { label: "Túneles VPN", value: "WireGuard / OpenVPN", color: "text-violet-400" },
          ].map((item, i) => (
            <div key={i} className="bg-slate-900/50 p-4 rounded-xl border border-slate-800 flex items-center gap-3">
              <div className="bg-emerald-500/20 p-1.5 rounded-full">
                <svg className="w-4 h-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <div className={`font-bold text-sm ${item.color}`}>{item.value}</div>
                <div className="text-xs text-slate-400">{item.label}</div>
              </div>
            </div>
          ))}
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
