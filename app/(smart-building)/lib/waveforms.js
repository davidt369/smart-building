import { createPrng, deviceSeed } from "./prng";

function buildPath(points) {
  return "M " + points.join(" L ");
}

/** 0 = señal fuerte, 1 = muy debilitada (RSSI, atenuación, SNR, errores). */
export function getSignalAttenuation(device) {
  if (!device?.data) return { factor: 0, reasons: [] };
  const d = device.data;
  const reasons = [];
  let factor = 0;

  if (d.rssi != null) {
    const loss = Math.min(1, Math.max(0, (-48 - d.rssi) / 45));
    if (loss > 0.15) reasons.push(`RSSI ${d.rssi} dBm (pérdida en trayectoria)`);
    factor = Math.max(factor, loss);
  }
  if (d.path_loss_db != null) {
    const loss = Math.min(1, d.path_loss_db / 95);
    reasons.push(`FSPL ~${d.path_loss_db} dB`);
    factor = Math.max(factor, loss);
  }
  if (d.attenuation_db != null) {
    const loss = Math.min(1, d.attenuation_db / 25);
    reasons.push(`Atenuación cable/medio ${d.attenuation_db} dB`);
    factor = Math.max(factor, loss);
  }
  if (d.signal_db != null && d.noise_db != null) {
    const snr = d.signal_db - d.noise_db;
    const loss = Math.min(1, Math.max(0, (22 - snr) / 22));
    if (loss > 0.2) reasons.push(`SNR ~${snr} dB (ruido/interferencia)`);
    factor = Math.max(factor, loss);
  }
  if (d.crc_errors > 0) {
    const loss = Math.min(1, d.crc_errors / 28);
    reasons.push(`${d.crc_errors} errores CRC (integridad)`);
    factor = Math.max(factor, loss);
  }
  if (d.noise_dbm != null && d.rssi != null) {
    const margin = d.rssi - d.noise_dbm;
    if (margin < 15) {
      const loss = Math.min(1, (15 - margin) / 15);
      reasons.push(`Margen RF ${margin} dB (ruido de piso)`);
      factor = Math.max(factor, loss);
    }
  }
  if (d.signal_ma != null && d.signal_ma < 5.5) {
    factor = Math.max(factor, 0.75);
    reasons.push(`Lazo 4-20 mA en ${d.signal_ma} mA (cable largo o fallo)`);
  }
  if (d.signal_v != null && d.signal_v < 1) {
    factor = Math.max(factor, 0.6);
    reasons.push(`Tensión ${d.signal_v} V (caída resistiva)`);
  }
  return { factor: Math.min(1, factor), reasons: [...new Set(reasons)] };
}

export function genFiberOptical(device, faseOnda = 0) {
  const rng = createPrng(deviceSeed(device) + 7 + Math.floor(faseOnda * 10));
  const bw = device?.data?.lan_mbps || 10000;
  const { factor: atten } = getSignalAttenuation(device);
  const pulseWidth = Math.max(12, Math.min(60, 80000 / bw));
  const scroll = (faseOnda / (Math.PI * 2)) * pulseWidth * 4;
  const noiseLvl = 0.02 + atten * 0.12 + (device?.data?.rssi ? Math.abs(device.data.rssi) / 140 : 0);
  const amp = 30 * (1 - atten * 0.55);
  const pts = [];
  for (let x = 0; x <= 400; x += 2) {
    const sx = x + scroll;
    const bit = Math.floor(sx / pulseWidth) % 2;
    const t = (x % pulseWidth) / pulseWidth;
    const transition = pulseWidth * 0.15;
    const edge =
      t < transition / pulseWidth
        ? Math.sin((t / (transition / pulseWidth)) * (Math.PI / 2))
        : t > 1 - transition / pulseWidth
          ? Math.sin(((1 - t) / (transition / pulseWidth)) * (Math.PI / 2))
          : 1;
    let y = bit ? 50 - amp * edge : 50 + 5;
    y += (rng() - 0.5) * noiseLvl * 40;
    pts.push(`${x},${y}`);
  }
  return buildPath(pts);
}

export function genEthernetPAM5(device, faseOnda = 0) {
  const rng = createPrng(deviceSeed(device) + 11 + Math.floor(faseOnda * 8));
  const bw = device?.data?.bandwidth_mbps || 100;
  const { factor: atten } = getSignalAttenuation(device);
  const symbolRate = Math.max(5, Math.min(40, 4000 / bw));
  const scroll = Math.floor((faseOnda / (Math.PI * 2)) * symbolRate);
  const errRate = device?.data?.crc_errors || 0;
  const glitchProb = Math.min(0.45, errRate / 50 + atten * 0.25);
  const scale = 1 - atten * 0.4;
  const levels = [-35, -18, 0, 18, 35].map((l) => l * scale);
  const pts = [];
  let lastLvl = 2;
  for (let x = 0; x <= 400; x += 4) {
    const sx = x + scroll;
    if (sx % symbolRate === 0) lastLvl = Math.floor(rng() * 5);
    let y = 50 + levels[lastLvl];
    if (rng() < glitchProb) y += (rng() - 0.5) * 20;
    pts.push(`${x},${y}`);
  }
  return buildPath(pts);
}

export function genWifiCarrier(device, faseOnda) {
  const rng = createPrng(deviceSeed(device) + 3 + Math.floor(faseOnda * 6));
  const rssi = device?.data?.rssi || -60;
  const { factor: atten } = getSignalAttenuation(device);
  const errBoost = device?.data?.crc_errors ? Math.min(0.35, device.data.crc_errors / 35) : 0;
  const noiseMult = Math.min(0.65, Math.max(0.05, (-rssi - 30) / 120) + errBoost + atten * 0.35);
  const amp = 30 * (1 - atten * 0.5);
  const freq = device?.data?.channel
    ? device.data.channel <= 3
      ? 0.06
      : device.data.channel <= 8
        ? 0.08
        : 0.1
    : 0.08;
  const pts = [];
  for (let x = 0; x <= 400; x += 4) {
    let y = 50 + Math.sin(x * freq + faseOnda) * (amp - noiseMult * 10);
    y += (rng() - 0.5) * noiseMult * 50;
    pts.push(`${x},${y}`);
  }
  return buildPath(pts);
}

export function genAnalogWave(device, faseOnda) {
  const rng = createPrng(deviceSeed(device) + 19 + Math.floor(faseOnda * 4));
  const { factor: atten } = getSignalAttenuation(device);
  const ampScale = 1 - atten * 0.45;
  const type = device?.protocol;
  const pts = [];
  for (let x = 0; x <= 400; x += 4) {
    const t = x / 400;
    let y = 50;
    if (type === "coaxial") {
      const sync = t < 0.04 ? -20 * ampScale : t < 0.08 ? 15 * ampScale : 0;
      y += Math.sin(t * Math.PI * 6 + faseOnda * 0.2) * 20 * ampScale + sync + Math.sin(t * Math.PI * 0.5 + faseOnda) * 5;
    } else if (type === "4-20mA") {
      const mA = device?.data?.signal_ma || 12;
      y += ((mA - 4) / 16 - 0.5) * 40 * ampScale + Math.sin(t * Math.PI * 1.5 + faseOnda) * 3;
    } else if (type === "0-10V") {
      const v = device?.data?.signal_v || 5;
      y += (v / 10 - 0.5) * 40 * ampScale + Math.sin(t * Math.PI * 2 + faseOnda) * 2;
    } else if (type === "2-hilos") {
      y += Math.sin(t * Math.PI * 2 + faseOnda) * 25 * ampScale + Math.sin(t * Math.PI * 0.3) * 10;
    } else if (type === "12V AC") {
      y += Math.sin(t * Math.PI * 4 + faseOnda) * 30 * ampScale;
    } else {
      y += Math.sin(t * Math.PI * 3 + faseOnda * 0.15) * 20 * ampScale + Math.sin(t * Math.PI * 0.7 + faseOnda) * 15;
    }
    y += (rng() - 0.5) * (3 + atten * 12);
    pts.push(`${x},${y}`);
  }
  return buildPath(pts);
}

export function genFiberNRZ(device, faseOnda = 0) {
  const bw = device?.data?.lan_mbps || 10000;
  const { factor: atten } = getSignalAttenuation(device);
  const bitW = Math.max(6, Math.min(40, 40000 / bw));
  const scroll = (faseOnda / (Math.PI * 2)) * bitW * 3;
  const hi = 25 + atten * 8;
  const lo = 75 - atten * 8;
  const pts = [];
  for (let x = 0; x <= 400; x += 2) {
    const bit = Math.floor((x + scroll) / bitW) % 2;
    pts.push(`${x},${bit ? hi : lo}`);
  }
  return buildPath(pts);
}

export function genEthernetLogic(device, faseOnda = 0) {
  const rng = createPrng(deviceSeed(device) + 23 + Math.floor(faseOnda * 7));
  const bw = device?.data?.bandwidth_mbps || 100;
  const { factor: atten } = getSignalAttenuation(device);
  const pktLen = Math.max(10, Math.min(50, 5000 / bw));
  const scroll = Math.floor((faseOnda / (Math.PI * 2)) * pktLen);
  const errRate = device?.data?.crc_errors || 0;
  const glitchProb = Math.min(0.4, errRate / 40 + atten * 0.2);
  const hi = 25 + atten * 6;
  const lo = 75 - atten * 6;
  const pts = [];
  let high = true;
  for (let x = 0; x <= 400; x += 2) {
    const sx = x + scroll;
    if (sx % pktLen === 0) high = !high;
    let y = high ? hi : lo;
    if (rng() < glitchProb) {
      y += (rng() - 0.5) * 25;
      high = !high;
    }
    pts.push(`${x},${y}`);
  }
  return buildPath(pts);
}

export function genDigitalPulses(device, faseOnda = 0) {
  const rng = createPrng(deviceSeed(device) + 31 + Math.floor(faseOnda * 5));
  const bw = device?.data?.bandwidth_mbps || 50;
  const { factor: atten } = getSignalAttenuation(device);
  const pulseW = Math.max(10, Math.min(50, 4000 / Math.max(1, bw)));
  const scroll = (faseOnda / (Math.PI * 2)) * pulseW * 2;
  const rssi = device?.data?.rssi || -60;
  const glitchProb = Math.min(0.45, (-rssi - 40) / 150 + atten * 0.25);
  const hi = 25 + atten * 5;
  const lo = 75 - atten * 5;
  const pts = [];
  let high = true;
  for (let x = 0; x <= 400; x += 2) {
    const phaseX = x + scroll;
    const seg = Math.floor(phaseX / pulseW);
    if (seg % 2 === 0) high = true;
    else high = false;
    let y = high ? hi : lo;
    if (rng() < glitchProb) y += (rng() - 0.5) * 22;
    pts.push(`${x},${y}`);
  }
  return buildPath(pts);
}

export function getWavePaths(dev, faseOnda) {
  if (!dev) {
    return {
      rf: genWifiCarrier(null, faseOnda),
      logic: genDigitalPulses(null, faseOnda),
      rfColor: "#10b981",
      logicColor: "#3b82f6",
      rfTitle: "Osciloscopio RF",
      rfBadge: "2.4 GHz",
      rfDesc: "Selecciona un dispositivo para ver su forma de onda",
      logicTitle: "Analizador Lógico",
      logicBadge: "Digital",
      logicDesc: "Selecciona un dispositivo para ver su trama digital",
    };
  }

  const proto = dev.protocol;
  const col = { wifi: "#10b981", zigbee: "#8b5cf6", ethernet: "#f59e0b", fiber: "#06b6d4", mqtt: "#f43f5e", ble: "#22d3ee" }[proto] || "#10b981";
  const isAnalog = dev.signal_type === "analog";
  const isWireless = proto === "wifi" || proto === "zigbee" || proto === "ble";
  const isFiber = proto === "fiber";
  const isEth = proto === "ethernet";

  if (isAnalog) {
    const { reasons: attenReasons } = getSignalAttenuation(dev);
    const attenNote =
      attenReasons.length ? ` · ${attenReasons.slice(0, 2).join("; ")}` : "";
    const signalLabel = dev?.data?.signal_ma
      ? `${dev.data.signal_ma} mA`
      : dev?.data?.signal_v
        ? `${dev.data.signal_v}V`
        : dev?.data?.signal_db
          ? `${dev.data.signal_db} dB`
          : "Tiempo Real";
    return {
      rf: genAnalogWave(dev, faseOnda),
      logic: genDigitalPulses(dev, faseOnda),
      rfColor: col,
      logicColor: "#3b82f6",
      rfTitle: "Osciloscopio Analógico",
      rfBadge: signalLabel,
      rfDesc: `Forma de onda de ${dev.name} (${dev.protocol})${attenNote}`,
      logicTitle: "Muestreo ADC",
      logicBadge: "ADC 10-12 bits",
      logicDesc: `Digitalización de ${dev.name}${attenNote}`,
    };
  }
  const { factor: atten, reasons: attenReasons } = getSignalAttenuation(dev);
  const attenNote =
    atten > 0.2 && attenReasons.length
      ? ` · Debilitamiento: ${attenReasons.slice(0, 2).join("; ")}`
      : "";

  if (isFiber) {
    const bw = dev?.data?.lan_mbps || dev?.data?.wan_mbps || 10000;
    return {
      rf: genFiberOptical(dev, faseOnda),
      logic: genFiberNRZ(dev, faseOnda),
      rfColor: col,
      logicColor: col,
      rfTitle: "Osciloscopio Óptico",
      rfBadge: bw >= 10000 ? "10G Base-SR" : "1G",
      rfDesc: `Pulsos NRZ ópticos — ${dev.name}${attenNote}`,
      logicTitle: "Analizador Lógico Óptico",
      logicBadge: "NRZ",
      logicDesc: `Trama ${bw >= 10000 ? "10GBASE-SR" : "1000BASE-LX"}${attenNote}`,
    };
  }
  if (isEth) {
    const bw = dev?.data?.bandwidth_mbps || 100;
    return {
      rf: genEthernetPAM5(dev, faseOnda),
      logic: genEthernetLogic(dev, faseOnda),
      rfColor: col,
      logicColor: col,
      rfTitle: "Osciloscopio de Cobre",
      rfBadge: bw >= 1000 ? "1000BASE-T" : "100BASE-TX",
      rfDesc: `PAM-5/MLT-3 Cat6 — ${bw} Mbps${attenNote}`,
      logicTitle: "Analizador Lógico Ethernet",
      logicBadge: "PAM-5",
      logicDesc: `Trama digital ${dev.name}${attenNote}`,
    };
  }
  if (isWireless) {
    const rssi = dev?.data?.rssi || -60;
    return {
      rf: genWifiCarrier(dev, faseOnda),
      logic: genDigitalPulses(dev, faseOnda),
      rfColor: col,
      logicColor: col,
      rfTitle: proto === "ble" ? "Osciloscopio BLE" : "Osciloscopio RF",
      rfBadge: proto === "zigbee" ? "2.4 GHz Zigbee" : proto === "ble" ? "2.4 GHz BLE" : `CH ${dev?.data?.channel || "—"}`,
      rfDesc: `${dev.name} · RSSI ${rssi} dBm${attenNote}`,
      logicTitle: "Analizador Lógico",
      logicBadge: proto === "zigbee" ? "802.15.4" : proto === "ble" ? "BLE 5.0" : "802.11",
      logicDesc: `Trama digital ${dev.name}${attenNote}`,
    };
  }
  return {
    rf: genWifiCarrier(dev, faseOnda),
    logic: genDigitalPulses(dev, faseOnda),
    rfColor: col,
    logicColor: "#3b82f6",
    rfTitle: "Osciloscopio",
    rfBadge: "Digital",
    rfDesc: dev.name,
    logicTitle: "Analizador Lógico",
    logicBadge: "Digital",
    logicDesc: dev.name,
  };
}
