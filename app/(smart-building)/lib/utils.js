export const TARIFA_BOB = 0.65;

export function fmtNum(n, d = 1) {
  return Number(n).toFixed(d);
}

export function costBob(kwh) {
  return fmtNum(kwh * TARIFA_BOB, 2);
}

export function barColor(pct) {
  return pct < 50 ? "bg-emerald-500" : pct < 80 ? "bg-amber-500" : "bg-rose-500";
}

export function statusColor(s) {
  return s === "normal" ? "text-emerald-400" : s === "warning" ? "text-amber-400" : "text-rose-400";
}

export function statusBg(s) {
  return s === "normal"
    ? "bg-emerald-500/10 border-emerald-500/20"
    : s === "warning"
      ? "bg-amber-500/10 border-amber-500/20"
      : "bg-rose-500/10 border-rose-500/20";
}

export function statusText(s) {
  return s === "normal" ? "Normal" : s === "warning" ? "Advertencia" : "Crítico";
}

export function signalBadgeCls(protocol) {
  const map = {
    wifi: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30",
    ethernet: "text-amber-400 bg-amber-500/10 border-amber-500/30",
    fiber: "text-sky-400 bg-sky-500/10 border-sky-500/30",
    zigbee: "text-violet-400 bg-violet-500/10 border-violet-500/30",
    mqtt: "text-rose-400 bg-rose-500/10 border-rose-500/30",
    ble: "text-cyan-400 bg-cyan-500/10 border-cyan-500/30",
    coaxial: "text-orange-400 bg-orange-500/10 border-orange-500/30",
    "2-hilos": "text-slate-300 bg-slate-500/10 border-slate-500/30",
    "4-20mA": "text-yellow-400 bg-yellow-500/10 border-yellow-500/30",
    "0-10V": "text-lime-400 bg-lime-500/10 border-lime-500/30",
    "12V AC": "text-pink-400 bg-pink-500/10 border-pink-500/30",
  };
  return map[protocol] || "text-cyan-400 bg-cyan-500/10 border-cyan-500/30";
}

export function signalBadgeText(protocol) {
  const map = {
    wifi: "Wi-Fi",
    ethernet: "Ethernet",
    fiber: "Fibra",
    zigbee: "Zigbee",
    mqtt: "MQTT",
    ble: "BLE",
    coaxial: "Coaxial",
    "2-hilos": "2 hilos",
    "4-20mA": "4-20 mA",
    "0-10V": "0-10 V",
    "12V AC": "12V AC",
  };
  return map[protocol] || (protocol || "").toUpperCase();
}

export function oscColor(protocol) {
  const map = { wifi: "#10b981", zigbee: "#8b5cf6", ethernet: "#f59e0b", fiber: "#06b6d4", mqtt: "#f43f5e", ble: "#22d3ee" };
  return map[protocol] || "#10b981";
}
