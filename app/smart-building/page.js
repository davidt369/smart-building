"use client";
import React, { useState, useEffect } from "react";
import {
  Zap,
  Plug,
  Wifi,
  Building,
  Home,
  BarChart3,
  Antenna,
  Thermometer,
  DoorOpen,
  AlertTriangle,
  Laptop,
  Monitor,
  Circle,
  X,
  Check,
  Search,
  Shield,
  Radio,
  Flame,
  Globe,
  Shuffle,
  Bell,
  Network,
  Cable,
  Lightbulb,
  Cpu,
} from "lucide-react";
import { buildingData } from "./data/building";
import {
  TARIFA_BOB,
  costBob,
  fmtNum,
  barColor,
  statusColor,
  statusBg,
  statusText,
  signalBadgeCls,
  signalBadgeText,
} from "./lib/utils";
import { ANALOG_SIGNAL_META } from "./lib/signals";
import { NavItem } from "./components/NavItem";
import { OscilloscopePanel } from "./components/OscilloscopePanel";
import { SignalInspector } from "./components/SignalInspector";
import { DeviceMetricPreview } from "./components/DeviceMetricPreview";
import { isSignalInspectable } from "./lib/deviceSummary";
import { NetworkView } from "./components/NetworkView";
import { SimulationView } from "./components/SimulationView";
import { SignalFlowView } from "./components/SignalFlowView";
import { getScenarioDevice } from "./lib/signalScenarios";

const deviceData = {
  "701": [
    { id: "cam_701", name: "Cámara IP", type: "security", protocol: "wifi", signal_type: "digital", status: "online", power_w: 8, data: { resolution: "1920x1080", fps: 25, bitrate_mbps: 4, motion: false, rssi: -52 } },
    { id: "door_sensor_701", name: "Sensor Puerta", type: "security", protocol: "zigbee", signal_type: "digital", status: "online", power_w: 0.5, data: { open: false, battery: 98 } },
    { id: "lock_701", name: "Cerradura Inteligente", type: "security", protocol: "zigbee", signal_type: "digital", status: "online", power_w: 2, data: { status: "locked", battery: 95, method: "app" } },
    { id: "smoke_701", name: "Detector Humo", type: "security", protocol: "wifi", signal_type: "digital", status: "online", power_w: 1.5, data: { detected: false, battery: 99 } },
    { id: "temp_701", name: "Sensor Temp/Humedad", type: "environment", protocol: "wifi", signal_type: "digital", status: "online", power_w: 1.2, data: { temperature: 23.0, humidity: 48, battery: 97 } },
    { id: "air_701", name: "Calidad Aire", type: "environment", protocol: "wifi", signal_type: "digital", status: "online", power_w: 2, data: { pm25: 5, co2: 360, voc: 60 } },
    { id: "light_701", name: "Luces Smart", type: "automation", protocol: "wifi", signal_type: "digital", status: "online", power_w: 35, data: { brightness: 70, color: "#ffdd44", on: true } },
    { id: "power_701", name: "Medidor Consumo", type: "energy", protocol: "mqtt", signal_type: "digital", status: "online", power_w: 3, data: { voltage: 222, amps: 4.1, watts: 910, kwh_today: 7.8 } },
    { id: "router_701", name: "Router/AP", type: "network", protocol: "ethernet", signal_type: "digital", status: "online", power_w: 12, data: { clients: 10, rssi: -52, bandwidth_mbps: 320, channel: 1, noise_dbm: -91 } }
  ],
  "601": [
    { id: "cam_601", name: "Cámara IP", type: "security", protocol: "wifi", signal_type: "digital", status: "online", power_w: 8, data: { resolution: "1920x1080", fps: 25, bitrate_mbps: 4, motion: false, rssi: -58 } },
    { id: "door_sensor_601", name: "Sensor Puerta", type: "security", protocol: "zigbee", signal_type: "digital", status: "online", power_w: 0.5, data: { open: false, battery: 94 } },
    { id: "lock_601", name: "Cerradura Inteligente", type: "security", protocol: "zigbee", signal_type: "digital", status: "online", power_w: 2, data: { status: "locked", battery: 87, method: "app" } },
    { id: "smoke_601", name: "Detector Humo", type: "security", protocol: "wifi", signal_type: "digital", status: "online", power_w: 1.5, data: { detected: false, battery: 91 } },
    { id: "temp_601", name: "Sensor Temp/Humedad", type: "environment", protocol: "wifi", signal_type: "digital", status: "online", power_w: 1.2, data: { temperature: 24.5, humidity: 52, battery: 88 } },
    { id: "air_601", name: "Calidad Aire", type: "environment", protocol: "wifi", signal_type: "digital", status: "online", power_w: 2, data: { pm25: 12, co2: 420, voc: 120 } },
    { id: "light_601", name: "Luces Smart", type: "automation", protocol: "wifi", signal_type: "digital", status: "online", power_w: 45, data: { brightness: 80, color: "#ffaa00", on: true } },
    { id: "power_601", name: "Medidor Consumo", type: "energy", protocol: "mqtt", signal_type: "digital", status: "online", power_w: 3, data: { voltage: 221, amps: 3.8, watts: 840, kwh_today: 6.2 } },
    { id: "router_601", name: "Router/AP", type: "network", protocol: "ethernet", signal_type: "digital", status: "online", power_w: 12, data: { clients: 7, rssi: -58, bandwidth_mbps: 250, channel: 6, noise_dbm: -88 } }
  ],
  "501": [
    { id: "cam_501", name: "Cámara IP", type: "security", protocol: "wifi", signal_type: "digital", status: "online", power_w: 8, data: { resolution: "1920x1080", fps: 25, bitrate_mbps: 4, motion: false, rssi: -65 } },
    { id: "door_sensor_501", name: "Sensor Puerta", type: "security", protocol: "zigbee", signal_type: "digital", status: "online", power_w: 0.5, data: { open: false, battery: 89 } },
    { id: "lock_501", name: "Cerradura Inteligente", type: "security", protocol: "zigbee", signal_type: "digital", status: "online", power_w: 2, data: { status: "locked", battery: 82, method: "rfid" } },
    { id: "smoke_501", name: "Detector Humo", type: "security", protocol: "wifi", signal_type: "digital", status: "online", power_w: 1.5, data: { detected: false, battery: 85 } },
    { id: "temp_501", name: "Sensor Temp/Humedad", type: "environment", protocol: "wifi", signal_type: "digital", status: "online", power_w: 1.2, data: { temperature: 26.2, humidity: 48, battery: 76 } },
    { id: "air_501", name: "Calidad Aire", type: "environment", protocol: "wifi", signal_type: "digital", status: "online", power_w: 2, data: { pm25: 18, co2: 510, voc: 180 } },
    { id: "light_501", name: "Luces Smart", type: "automation", protocol: "wifi", signal_type: "digital", status: "online", power_w: 65, data: { brightness: 100, color: "#ffffff", on: true } },
    { id: "power_501", name: "Medidor Consumo", type: "energy", protocol: "mqtt", signal_type: "digital", status: "warning", power_w: 3, data: { voltage: 219, amps: 9.1, watts: 2100, kwh_today: 14.8 } },
    { id: "router_501", name: "Router/AP", type: "network", protocol: "ethernet", signal_type: "digital", status: "warning", power_w: 12, data: { clients: 9, rssi: -72, bandwidth_mbps: 45, channel: 11, noise_dbm: -78 } }
  ],
  "401": [
    { id: "cam_401", name: "Cámara IP", type: "security", protocol: "wifi", signal_type: "digital", status: "online", power_w: 8, data: { resolution: "1920x1080", fps: 25, bitrate_mbps: 4, motion: true, rssi: -61 } },
    { id: "door_sensor_401", name: "Sensor Puerta", type: "security", protocol: "zigbee", signal_type: "digital", status: "online", power_w: 0.5, data: { open: false, battery: 92 } },
    { id: "lock_401", name: "Cerradura Inteligente", type: "security", protocol: "zigbee", signal_type: "digital", status: "online", power_w: 2, data: { status: "locked", battery: 78, method: "app" } },
    { id: "smoke_401", name: "Detector Humo", type: "security", protocol: "wifi", signal_type: "digital", status: "critical", power_w: 1.5, data: { detected: true, battery: 88, since: "12:34:15" } },
    { id: "temp_401", name: "Sensor Temp/Humedad", type: "environment", protocol: "wifi", signal_type: "digital", status: "online", power_w: 1.2, data: { temperature: 24.8, humidity: 55, battery: 92 } },
    { id: "air_401", name: "Calidad Aire", type: "environment", protocol: "wifi", signal_type: "digital", status: "online", power_w: 2, data: { pm25: 15, co2: 445, voc: 140 } },
    { id: "light_401", name: "Luces Smart", type: "automation", protocol: "wifi", signal_type: "digital", status: "online", power_w: 50, data: { brightness: 60, color: "#ffaa00", on: true } },
    { id: "power_401", name: "Medidor Consumo", type: "energy", protocol: "mqtt", signal_type: "digital", status: "online", power_w: 3, data: { voltage: 220, amps: 4.2, watts: 924, kwh_today: 8.4 } },
    { id: "router_401", name: "Router/AP", type: "network", protocol: "ethernet", signal_type: "digital", status: "online", power_w: 12, data: { clients: 8, rssi: -61, bandwidth_mbps: 220, channel: 6, noise_dbm: -86 } }
  ],
  "301": [
    { id: "cam_301", name: "Cámara IP", type: "security", protocol: "wifi", signal_type: "digital", status: "online", power_w: 8, data: { resolution: "1920x1080", fps: 25, bitrate_mbps: 4, motion: false, rssi: -59 } },
    { id: "door_sensor_301", name: "Sensor Puerta", type: "security", protocol: "zigbee", signal_type: "digital", status: "online", power_w: 0.5, data: { open: true, battery: 90 } },
    { id: "lock_301", name: "Cerradura Inteligente", type: "security", protocol: "zigbee", signal_type: "digital", status: "warning", power_w: 2, data: { status: "unlocked", battery: 80, method: "manual", since: "12:20:00" } },
    { id: "smoke_301", name: "Detector Humo", type: "security", protocol: "wifi", signal_type: "digital", status: "online", power_w: 1.5, data: { detected: false, battery: 93 } },
    { id: "temp_301", name: "Sensor Temp/Humedad", type: "environment", protocol: "wifi", signal_type: "digital", status: "warning", power_w: 1.2, data: { temperature: 27.5, humidity: 60, battery: 85 } },
    { id: "air_301", name: "Calidad Aire", type: "environment", protocol: "wifi", signal_type: "digital", status: "online", power_w: 2, data: { pm25: 22, co2: 580, voc: 210 } },
    { id: "light_301", name: "Luces Smart", type: "automation", protocol: "wifi", signal_type: "digital", status: "online", power_w: 55, data: { brightness: 90, color: "#ffffff", on: true } },
    { id: "power_301", name: "Medidor Consumo", type: "energy", protocol: "mqtt", signal_type: "digital", status: "online", power_w: 3, data: { voltage: 218, amps: 3.5, watts: 770, kwh_today: 7.1 } },
    { id: "router_301", name: "Router/AP", type: "network", protocol: "ethernet", signal_type: "digital", status: "online", power_w: 12, data: { clients: 6, rssi: -59, bandwidth_mbps: 280, channel: 1, noise_dbm: -89 } }
  ],
  "201": [
    { id: "cam_201", name: "Cámara IP", type: "security", protocol: "wifi", signal_type: "digital", status: "online", power_w: 8, data: { resolution: "1920x1080", fps: 25, bitrate_mbps: 4, motion: false, rssi: -55 } },
    { id: "door_sensor_201", name: "Sensor Puerta", type: "security", protocol: "zigbee", signal_type: "digital", status: "online", power_w: 0.5, data: { open: false, battery: 96 } },
    { id: "lock_201", name: "Cerradura Inteligente", type: "security", protocol: "zigbee", signal_type: "digital", status: "online", power_w: 2, data: { status: "locked", battery: 91, method: "app" } },
    { id: "smoke_201", name: "Detector Humo", type: "security", protocol: "wifi", signal_type: "digital", status: "online", power_w: 1.5, data: { detected: false, battery: 97 } },
    { id: "temp_201", name: "Sensor Temp/Humedad", type: "environment", protocol: "wifi", signal_type: "digital", status: "online", power_w: 1.2, data: { temperature: 23.9, humidity: 50, battery: 95 } },
    { id: "air_201", name: "Calidad Aire", type: "environment", protocol: "wifi", signal_type: "digital", status: "online", power_w: 2, data: { pm25: 8, co2: 380, voc: 90 } },
    { id: "light_201", name: "Luces Smart", type: "automation", protocol: "wifi", signal_type: "digital", status: "online", power_w: 40, data: { brightness: 50, color: "#ffcc00", on: true } },
    { id: "power_201", name: "Medidor Consumo", type: "energy", protocol: "mqtt", signal_type: "digital", status: "online", power_w: 3, data: { voltage: 222, amps: 3.1, watts: 690, kwh_today: 5.8 } },
    { id: "router_201", name: "Router/AP", type: "network", protocol: "ethernet", signal_type: "digital", status: "online", power_w: 12, data: { clients: 5, rssi: -55, bandwidth_mbps: 350, channel: 6, noise_dbm: -90 } }
  ],
  "lobby": [
    { id: "router_main", name: "Router Principal", type: "network", protocol: "fiber", signal_type: "digital", status: "online", power_w: 25, data: { wan_mbps: 1000, lan_mbps: 10000, uptime: "120d 4h" } },
    { id: "firewall", name: "Firewall", type: "network", protocol: "ethernet", signal_type: "digital", status: "online", power_w: 35, data: { rules: 142, blocked: 23, throughput_mbps: 850 } },
    { id: "core_switch", name: "Core Switch", type: "network", protocol: "fiber", signal_type: "digital", status: "online", power_w: 65, data: { ports: 48, active: 12, bandwidth_mbps: 10000, temp_c: 42 } },
    { id: "server_monitor", name: "Servidor Monitoreo", type: "network", protocol: "ethernet", signal_type: "digital", status: "online", power_w: 180, data: { cpu: 34, ram_gb: "12/32", disk_pct: 45, uptime: "45d 12h" } },
    { id: "power_lobby", name: "Medidor General", type: "energy", protocol: "mqtt", signal_type: "digital", status: "online", power_w: 5, data: { voltage: 220, amps: 18.4, watts: 4200, kwh_today: 98 } },
    { id: "ble_beacon_lobby", name: "Beacon BLE Presencia", type: "environment", protocol: "ble", signal_type: "digital", status: "online", power_w: 0.1, data: { rssi: -68, interval_ms: 100, uuid: "prox-lobby-01" } }
  ]
};

const analogSignals = [
  { id: "analog_cctv_lobby", name: "CCTV Analógico Lobby", type: "analog", protocol: "coaxial", location: "Lobby Planta Baja", status: "online", data: { format: "CVBS / PAL", resolution: "720x576", channel: "CH1", signal_db: 65, noise_db: 42 } },
  { id: "analog_intercom", name: "Interfono Analógico", type: "analog", protocol: "2-hilos", location: "Lobby + Deptos", status: "online", data: { voltage_v: 12, current_ma: 45, audio_quality: "Buena", crosstalk_db: -55 } },
  { id: "analog_temp_sensor", name: "Sensor Temp Analógico (HVAC)", type: "analog", protocol: "4-20mA", location: "Cuarto Técnico (Planta Baja)", status: "online", data: { signal_ma: 15.2, range: "4-20mA → 0-50°C", temp_c: 22.0, accuracy: "±0.5°C" } },
  { id: "analog_pressure", name: "Sensor Presión Agua", type: "analog", protocol: "0-10V", location: "Cuarto Técnico (Planta Baja)", status: "online", data: { signal_v: 4.8, range: "0-10V → 0-10 bar", pressure_bar: 4.8, accuracy: "±1%" } },
  { id: "analog_door_bell", name: "Timbre Portero", type: "analog", protocol: "12V AC", location: "Lobby", status: "online", data: { voltage_v: 12, freq_hz: 50, current_a: 0.5 } }
];

const alertIconMap = { wifi: Wifi, smoke: Flame, power: Zap, door: DoorOpen };
const initialAlerts = [
  { id: 1, type: "wifi", severity: "warning", title: "Wi-Fi débil", desc: "RSSI -72 dBm en depto 501 — canal 11 saturado, throughput caído a 45 Mbps", time: "12:45", apt: "501" },
  { id: 2, type: "smoke", severity: "critical", title: "Humo detectado", desc: "sensor_humo_401 activado — evacuar área inmediatamente", time: "12:34", apt: "401" },
  { id: 3, type: "power", severity: "warning", title: "Alto consumo eléctrico", desc: "Depto 501: 2.1 kW (85% capacidad breaker 25A) — revisar electrodomésticos", time: "12:30", apt: "501" },
  { id: 4, type: "door", severity: "warning", title: "Puerta abierta", desc: "Cerradura 301: unlocked desde 12:20 — posible acceso no autorizado", time: "12:20", apt: "301" }
];

function findDeviceById(id) {
  if (!id) return null;
  for (const aptId of Object.keys(deviceData)) {
    const found = deviceData[aptId].find(d => d.id === id);
    if (found) return { ...found, apt: aptId };
  }
  const analog = analogSignals.find(s => s.id === id);
  if (analog) return { ...analog, apt: analog.location, signal_type: "analog", protocol: analog.protocol };
  return null;
}

export default function SmartBuildingMonitor() {
  const [currentView, setCurrentView] = useState("dashboard");
  const [selectedApt, setSelectedApt] = useState(null);
  const [alerts, setAlerts] = useState(initialAlerts.map(a => ({ ...a, acked: false })));
  const [faseOnda, setFaseOnda] = useState(0);
  const [waveScenarioId, setWaveScenarioId] = useState("wifi_excellent");
  const [energyTab, setEnergyTab] = useState("building");
  const [bwTab, setBwTab] = useState("building");
  const [signalTab, setSignalTab] = useState("building");
  const [expandedSignalDev, setExpandedSignalDev] = useState(null);
  const [expandedAptDev, setExpandedAptDev] = useState(null);

  const activeAlertsCount = alerts.filter(a => !a.acked).length;
  const scopeDev = expandedSignalDev
    ? findDeviceById(expandedSignalDev)
    : getScenarioDevice(waveScenarioId || "wifi_excellent");

  useEffect(() => {
    try {
      const acked = JSON.parse(localStorage.getItem("ackedAlerts") || "[]");
      if (acked.length > 0) setAlerts(prev => prev.map(a => ({ ...a, acked: acked.includes(a.id) })));
    } catch(e) {}
  }, []);
  useEffect(() => {
    localStorage.setItem("ackedAlerts", JSON.stringify(alerts.filter(a => a.acked).map(a => a.id)));
  }, [alerts]);

  useEffect(() => {
    let id;
    const animate = () => { setFaseOnda(p => (p + 0.15) % (Math.PI * 2)); id = requestAnimationFrame(animate); };
    id = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(id);
  }, []);

  const ackAlert = (id) => setAlerts(alerts.map(a => a.id === id ? { ...a, acked: true } : a));
  const ackAll = () => setAlerts(alerts.map(a => ({ ...a, acked: true })));
  const navigateTo = (view, aptId) => { setCurrentView(view); if (aptId) setSelectedApt(aptId); };
  const renderAlertIcon = (type, className) => { const IC = alertIconMap[type]; return IC ? <IC className={className} /> : null; };

  const renderDashboard = () => (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">Dashboard General</h1>
          <p className="text-slate-400 text-sm mt-1">Red Smart Home — Grupo 7 · {buildingData.location}</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-2 text-sm text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-lg border border-emerald-500/20">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span> Sistema Online
          </span>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <div className="bg-[#0f172a]/85 backdrop-blur border border-slate-700/50 rounded-2xl p-5" style={{ boxShadow: "0 0 20px rgba(16,185,129,0.15)" }}>
          <div className="flex items-center justify-between mb-3"><span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Dispositivos</span><Plug className="w-6 h-6 text-slate-400" /></div>
          <div className="text-3xl font-bold text-white">56</div>
          <div className="text-sm text-emerald-400 mt-1">51 en línea · 3 advertencia · 1 crítico · 5 analógicos</div>
        </div>
        <div className="bg-[#0f172a]/85 backdrop-blur border border-slate-700/50 rounded-2xl p-5" style={{ boxShadow: "0 0 20px rgba(245,158,11,0.15)" }}>
          <div className="flex items-center justify-between mb-3"><span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Consumo Total</span><Zap className="w-6 h-6 text-amber-400" /></div>
          <div className="text-3xl font-bold text-white">8.4 kW</div>
          <div className="text-sm text-amber-400 mt-1">202 kWh hoy · +18% vs ayer</div>
        </div>
        <div className="bg-[#0f172a]/85 backdrop-blur border border-slate-700/50 rounded-2xl p-5" style={{ boxShadow: "0 0 20px rgba(14,165,233,0.15)" }}>
          <div className="flex items-center justify-between mb-3"><span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Ancho de Banda</span><Wifi className="w-6 h-6 text-sky-400" /></div>
          <div className="text-3xl font-bold text-white">960 Mbps</div>
          <div className="text-sm text-sky-400 mt-1">Backbone fibra 10 Gbps · 9.6% uso</div>
        </div>
        <div className="bg-[#0f172a]/85 backdrop-blur border border-slate-700/50 rounded-2xl p-5" style={{ boxShadow: "0 0 20px rgba(244,63,94,0.15)" }}>
          <div className="flex items-center justify-between mb-3"><span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Medios activos</span><Antenna className="w-6 h-6 text-violet-400" /></div>
          <div className="text-3xl font-bold text-white">6</div>
          <div className="text-sm text-violet-400 mt-1">Wi-Fi · Zigbee · BLE · Fibra · Cobre · MQTT</div>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-[#0f172a]/85 backdrop-blur border border-slate-700/50 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-semibold text-white inline-flex items-center gap-2"><Building className="w-5 h-5" /> Vista Edificio</h3>
            <span className="text-xs text-slate-500">Clic en piso para detalle</span>
          </div>
          <div className="space-y-3">
            {buildingData.apartments.slice().reverse().map(a => {
              const st = a.status;
              const bar = st === 'normal' ? 'bg-emerald-500' : st === 'warning' ? 'bg-amber-500' : 'bg-rose-500';
              return (
                <div key={a.id} onClick={() => navigateTo("apartment", a.id)}
                  className="bg-[#0f172a]/85 backdrop-blur border border-slate-700/50 hover:bg-[#1e293b]/90 hover:border-indigo-500/40 rounded-xl p-4 cursor-pointer flex items-center gap-4 transition-all">
                  <div className={"w-1 h-12 rounded-full " + bar}></div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white">{a.name}</span>
                      <span className={"text-xs px-2 py-0.5 rounded-full " + statusBg(st) + " " + statusColor(st)}>{statusText(st)}</span>
                    </div>
                    <div className="text-xs text-slate-400 mt-1">{a.devices} dispositivos · {a.power_kw} kW · {costBob(a.kwh_today)} BOB/hoy · {a.rssi ? a.rssi + ' dBm' : 'Backbone'}</div>
                  </div>
                  <div className="text-right"><div className="text-lg font-bold text-white">P{a.floor}</div><div className="text-xs text-slate-500">{a.temp}°C</div></div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="bg-[#0f172a]/85 backdrop-blur border border-slate-700/50 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-semibold text-white inline-flex items-center gap-2"><AlertTriangle className="w-5 h-5 text-rose-400" /> Alertas Activas</h3>
            <button onClick={() => navigateTo("alerts")} className="text-xs text-indigo-400 hover:text-indigo-300 cursor-pointer">Ver todas &rarr;</button>
          </div>
          <div className="space-y-3">
            {alerts.filter(a => !a.acked).slice(0, 3).map(a => {
              const AlertIconComp = alertIconMap[a.type];
              return (
              <div key={a.id} className={"flex items-start gap-3 p-3 rounded-lg " + (a.severity === 'critical' ? 'bg-rose-500/10 border border-rose-500/20' : 'bg-amber-500/10 border border-amber-500/20')}>
                <span className="text-lg">{AlertIconComp ? <AlertIconComp className="w-5 h-5" /> : null}</span>
                <div className="flex-1">
                  <div className={"text-sm font-semibold " + (a.severity === 'critical' ? 'text-rose-300' : 'text-amber-300')}>{a.title}</div>
                  <div className="text-xs text-slate-400 mt-0.5">{a.desc}</div>
                  <div className="text-xs text-slate-500 mt-1">{a.time} · {a.apt}</div>
                </div>
              </div>
            ); })}
            {activeAlertsCount === 0 && <div className="text-sm text-slate-500 text-center py-4">No hay alertas activas</div>}
          </div>
        </div>
      </div>
    </div>
  );

  const renderBuilding = () => (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div><h1 className="text-2xl font-bold text-white">Vista Edificio</h1><p className="text-slate-400 text-sm mt-1">Estructura completa — 7 pisos, 6 departamentos + lobby técnico (planta baja)</p></div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-3">
          {buildingData.apartments.slice().reverse().map(a => {
            const st = a.status;
            const bar = st === 'normal' ? 'bg-emerald-500' : st === 'warning' ? 'bg-amber-500' : 'bg-rose-500';
            const devs = deviceData[a.id] || [];
            return (
              <div key={a.id} onClick={() => navigateTo("apartment", a.id)}
                className="bg-[#0f172a]/85 backdrop-blur border border-slate-700/50 hover:bg-[#1e293b]/90 hover:border-indigo-500/40 rounded-xl p-5 cursor-pointer transition-all">
                <div className="flex items-center gap-4">
                    <div className={"w-14 h-14 rounded-xl " + (st === 'normal' ? 'bg-emerald-500/10' : st === 'warning' ? 'bg-amber-500/10' : 'bg-rose-500/10') + " flex items-center justify-center"}>
                    {a.floor === 0 ? <Building className="w-7 h-7 text-slate-400" /> : <Home className="w-7 h-7 text-slate-400" />}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-lg text-white">{a.name}</span>
                      <span className={"text-xs px-2.5 py-1 rounded-full " + statusBg(st) + " " + statusColor(st) + " font-semibold"}>{statusText(st)}</span>
                    </div>
                    <div className="text-sm text-slate-400 mt-1">{devs.map(d => d.name).join(' · ')}</div>
                    <div className="flex items-center gap-4 mt-3 text-xs">
                      <span className="inline-flex items-center gap-1 text-slate-300"><Zap className="w-3 h-3" /> {a.power_kw} kW</span>
                      <span className="inline-flex items-center gap-1 text-slate-300"><Wifi className="w-3 h-3" /> {a.rssi ? `${a.rssi} dBm` : "Backbone"}</span>
                      <span className="inline-flex items-center gap-1 text-slate-300"><BarChart3 className="w-3 h-3" /> {a.kwh_today} kWh</span>
                      {a.rssi ? <span className="inline-flex items-center gap-1 text-slate-300"><Wifi className="w-3 h-3" /> {a.rssi} dBm</span> : ''}
                      <span className="inline-flex items-center gap-1 text-slate-300"><Thermometer className="w-3 h-3" /> {a.temp}°C</span>
                    </div>
                  </div>
                  <div className="text-right"><div className="text-2xl font-bold text-white">P{a.floor}</div><div className="text-xs text-slate-500">{a.devices} disp.</div></div>
                </div>
                <div className="mt-3 bg-[#1e293b] rounded h-1.5 overflow-hidden">
                  <div className={"h-full rounded " + bar} style={{ width: Math.min(a.power_kw / 3 * 100, 100) + "%" }}></div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="space-y-6">
          <div className="bg-[#0f172a]/85 backdrop-blur border border-slate-700/50 rounded-2xl p-5">
            <h4 className="font-semibold text-white mb-4 text-sm inline-flex items-center gap-2"><BarChart3 className="w-4 h-4" /> Resumen por Estado</h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between"><span className="inline-flex items-center gap-1.5 text-sm text-slate-400"><Circle className="w-3 h-3 fill-emerald-400 text-emerald-400" /> Normal</span><span className="text-sm font-bold text-emerald-400">4 pisos</span></div>
              <div className="flex items-center justify-between"><span className="inline-flex items-center gap-1.5 text-sm text-slate-400"><Circle className="w-3 h-3 fill-amber-400 text-amber-400" /> Advertencia</span><span className="text-sm font-bold text-amber-400">2 pisos</span></div>
              <div className="flex items-center justify-between"><span className="inline-flex items-center gap-1.5 text-sm text-slate-400"><Circle className="w-3 h-3 fill-rose-400 text-rose-400" /> Crítico</span><span className="text-sm font-bold text-rose-400">1 piso</span></div>
            </div>
          </div>
          <div className="bg-[#0f172a]/85 backdrop-blur border border-slate-700/50 rounded-2xl p-5">
            <h4 className="font-semibold text-white mb-4 text-sm inline-flex items-center gap-2"><Antenna className="w-4 h-4" /> Señales Activas</h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2"><span className={"px-2 py-0.5 rounded text-xs " + signalBadgeCls("wifi")}>Wi-Fi</span><span className="text-slate-300">7 AP · 56 clientes</span></div>
              <div className="flex items-center gap-2"><span className={"px-2 py-0.5 rounded text-xs " + signalBadgeCls("ethernet")}>Ethernet</span><span className="text-slate-300">24 puertos activos</span></div>
              <div className="flex items-center gap-2"><span className={"px-2 py-0.5 rounded text-xs " + signalBadgeCls("fiber")}>Fibra</span><span className="text-slate-300">Backbone 10 Gbps</span></div>
              <div className="flex items-center gap-2"><span className={"px-2 py-0.5 rounded text-xs " + signalBadgeCls("zigbee")}>Zigbee</span><span className="text-slate-300">12 sensores IoT</span></div>
              <div className="flex items-center gap-2"><span className={"px-2 py-0.5 rounded text-xs " + signalBadgeCls("mqtt")}>MQTT</span><span className="text-slate-300">7 medidores · QoS 1</span></div>
              <div className="flex items-center gap-2"><span className={"px-2 py-0.5 rounded text-xs " + signalBadgeCls("ble")}>BLE</span><span className="text-slate-300">1 beacon presencia</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderEnergy = () => {
    const totalKwh = buildingData.apartments.reduce((s, a) => s + a.kwh_today, 0);
    const totalPower = buildingData.apartments.reduce((s, a) => s + a.power_kw, 0);
    if (energyTab === "building") {
      return (
        <div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <div className="bg-[#0f172a]/85 backdrop-blur border border-slate-700/50 rounded-2xl p-6" style={{ boxShadow: "0 0 20px rgba(245,158,11,0.15)" }}>
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Consumo Hoy</div>
              <div className="text-4xl font-bold text-white">{totalKwh} <span className="text-lg text-slate-400">kWh</span></div>
              <div className="text-sm text-amber-400 mt-2">+18% vs ayer (120 kWh)</div>
            </div>
            <div className="bg-[#0f172a]/85 backdrop-blur border border-slate-700/50 rounded-2xl p-6" style={{ boxShadow: "0 0 20px rgba(244,63,94,0.15)" }}>
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Costo Hoy (BOB)</div>
              <div className="text-4xl font-bold text-white">{costBob(totalKwh)} <span className="text-lg text-slate-400">BOB</span></div>
              <div className="text-sm text-rose-400 mt-2">Tarifa: {TARIFA_BOB} BOB/kWh</div>
            </div>
            <div className="bg-[#0f172a]/85 backdrop-blur border border-slate-700/50 rounded-2xl p-6" style={{ boxShadow: "0 0 20px rgba(16,185,129,0.15)" }}>
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Potencia Instantánea</div>
              <div className="text-4xl font-bold text-white">{fmtNum(totalPower, 1)} <span className="text-lg text-slate-400">kW</span></div>
              <div className="text-sm text-emerald-400 mt-2">Capacidad: 25 kW total</div>
            </div>
          </div>
          <div className="bg-[#0f172a]/85 backdrop-blur border border-slate-700/50 rounded-2xl p-6">
            <h3 className="font-semibold text-white mb-4 inline-flex items-center gap-2"><BarChart3 className="w-5 h-5" /> Consumo por Departamento (kWh / BOB)</h3>
            <div className="space-y-4">
              {buildingData.apartments.filter(a => a.id !== 'lobby').map(a => {
                const pct = (a.kwh_today / totalKwh * 100).toFixed(1);
                return (
                  <div key={a.id}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-slate-300">{a.name}</span>
                      <span className="text-sm text-slate-400">{a.kwh_today} kWh · {costBob(a.kwh_today)} BOB · {pct}%</span>
                    </div>
                    <div className="bg-[#1e293b] rounded h-1.5 overflow-hidden">
                      <div className={"h-full rounded " + (a.status === 'normal' ? 'bg-emerald-500' : a.status === 'warning' ? 'bg-amber-500' : 'bg-rose-500')} style={{ width: pct + "%" }}></div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-6 pt-6 border-t border-slate-800">
              <h4 className="font-semibold text-white mb-3 text-sm inline-flex items-center gap-2"><Lightbulb className="w-4 h-4" /> Proyección Mensual</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-slate-800/50 rounded-lg p-4"><div className="text-xs text-slate-400">Estimado kWh/mes</div><div className="text-xl font-bold text-white mt-1">~6,060</div></div>
                <div className="bg-slate-800/50 rounded-lg p-4"><div className="text-xs text-slate-400">Estimado BOB/mes</div><div className="text-xl font-bold text-white mt-1">~3,939</div></div>
                <div className="bg-slate-800/50 rounded-lg p-4"><div className="text-xs text-slate-400">Depto más costoso</div><div className="text-xl font-bold text-amber-400 mt-1">501</div></div>
                <div className="bg-slate-800/50 rounded-lg p-4"><div className="text-xs text-slate-400">Ahorro potencial</div><div className="text-xl font-bold text-emerald-400 mt-1">15%</div></div>
              </div>
            </div>
          </div>
        </div>
      );
    } else if (energyTab === "apartment") {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {buildingData.apartments.filter(a => a.id !== 'lobby').map(a => {
            const devs = deviceData[a.id] || [];
            return (
              <div key={a.id} onClick={() => navigateTo("apartment", a.id)} className="bg-[#0f172a]/85 backdrop-blur border border-slate-700/50 hover:border-indigo-500/40 rounded-2xl p-5 transition-all cursor-pointer">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-bold text-white">{a.name}</span>
                  <span className={"text-xs px-2 py-1 rounded-full " + statusBg(a.status) + " " + statusColor(a.status)}>{statusText(a.status)}</span>
                </div>
                <div className="grid grid-cols-2 gap-3 mb-3">
                  <div className="bg-slate-800/50 rounded-lg p-3"><div className="text-xs text-slate-400">kWh hoy</div><div className="text-lg font-bold text-white">{a.kwh_today}</div></div>
                  <div className="bg-slate-800/50 rounded-lg p-3"><div className="text-xs text-slate-400">Costo BOB</div><div className="text-lg font-bold text-amber-400">{costBob(a.kwh_today)}</div></div>
                </div>
                <div className="text-xs text-slate-400 mb-2">Potencia instantánea: {a.power_kw} kW</div>
                <div className="text-xs text-slate-500">Dispositivos: {devs.length} · Potencia equipos: {devs.reduce((s, d) => s + d.power_w, 0)}W</div>
              </div>
            );
          })}
        </div>
      );
    } else {
      let allDevs = [];
      buildingData.apartments.forEach(a => (deviceData[a.id] || []).forEach(d => allDevs.push({ ...d, apt: a.name })));
      allDevs.sort((a, b) => b.power_w - a.power_w);
      return (
        <div className="bg-[#0f172a]/85 backdrop-blur border border-slate-700/50 rounded-2xl p-6">
            <h3 className="font-semibold text-white mb-4 inline-flex items-center gap-2"><Plug className="w-5 h-5" /> Principales Consumidores de Energía (por dispositivo)</h3>
          <div className="space-y-3">
            {allDevs.map((d, i) => {
              const kwhDay = (d.power_w * 24 / 1000).toFixed(2);
              const pct = Math.min(d.power_w / 200 * 100, 100);
              return (
                <div key={i} className="flex items-center gap-4 p-3 rounded-lg bg-slate-800/30 hover:bg-slate-800/60 transition-all">
                  <div className="w-10 h-10 rounded-lg bg-slate-700 flex items-center justify-center">{d.type === 'network' ? <Antenna className="w-5 h-5" /> : d.type === 'security' ? <Shield className="w-5 h-5" /> : d.type === 'energy' ? <Zap className="w-5 h-5" /> : d.type === 'automation' ? <Lightbulb className="w-5 h-5" /> : <Thermometer className="w-5 h-5" />}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-white text-sm">{d.name}</span>
                      <span className={"text-[10px] px-1.5 py-0.5 rounded " + signalBadgeCls(d.protocol)}>{signalBadgeText(d.protocol)}</span>
                      <span className="text-[10px] text-slate-500">{d.apt}</span>
                    </div>
                    <div className="text-xs text-slate-400 mt-0.5">{d.power_w}W · ~{kwhDay} kWh/día · {costBob(kwhDay)} BOB/día</div>
                  </div>
                  <div className="w-24"><div className="bg-[#1e293b] rounded h-1.5 overflow-hidden"><div className={"h-full rounded " + barColor(pct)} style={{ width: pct + "%" }}></div></div></div>
                </div>
              );
            })}
          </div>
        </div>
      );
    }
  };

  const renderBandwidth = () => {
    if (bwTab === "building") {
      return (
        <div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <div className="bg-[#0f172a]/85 backdrop-blur border border-slate-700/50 rounded-2xl p-6" style={{ boxShadow: "0 0 20px rgba(14,165,233,0.15)" }}>
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Backbone Total</div>
              <div className="text-4xl font-bold text-white">10 <span className="text-lg text-slate-400">Gbps</span></div>
              <div className="text-sm text-sky-400 mt-2">Fibra óptica vertical · 9.6% uso</div>
            </div>
            <div className="bg-[#0f172a]/85 backdrop-blur border border-slate-700/50 rounded-2xl p-6" style={{ boxShadow: "0 0 20px rgba(16,185,129,0.15)" }}>
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Tráfico Actual</div>
              <div className="text-4xl font-bold text-white">960 <span className="text-lg text-slate-400">Mbps</span></div>
              <div className="text-sm text-emerald-400 mt-2">↓ 720 Mbps · ↑ 240 Mbps</div>
            </div>
            <div className="bg-[#0f172a]/85 backdrop-blur border border-slate-700/50 rounded-2xl p-6" style={{ boxShadow: "0 0 20px rgba(139,92,246,0.15)" }}>
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Uso Promedio</div>
              <div className="text-4xl font-bold text-white">9.6 <span className="text-lg text-slate-400">%</span></div>
              <div className="text-sm text-violet-400 mt-2">Pico: 14.2% a las 20:00</div>
            </div>
          </div>
          <div className="bg-[#0f172a]/85 backdrop-blur border border-slate-700/50 rounded-2xl p-6">
            <h3 className="font-semibold text-white mb-4 inline-flex items-center gap-2"><Wifi className="w-5 h-5" /> Distribución de Ancho de Banda por Piso</h3>
            <div className="space-y-4">
              {buildingData.apartments.filter(a => a.id !== 'lobby').map(a => {
                const devs = deviceData[a.id] || [];
                const router = devs.find(d => d.type === 'network');
                const bw = router ? router.data.bandwidth_mbps : 0;
                const clients = router ? router.data.clients : 0;
                const cam = devs.find(d => d.type === 'security' && d.name.includes('Cámara'));
                const camBw = cam ? cam.data.bitrate_mbps : 0;
                const pct = (bw / 1000 * 100).toFixed(1);
                return (
                  <div key={a.id}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-slate-300">{a.name}</span>
                      <span className="text-sm text-slate-400">{bw} Mbps · {clients} clientes · Cámara: {camBw} Mbps</span>
                    </div>
                    <div className="bg-[#1e293b] rounded h-1.5 overflow-hidden">
                      <div className={"h-full rounded " + barColor(pct)} style={{ width: pct + "%" }}></div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-6 pt-6 border-t border-slate-800">
              <h4 className="font-semibold text-white mb-3 text-sm inline-flex items-center gap-2"><Globe className="w-4 h-4" /> Uso por Tipo de Tráfico</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-slate-800/50 rounded-lg p-4"><div className="text-xs text-slate-400">Video / CCTV</div><div className="text-xl font-bold text-white mt-1">320 Mbps</div><div className="text-xs text-slate-500">5 cámaras HD</div></div>
                <div className="bg-slate-800/50 rounded-lg p-4"><div className="text-xs text-slate-400">IoT / Sensores</div><div className="text-xl font-bold text-white mt-1">~2 Mbps</div><div className="text-xs text-slate-500">MQTT heartbeat</div></div>
                <div className="bg-slate-800/50 rounded-lg p-4"><div className="text-xs text-slate-400">Residentes</div><div className="text-xl font-bold text-white mt-1">~500 Mbps</div><div className="text-xs text-slate-500">Streaming, trabajo</div></div>
                <div className="bg-slate-800/50 rounded-lg p-4"><div className="text-xs text-slate-400">Administrativo</div><div className="text-xl font-bold text-white mt-1">~25 Mbps</div><div className="text-xs text-slate-500">Servidor, cloud</div></div>
              </div>
            </div>
          </div>
        </div>
      );
    } else if (bwTab === "apartment") {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {buildingData.apartments.filter(a => a.id !== 'lobby').map(a => {
            const devs = deviceData[a.id] || [];
            const router = devs.find(d => d.type === 'network');
            const bw = router ? router.data.bandwidth_mbps : 0;
            const clients = router ? router.data.clients : 0;
            const cam = devs.find(d => d.type === 'security' && d.name.includes('Cámara'));
            const camBw = cam ? cam.data.bitrate_mbps : 0;
            return (
              <div key={a.id} onClick={() => navigateTo("apartment", a.id)} className="bg-[#0f172a]/85 backdrop-blur border border-slate-700/50 hover:border-sky-500/40 rounded-2xl p-5 transition-all cursor-pointer">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-bold text-white">{a.name}</span>
                  <span className={"text-xs px-2 py-1 rounded-full " + statusBg(a.status) + " " + statusColor(a.status)}>{statusText(a.status)}</span>
                </div>
                <div className="grid grid-cols-2 gap-3 mb-3">
                  <div className="bg-slate-800/50 rounded-lg p-3"><div className="text-xs text-slate-400">Ancho de banda</div><div className="text-lg font-bold text-white">{bw} Mbps</div></div>
                  <div className="bg-slate-800/50 rounded-lg p-3"><div className="text-xs text-slate-400">Clientes</div><div className="text-lg font-bold text-sky-400">{clients}</div></div>
                </div>
                <div className="text-xs text-slate-400">Cámara: {camBw} Mbps · Protocolo: {router ? router.protocol.toUpperCase() : 'N/A'}</div>
                <div className="mt-2 bg-[#1e293b] rounded h-1.5 overflow-hidden"><div className="h-full rounded bg-sky-500" style={{ width: Math.min(bw / 10, 100) + "%" }}></div></div>
              </div>
            );
          })}
        </div>
      );
    } else {
      let allNetDevs = [];
      buildingData.apartments.forEach(a => (deviceData[a.id] || []).forEach(d => {
        if (d.type === 'network' || (d.data && d.data.bandwidth_mbps)) allNetDevs.push({ ...d, apt: a.name });
      }));
      return (
        <div className="bg-[#0f172a]/85 backdrop-blur border border-slate-700/50 rounded-2xl p-6">
          <h3 className="font-semibold text-white mb-4 inline-flex items-center gap-2"><Antenna className="w-5 h-5" /> Dispositivos de Red y su Ancho de Banda</h3>
          <div className="space-y-3">
            {allNetDevs.map((d, i) => {
              const bw = d.data.bandwidth_mbps || d.data.wan_mbps || d.data.lan_mbps || 0;
              const clients = d.data.clients || d.data.active || 0;
              return (
                <div key={i} className="flex items-center gap-4 p-3 rounded-lg bg-slate-800/30 hover:bg-slate-800/60 transition-all">
                  <div className="w-10 h-10 rounded-lg bg-slate-700 flex items-center justify-center"><Antenna className="w-5 h-5" /></div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-white text-sm">{d.name}</span>
                      <span className={"text-[10px] px-1.5 py-0.5 rounded " + signalBadgeCls(d.protocol)}>{signalBadgeText(d.protocol)}</span>
                      <span className="text-[10px] text-slate-500">{d.apt}</span>
                    </div>
                    <div className="text-xs text-slate-400 mt-0.5">{bw} Mbps · {clients} activos · {d.data.rssi ? d.data.rssi + ' dBm' : ''}</div>
                  </div>
                  <div className="w-24"><div className="bg-[#1e293b] rounded h-1.5 overflow-hidden"><div className="h-full rounded bg-sky-500" style={{ width: Math.min(bw / 100, 100) + "%" }}></div></div></div>
                </div>
              );
            })}
          </div>
        </div>
      );
    }
  };

  const renderSignals = () => {
    if (signalTab === "building") {
      return <>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-6">
          <div className="bg-[#0f172a]/85 backdrop-blur border border-slate-700/50 rounded-2xl p-5" style={{ boxShadow: "0 0 20px rgba(16,185,129,0.15)" }}>
            <div className="flex items-center justify-between mb-3"><span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full inline-block bg-emerald-500" /> Wi-Fi (Inalámbrica)</span><Wifi className="w-6 h-6 text-emerald-400" /></div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-slate-400">AP / Clientes</span><span className="text-white font-mono">7 · 56</span></div>
              <div className="flex justify-between"><span className="text-slate-400">RSSI prom / mín</span><span className="font-mono"><span className="text-emerald-400">-58</span> <span className="text-amber-400">/ -72</span> dBm</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Canales</span><span className="text-white font-mono">1, 6, 11</span></div>
            </div>
          </div>
          <div className="bg-[#0f172a]/85 backdrop-blur border border-slate-700/50 rounded-2xl p-5" style={{ boxShadow: "0 0 20px rgba(245,158,11,0.15)" }}>
            <div className="flex items-center justify-between mb-3"><span className="text-xs font-semibold text-amber-400 uppercase tracking-wider inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full inline-block bg-amber-500" /> Cobre / Ethernet</span><Cable className="w-6 h-6 text-amber-400" /></div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-slate-400">Puertos</span><span className="text-white font-mono">28 / 48</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Velocidad</span><span className="text-white font-mono">1000 Mbps · Cat6</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Errores CRC</span><span className="text-emerald-400 font-mono">0</span></div>
            </div>
          </div>
          <div className="bg-[#0f172a]/85 backdrop-blur border border-slate-700/50 rounded-2xl p-5" style={{ boxShadow: "0 0 20px rgba(14,165,233,0.15)" }}>
            <div className="flex items-center justify-between mb-3"><span className="text-xs font-semibold text-sky-400 uppercase tracking-wider inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full inline-block bg-sky-500" /> Fibra Óptica</span><Cable className="w-6 h-6 text-sky-400" /></div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-slate-400">Backbone</span><span className="text-white font-mono">MM OM3 · 10 Gbps</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Pérdida</span><span className="font-mono"><span className="text-emerald-400">1.2</span> <span className="text-amber-400">/ 2.1</span> dB</span></div>
              <div className="flex justify-between"><span className="text-slate-400">RX óptico</span><span className="text-white font-mono">-18 dBm</span></div>
            </div>
          </div>
          <div className="bg-[#0f172a]/85 backdrop-blur border border-slate-700/50 rounded-2xl p-5" style={{ boxShadow: "0 0 20px rgba(139,92,246,0.15)" }}>
            <div className="flex items-center justify-between mb-3"><span className="text-xs font-semibold text-violet-400 uppercase tracking-wider inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full inline-block bg-violet-500" /> Zigbee / IoT</span><Antenna className="w-6 h-6 text-violet-400" /></div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-slate-400">Sensores</span><span className="text-white font-mono">12 · mesh</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Banda</span><span className="text-white font-mono">2.4 GHz</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Batería mín</span><span className="text-amber-400 font-mono">76%</span></div>
            </div>
          </div>
          <div className="bg-[#0f172a]/85 backdrop-blur border border-slate-700/50 rounded-2xl p-5" style={{ boxShadow: "0 0 20px rgba(34,211,238,0.12)" }}>
            <div className="flex items-center justify-between mb-3"><span className="text-xs font-semibold text-cyan-400 uppercase tracking-wider inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full inline-block bg-cyan-500" /> Bluetooth BLE</span><Radio className="w-6 h-6 text-cyan-400" /></div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-slate-400">Beacons</span><span className="text-white font-mono">1 · BLE 5.0</span></div>
              <div className="flex justify-between"><span className="text-slate-400">RSSI</span><span className="text-cyan-400 font-mono">-68 dBm</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Uso</span><span className="text-slate-300 font-mono">Presencia</span></div>
            </div>
          </div>
          <div className="bg-[#0f172a]/85 backdrop-blur border border-slate-700/50 rounded-2xl p-5" style={{ boxShadow: "0 0 20px rgba(244,63,94,0.15)" }}>
            <div className="flex items-center justify-between mb-3"><span className="text-xs font-semibold text-rose-400 uppercase tracking-wider inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full inline-block bg-rose-500" /> MQTT / Digital</span><Monitor className="w-6 h-6 text-rose-400" /></div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-slate-400">Broker</span><span className="text-white font-mono">Mosquitto · QoS 1</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Tópicos</span><span className="text-white font-mono">156</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Tráfico</span><span className="text-white font-mono">~380 msg/min</span></div>
            </div>
          </div>
          <div className="bg-[#0f172a]/85 backdrop-blur border border-slate-700/50 rounded-2xl p-5">
            <div className="flex items-center justify-between mb-3"><span className="text-xs font-semibold text-slate-400 uppercase tracking-wider inline-flex items-center gap-1.5"><Radio className="w-4 h-4" /> Señales Analógicas</span><Radio className="w-6 h-6 text-slate-400" /></div>
            <div className="space-y-2 text-sm">
              {analogSignals.map(s => (
                <div key={s.id}>
                  <div onClick={() => { setExpandedSignalDev(expandedSignalDev === s.id ? null : s.id); }}
                    className={"flex justify-between items-center cursor-pointer transition-all rounded px-1 py-0.5 " + (expandedSignalDev === s.id ? 'bg-indigo-500/10' : 'hover:bg-slate-800/30')}>
                    <span className="text-slate-300">{s.name}</span>
                    <span className={"px-2 py-0.5 rounded text-xs " + signalBadgeCls("mqtt")}>ANALÓGICA</span>
                  </div>
                  <div className="text-xs text-slate-500 pl-2">{s.protocol} · {s.location} · {s.data.signal_db ? s.data.signal_db + ' dB' : s.data.signal_ma ? s.data.signal_ma + ' mA' : s.data.signal_v ? s.data.signal_v + 'V' : ''}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </>;
    } else if (signalTab === "apartment") {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {buildingData.apartments.filter(a => a.id !== 'lobby').map(a => {
            const devs = deviceData[a.id] || [];
            const router = devs.find(d => d.type === 'network');
            const wifiDevs = devs.filter(d => d.protocol === 'wifi');
            const zigbeeDevs = devs.filter(d => d.protocol === 'zigbee');
            const ethDevs = devs.filter(d => d.protocol === 'ethernet');
            return (
              <div key={a.id} className="bg-[#0f172a]/85 backdrop-blur border border-slate-700/50 rounded-2xl p-5 transition-all">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-bold text-white">{a.name}</span>
                  <span className={"text-xs px-2 py-1 rounded-full " + statusBg(a.status) + " " + statusColor(a.status)}>{statusText(a.status)}</span>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2"><span className={"px-2 py-0.5 rounded text-xs " + signalBadgeCls("wifi")}>Wi-Fi</span><span className="text-slate-300">{wifiDevs.length} dispositivos · {router ? router.data.rssi + ' dBm' : 'N/A'}</span></div>
                  <div className="flex items-center gap-2"><span className={"px-2 py-0.5 rounded text-xs " + signalBadgeCls("zigbee")}>Zigbee</span><span className="text-slate-300">{zigbeeDevs.length} sensores IoT</span></div>
                  <div className="flex items-center gap-2"><span className={"px-2 py-0.5 rounded text-xs " + signalBadgeCls("ethernet")}>Ethernet</span><span className="text-slate-300">{ethDevs.length} dispositivos · {router ? router.data.bandwidth_mbps + ' Mbps' : 'N/A'}</span></div>
                  <div className="flex items-center gap-2"><span className={"px-2 py-0.5 rounded text-xs " + signalBadgeCls("ethernet")}>DIGITAL</span><span className="text-slate-300">100% señales digitales</span></div>
                </div>
                {router && router.protocol && (
                  <button onClick={() => navigateTo("apartment", a.id)}
                    className="mt-3 w-full text-xs text-indigo-400 hover:text-indigo-300 bg-indigo-500/5 hover:bg-indigo-500/10 border border-indigo-500/20 rounded-lg py-2 text-center transition-all">
                    <BarChart3 className="w-3.5 h-3.5 inline-block mr-1" /> Ver cadena de señal completa
                  </button>
                )}
              </div>
            );
          })}
        </div>
      );
    } else {
      let allDevs = [];
      let expandedSignalDevice = expandedSignalDev;
      buildingData.apartments.forEach(a => (deviceData[a.id] || []).forEach(d => allDevs.push({ ...d, apt: a.name })));
      return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-[#0f172a]/85 backdrop-blur border border-slate-700/50 rounded-2xl p-6">
            <h3 className="font-semibold text-white mb-4 inline-flex items-center gap-2"><Antenna className="w-5 h-5" /> Señal por Dispositivo (Alámbrica / Inalámbrica)</h3>
            <div className="space-y-3">
              {allDevs.map((d, i) => {
                const isWireless = d.protocol === 'wifi' || d.protocol === 'zigbee';
                const signalInfo = d.data.rssi ? `RSSI: ${d.data.rssi} dBm` : d.data.bandwidth_mbps ? `${d.data.bandwidth_mbps} Mbps` : d.data.signal_ma ? `${d.data.signal_ma} mA` : 'N/A';
                return (
                  <div key={i}>
                    <div onClick={() => setExpandedSignalDev(expandedSignalDevice === d.id ? null : d.id)}
                      className={"flex items-center gap-4 p-3 rounded-lg transition-all cursor-pointer " + (expandedSignalDevice === d.id ? 'bg-indigo-500/10 border border-indigo-500/30' : 'bg-slate-800/30 hover:bg-slate-800/60')}>
                      <div className={"w-10 h-10 rounded-lg " + (isWireless ? 'bg-violet-500/10' : 'bg-sky-500/10') + " flex items-center justify-center"}>{isWireless ? <Antenna className="w-5 h-5" /> : <Plug className="w-5 h-5" />}</div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-white text-sm">{d.name}</span>
                          <span className={"text-[10px] px-1.5 py-0.5 rounded " + signalBadgeCls(d.protocol)}>{signalBadgeText(d.protocol)}</span>
                          <span className={"text-[10px] px-1.5 py-0.5 rounded " + (d.signal_type === 'digital' ? signalBadgeCls("ethernet") : signalBadgeCls("mqtt"))}>{d.signal_type === 'digital' ? 'DIGITAL' : 'ANALÓGICA'}</span>
                          <span className="text-[10px] text-slate-500">{d.apt}</span>
                        </div>
                        <div className="text-xs text-slate-400 mt-0.5">{isWireless ? 'Inalámbrica' : 'Alámbrica'} · {signalInfo} · {d.power_w}W</div>
                      </div>
                      <div className={"text-xs " + (d.status === 'online' ? 'text-emerald-400' : d.status === 'warning' ? 'text-amber-400' : 'text-rose-400')}>{d.status.toUpperCase()}</div>
                    </div>
                    {expandedSignalDevice === d.id && isSignalInspectable(d) && (
                      <div className="mt-2 ml-14 mr-2 bg-slate-900/60 rounded-lg p-3 border border-indigo-500/20">
                        <SignalInspector device={d} embedded />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
          <div className="bg-[#0f172a]/85 backdrop-blur border border-slate-700/50 rounded-2xl p-6">
            <h3 className="font-semibold text-white mb-4 inline-flex items-center gap-2"><Search className="w-4 h-4" /> Referencia analógica</h3>
            <div className="space-y-3">
              {Object.entries(ANALOG_SIGNAL_META).map(([key, meta]) => (
                <div key={key} className="bg-slate-800/30 rounded-xl p-3 border border-slate-700/50">
                  <div className="text-sm font-semibold text-amber-400 mb-1.5">{meta.type}</div>
                  <div className="space-y-1 text-[11px] text-slate-400">
                    <div className="flex justify-between"><span>Formato</span><span className="text-slate-300">{meta.format}</span></div>
                    <div className="flex justify-between"><span>Nivel</span><span className="text-slate-300">{meta.vpp}</span></div>
                    <div className="flex justify-between"><span>Atenuación</span><span className="text-slate-300">{meta.atten}</span></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }
  };

  const renderAlerts = () => (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3"><AlertTriangle className="w-7 h-7 text-rose-400" /><div><h1 className="text-2xl font-bold text-white">Alertas</h1><p className="text-slate-400 text-sm mt-1">Eventos que requieren atención inmediata</p></div></div>
        <button onClick={ackAll} className="inline-flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 px-4 py-2 rounded-lg text-sm font-medium border border-slate-700 transition-all"><Check className="w-4 h-4" /> Reconocer todas</button>
      </div>
      <div className="space-y-3">
        {alerts.map(a => (
          <div key={a.id} className={"bg-[#0f172a]/85 backdrop-blur rounded-xl p-4 flex items-start gap-4 " + (a.severity === 'critical' ? 'border-l-4 border-l-rose-500' : 'border-l-4 border-l-amber-500')}>
                <div className="text-2xl">{renderAlertIcon(a.type, "w-6 h-6")}</div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-bold text-white">{a.title}</span>
                <span className={"text-[10px] px-2 py-0.5 rounded-full " + (a.severity === 'critical' ? 'bg-rose-500/10 text-rose-400' : 'bg-amber-500/10 text-amber-400')}>{a.severity === 'critical' ? 'CRÍTICO' : 'ADVERTENCIA'}</span>
              </div>
              <div className="text-sm text-slate-400">{a.desc}</div>
              <div className="text-xs text-slate-500 mt-2">{a.time} · {a.apt}</div>
            </div>
            {!a.acked && <button onClick={() => ackAlert(a.id)} className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1.5 rounded-lg text-xs border border-slate-700 transition-all">Ok</button>}
            {a.acked && <span className="inline-flex items-center gap-1 text-xs text-emerald-500 font-bold px-4"><Check className="w-3 h-3" /> Resuelto</span>}
          </div>
        ))}
      </div>
    </div>
  );

  const renderApartment = () => {
    const apt = buildingData.apartments.find(a => a.id === selectedApt);
    if (!apt) {
      return (
        <div className="text-center py-12 text-slate-400">
          <p>Departamento no encontrado.</p>
          <button onClick={() => navigateTo("building")} className="mt-4 text-indigo-400 hover:text-indigo-300 text-sm">← Volver al edificio</button>
        </div>
      );
    }
    const devs = deviceData[selectedApt] || [];
    const cost = costBob(apt.kwh_today);
    const st = apt.status;
    return (
      <div>
        <div className="flex items-center justify-between mb-6">
          <div><h1 className="text-2xl font-bold text-white">{apt.name}</h1><p className="text-slate-400 text-sm mt-1">Piso {apt.floor} — {devs.length} dispositivos · {apt.area_m2} m²</p></div>
          <button onClick={() => navigateTo("building")} className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-4 py-2 rounded-lg text-sm font-medium border border-slate-700 transition-all">← Volver</button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-[#0f172a]/85 backdrop-blur border border-slate-700/50 rounded-xl p-4 text-center"><div className="text-xs text-slate-400 mb-1">Estado</div><div className={"text-lg font-bold " + statusColor(st)}>{statusText(st)}</div></div>
          <div className="bg-[#0f172a]/85 backdrop-blur border border-slate-700/50 rounded-xl p-4 text-center"><div className="text-xs text-slate-400 mb-1">Consumo hoy</div><div className="text-lg font-bold text-amber-400">{apt.kwh_today} kWh</div></div>
          <div className="bg-[#0f172a]/85 backdrop-blur border border-slate-700/50 rounded-xl p-4 text-center"><div className="text-xs text-slate-400 mb-1">Costo hoy</div><div className="text-lg font-bold text-white">{cost} BOB</div></div>
          <div className="bg-[#0f172a]/85 backdrop-blur border border-slate-700/50 rounded-xl p-4 text-center"><div className="text-xs text-slate-400 mb-1">Potencia</div><div className="text-lg font-bold text-sky-400">{apt.power_kw} kW</div></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {devs.map(d => {
            const dst = d.status;
            const dCost = costBob(d.power_w * 24 / 1000);
            const isExpanded = expandedAptDev === d.id;
            return (
              <div key={d.id}>
                <div onClick={() => setExpandedAptDev(isExpanded ? null : d.id)}
                  className={"bg-[#0f172a]/85 backdrop-blur border border-slate-700/50 rounded-xl p-4 transition-all cursor-pointer " + (isExpanded ? 'border-indigo-500/40 bg-indigo-500/5' : 'hover:border-indigo-500/30')}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      {d.type === 'network' ? <Antenna className="w-5 h-5" /> : d.type === 'security' ? <Shield className="w-5 h-5" /> : d.type === 'energy' ? <Zap className="w-5 h-5" /> : d.type === 'automation' ? <Lightbulb className="w-5 h-5" /> : <Thermometer className="w-5 h-5" />}
                      <span className="font-semibold text-white text-sm">{d.name}</span>
                    </div>
                    <span className={"text-[10px] px-2 py-0.5 rounded-full " + signalBadgeCls(d.protocol)}>{signalBadgeText(d.protocol)}</span>
                  </div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className={"text-[10px] px-1.5 py-0.5 rounded " + (d.signal_type === 'digital' ? signalBadgeCls("ethernet") : signalBadgeCls("mqtt"))}>{d.signal_type === 'digital' ? 'DIGITAL' : 'ANALÓGICA'}</span>
                    <span className={"text-xs " + (dst === 'online' ? 'text-emerald-400' : dst === 'warning' ? 'text-amber-400' : 'text-rose-400')}>● {dst.toUpperCase()}</span>
                    <span className="text-xs text-slate-500">{d.power_w}W · ~{dCost} BOB/día</span>
                  </div>
                  <DeviceMetricPreview device={d} />
                  {!isExpanded && isSignalInspectable(d) && (
                    <p className="text-[10px] text-slate-600 mt-2">Clic para inspector de señal</p>
                  )}
                </div>
                {isExpanded && isSignalInspectable(d) && (
                  <div className="bg-slate-900/60 rounded-lg p-3 border border-indigo-500/20 -mt-1 mb-1">
                    <SignalInspector device={d} embedded />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 flex">
      <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col fixed h-screen z-50">
        <div className="p-6 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center"><Building className="w-5 h-5 text-white" /></div>
            <div><div className="font-bold text-white text-sm tracking-wide">Análisis de Señales</div><div className="text-xs text-slate-500">Red Smart Home · Grupo 7</div></div>
          </div>
        </div>
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto" style={{ scrollbarWidth: "thin", scrollbarColor: "#334155 transparent" }}>
          <NavItem icon={BarChart3} label="Dashboard" onClick={() => navigateTo("dashboard")} isActive={currentView === "dashboard"} />
          <NavItem icon={Network} label="Red y Arquitectura" onClick={() => navigateTo("network")} isActive={currentView === "network"} />
          <NavItem icon={Antenna} label="Señales" onClick={() => navigateTo("signals")} isActive={currentView === "signals"} />
          <NavItem icon={Shuffle} label="Flujo de Señal" onClick={() => navigateTo("flow")} isActive={currentView === "flow"} />
          <NavItem icon={Cpu} label="Simulación" onClick={() => navigateTo("simulation")} isActive={currentView === "simulation"} />
          <NavItem icon={Building} label="Edificio" onClick={() => navigateTo("building")} isActive={currentView === "building" || currentView === "apartment"} />
          <NavItem icon={Wifi} label="Ancho de Banda" onClick={() => navigateTo("bandwidth")} isActive={currentView === "bandwidth"} />
          <NavItem icon={Bell} label="Alertas técnicas" onClick={() => navigateTo("alerts")} isActive={currentView === "alerts"} badge={activeAlertsCount} />
        </nav>
        <div className="p-4 border-t border-slate-800 text-xs text-slate-600 text-center">Proyecto ASyS · UPDS<br />{buildingData.location}</div>
      </aside>
      <main className="ml-64 flex-1 p-8 min-h-screen">
        {currentView === "dashboard" && renderDashboard()}
        {currentView === "building" && renderBuilding()}
        {currentView === "apartment" && renderApartment()}

        {currentView === "energy" && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3"><Zap className="w-7 h-7 text-amber-400" /><div><h1 className="text-2xl font-bold text-white">Energía & Costos</h1><p className="text-slate-400 text-sm mt-1">Monitoreo de consumo eléctrico y cálculo de costos en Bolivianos (BOB)</p></div></div>
              <div className="flex items-center gap-2 bg-slate-800 px-4 py-2 rounded-lg border border-slate-700">
                <span className="text-sm text-slate-400">Tarifa:</span><span className="text-sm font-bold text-emerald-400">{TARIFA_BOB} BOB/kWh</span><span className="text-xs text-slate-500">(Residencial Bolivia)</span>
              </div>
            </div>
            <div className="flex gap-6 border-b border-slate-800 mb-6">
              <button onClick={() => setEnergyTab("building")} className={"inline-flex items-center gap-1.5 pb-3 text-sm font-medium transition-all border-b-2 " + (energyTab === "building" ? "border-indigo-500 text-slate-200" : "border-transparent text-slate-500 hover:text-slate-300")}><Building className="w-4 h-4" /> Edificio</button>
              <button onClick={() => setEnergyTab("apartment")} className={"inline-flex items-center gap-1.5 pb-3 text-sm font-medium transition-all border-b-2 " + (energyTab === "apartment" ? "border-indigo-500 text-slate-200" : "border-transparent text-slate-500 hover:text-slate-300")}><Home className="w-4 h-4" /> Por Departamento</button>
              <button onClick={() => setEnergyTab("device")} className={"inline-flex items-center gap-1.5 pb-3 text-sm font-medium transition-all border-b-2 " + (energyTab === "device" ? "border-indigo-500 text-slate-200" : "border-transparent text-slate-500 hover:text-slate-300")}><Plug className="w-4 h-4" /> Por Dispositivo</button>
            </div>
            {renderEnergy()}
          </div>
        )}

        {currentView === "bandwidth" && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3"><Wifi className="w-7 h-7 text-sky-400" /><div><h1 className="text-2xl font-bold text-white">Ancho de Banda</h1><p className="text-slate-400 text-sm mt-1">Monitoreo de tráfico de red a todos los niveles</p></div></div>
            </div>
            <div className="flex gap-6 border-b border-slate-800 mb-6">
              <button onClick={() => setBwTab("building")} className={"inline-flex items-center gap-1.5 pb-3 text-sm font-medium transition-all border-b-2 " + (bwTab === "building" ? "border-indigo-500 text-slate-200" : "border-transparent text-slate-500 hover:text-slate-300")}><Building className="w-4 h-4" /> Edificio</button>
              <button onClick={() => setBwTab("apartment")} className={"inline-flex items-center gap-1.5 pb-3 text-sm font-medium transition-all border-b-2 " + (bwTab === "apartment" ? "border-indigo-500 text-slate-200" : "border-transparent text-slate-500 hover:text-slate-300")}><Home className="w-4 h-4" /> Por Departamento</button>
              <button onClick={() => setBwTab("device")} className={"inline-flex items-center gap-1.5 pb-3 text-sm font-medium transition-all border-b-2 " + (bwTab === "device" ? "border-indigo-500 text-slate-200" : "border-transparent text-slate-500 hover:text-slate-300")}><Plug className="w-4 h-4" /> Por Dispositivo</button>
            </div>
            {renderBandwidth()}
          </div>
        )}

        {currentView === "signals" && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3"><Antenna className="w-7 h-7 text-violet-400" /><div><h1 className="text-2xl font-bold text-white">Señales</h1><p className="text-slate-400 text-sm mt-1">Monitoreo de señales alámbricas e inalámbricas por nivel</p></div></div>
            </div>
            <div className="flex gap-6 border-b border-slate-800 mb-6">
              <button onClick={() => setSignalTab("building")} className={"inline-flex items-center gap-1.5 pb-3 text-sm font-medium transition-all border-b-2 " + (signalTab === "building" ? "border-indigo-500 text-slate-200" : "border-transparent text-slate-500 hover:text-slate-300")}><Building className="w-4 h-4" /> Edificio</button>
              <button onClick={() => setSignalTab("apartment")} className={"inline-flex items-center gap-1.5 pb-3 text-sm font-medium transition-all border-b-2 " + (signalTab === "apartment" ? "border-indigo-500 text-slate-200" : "border-transparent text-slate-500 hover:text-slate-300")}><Home className="w-4 h-4" /> Por Departamento</button>
              <button onClick={() => setSignalTab("device")} className={"inline-flex items-center gap-1.5 pb-3 text-sm font-medium transition-all border-b-2 " + (signalTab === "device" ? "border-indigo-500 text-slate-200" : "border-transparent text-slate-500 hover:text-slate-300")}><Plug className="w-4 h-4" /> Por Dispositivo</button>
            </div>
            {renderSignals()}

            <OscilloscopePanel
              device={scopeDev}
              faseOnda={faseOnda}
              activeScenarioId={expandedSignalDev ? null : waveScenarioId}
              onScenarioSelect={(id) => {
                setExpandedSignalDev(null);
                setWaveScenarioId(id || "wifi_excellent");
              }}
              onClearDevice={() => setExpandedSignalDev(null)}
            />
          </div>
        )}

        {currentView === "network" && <NetworkView />}
        {currentView === "simulation" && <SimulationView />}
        {currentView === "flow" && <SignalFlowView key={`flow-${currentView}-${faseOnda}`} faseOnda={faseOnda} />}
        {currentView === "alerts" && renderAlerts()}
      </main>
    </div>
  );
}
