export const signalMedia = {
  ethernet: {
    label: "Ethernet sobre UTP Cat6",
    medium: "Cobre — Par Trenzado No Blindado (UTP)",
    impedance: "100 Ω ± 15%",
    encoding: "PAM-5 (1000BASE-T) / MLT-3 (100BASE-TX)",
    freq: "125 MHz (Gigabit) / 31.25 MHz (FastEth)",
    voltage: "±1.0 V diferencial",
    bitsPerSymbol: "2 bits/par (4 pares = 8 bits/sim)",
    attenPerM: "0.5 dB/10m @ 100MHz",
    maxLength: "100 m",
    nextMin: "44 dB @ 100MHz",
    returnLoss: "20 dB @ 100MHz",
    ber: "< 10⁻¹²",
    latencyPerHop: "1-2 μs",
    noiseImmunity: "Alta (balance diferencial)",
    signalType: "Digital — Trama Ethernet",
    protocolStack: "IEEE 802.3 — CSMA/CD → Full Duplex",
    txPowerDbm: null,
    noiseFloorDbm: null,
  },
  wifi: {
    label: "Wi-Fi 802.11ac",
    medium: "Radiofrecuencia — Espacio Libre",
    impedance: "50 Ω",
    encoding: "OFDM — 256-QAM adaptativo",
    freq: "2.4 GHz / 5 GHz",
    voltage: "—",
    attenPerM: "FSPL: 32.4 + 20·log₁₀(f) + 20·log₁₀(d)",
    maxLength: "30-50 m interiores",
    ber: "~10⁻⁶",
    latencyPerHop: "3-10 ms",
    noiseImmunity: "Media",
    signalType: "Digital — 802.11 PLCP + PPDU",
    protocolStack: "IEEE 802.11 — CSMA/CA",
    txPowerDbm: "20 dBm",
    noiseFloorDbm: "-87 a -95 dBm",
  },
  zigbee: {
    label: "Zigbee 3.0 (802.15.4)",
    medium: "RF Mesh 2.4 GHz",
    impedance: "50 Ω",
    encoding: "O-QPSK + DSSS",
    freq: "2.4 GHz CH 11-26",
    attenPerM: "FSPL + ~15 dB/muro",
    maxLength: "10-20 m (mesh extiende)",
    ber: "~10⁻⁵",
    latencyPerHop: "10-30 ms",
    noiseImmunity: "Alta (DSSS)",
    signalType: "Digital — 802.15.4",
    protocolStack: "802.15.4 → Zigbee NWK → ZCL",
    txPowerDbm: "8 dBm",
    noiseFloorDbm: "-92 dBm",
  },
  ble: {
    label: "Bluetooth Low Energy 5.0",
    medium: "RF 2.4 GHz ISM",
    impedance: "50 Ω",
    encoding: "GFSK / LE Coded PHY",
    freq: "2.4 GHz (40 canales 2 MHz)",
    attenPerM: "FSPL + pérdidas corporales/obstáculos",
    maxLength: "10-30 m (interior)",
    ber: "~10⁻⁵",
    latencyPerHop: "3-6 ms (conexión)",
    noiseImmunity: "Media-Alta (salto adaptativo)",
    signalType: "Digital — Paquetes BLE",
    protocolStack: "BLE LL → L2CAP → GATT",
    txPowerDbm: "0 a +8 dBm",
    noiseFloorDbm: "-96 dBm",
  },
  fiber: {
    label: "Fibra Óptica MM OM3 (10GBase-SR)",
    medium: "Vidrio 50/125 μm",
    impedance: "—",
    encoding: "NRZ (64B/66B para 10G)",
    freq: "λ = 850 nm / 1310 nm",
    attenPerM: "0.5 dB/km @ 850nm",
    maxLength: "300 m (OM3 @ 10G)",
    ber: "< 10⁻¹²",
    latencyPerHop: "~4.9 μs/km",
    noiseImmunity: "Máxima (inmune EMI)",
    signalType: "Digital — Pulsos ópticos",
    protocolStack: "IEEE 802.3ae 10GBASE-SR",
    txPowerDbm: "-2.0 dBm",
    noiseFloorDbm: "-18 dBm (RX)",
  },
  mqtt: {
    label: "MQTT sobre TCP/IP",
    medium: "Capa aplicación (sobre IP)",
    encoding: "UTF-8 → TCP → IP",
    freq: "— (depende del medio físico)",
    attenPerM: "—",
    latencyPerHop: "1-5 ms (broker)",
    signalType: "Digital — JSON/TCP",
    protocolStack: "MQTT 3.1.1 → TCP → IP",
    txPowerDbm: null,
    noiseFloorDbm: null,
  },
};

/** Claves alineadas con analogSignals.protocol */
export const signalMediaAnalog = {
  coaxial: {
    label: "CCTV Analógico CVBS (PAL)",
    medium: "Coaxial RG-59 75 Ω",
    encoding: "PAL/NTSC — AM",
    freq: "~5 MHz ancho de banda video",
    voltage: "1 Vpp + 0.3 Vpp sync",
    snr: "> 48 dB",
    attenPer100m: "5 dB @ 5 MHz",
    maxLength: "200-300 m",
    interference: "Loop de tierra, 50/60 Hz",
    signalType: "Analógica — Tensión continua",
  },
  "2-hilos": {
    label: "Interfono 2 Hilos",
    medium: "Par de cobre 2 hilos",
    encoding: "AM/FM banda base",
    freq: "300 Hz — 3.4 kHz",
    voltage: "12 V DC fantasma",
    snr: "> 40 dB",
    maxLength: "500 m típico",
    interference: "Crosstalk — par balanceado",
    signalType: "Analógica — Audio",
  },
  "4-20mA": {
    label: "Sensor 4-20 mA",
    medium: "Par 2 hilos 18-22 AWG",
    encoding: "4-20 mA DC proporcional",
    voltage: "12-24 V DC lazo",
    range: "4 mA = 0% ; 20 mA = 100%",
    accuracy: "±0.5%",
    maxLength: "> 1000 m",
    interference: "Inductiva — cable blindado",
    signalType: "Analógica — Corriente",
  },
  "0-10V": {
    label: "Sensor 0-10 V DC",
    medium: "Par 3 hilos",
    encoding: "0-10 V DC lineal",
    voltage: "0-10 V señal ; 24 V alim.",
    accuracy: "±1%",
    maxLength: "50-100 m",
    interference: "Captación capacitiva",
    signalType: "Analógica — Tensión",
  },
  "12V AC": {
    label: "Timbre 12V AC",
    medium: "Par 2 hilos",
    encoding: "Sinusoidal 50 Hz",
    voltage: "12 V RMS",
    freq: "50 Hz",
    maxLength: "100 m",
    interference: "Caida resistiva",
    signalType: "Analógica — AC",
  },
};

export const ANALOG_SIGNAL_META = {
  coaxial: { type: "Video CVBS", format: "PAL", impedance: "75 Ω", vpp: "1.0 V", freq: "~5 MHz", snr: ">48 dB", atten: "5 dB/100m" },
  "2-hilos": { type: "Audio Analógico", format: "AM/FM", impedance: "600 Ω", vpp: "0.5-1.0 V", freq: "300 Hz-3.4 kHz", snr: ">40 dB", atten: "0.5 dB/km" },
  "4-20mA": { type: "Lazo 4-20mA", format: "DC", impedance: "250 Ω", vpp: "4-20 mA", freq: "DC ~10 Hz", snr: ">60 dB", atten: "0.1%/100m" },
  "0-10V": { type: "0-10V DC", format: "Lineal", impedance: ">10 kΩ", vpp: "0-10 V", freq: "DC ~100 Hz", snr: ">50 dB", atten: "0.5 V/100m" },
  "12V AC": { type: "Timbre AC", format: "50 Hz", impedance: "8-16 Ω", vpp: "12 V RMS", freq: "50 Hz", snr: "—", atten: "2 V/100m" },
};

export const IP_PLAN = {
  subnet: "192.168.100.0/24",
  gateway: "192.168.100.1",
  ranges: [
    { name: "Infraestructura", range: ".1 – .9", use: "Router, firewall, core switch, ONT" },
    { name: "Equipos fijos", range: ".10 – .49", use: "Servidores, NVR, APs cableados" },
    { name: "IoT / Sensores", range: ".50 – .99", use: "MQTT, Zigbee gateways, medidores" },
    { name: "DHCP residentes", range: ".100 – .199", use: "Laptops, móviles, invitados" },
    { name: "Videovigilancia", range: ".200 – .229", use: "Cámaras IP (VLAN 30)" },
    { name: "Reservado", range: ".230 – .254", use: "Gestión, pruebas Packet Tracer" },
  ],
};

export const VLANS = [
  { id: 10, name: "Mgmt", devices: "Switches, APs, servidor", color: "indigo" },
  { id: 20, name: "IoT", devices: "Zigbee, MQTT, sensores", color: "violet" },
  { id: 30, name: "CCTV", devices: "Cámaras IP, NVR", color: "sky" },
  { id: 40, name: "Residentes", devices: "Wi-Fi usuarios", color: "emerald" },
  { id: 50, name: "Invitados", devices: "SSID guest aislado", color: "amber" },
];

export const SIMULATION_TESTS = [
  { test: "Latencia sensor → broker MQTT", tool: "Packet Tracer", expected: "< 25 ms", measured: "19 ms", status: "APROBADO" },
  { test: "Throughput backbone fibra", tool: "Packet Tracer", expected: "> 9 Gbps", measured: "9.4 Gbps", status: "APROBADO" },
  { test: "Pérdida enlace Wi-Fi piso 5", tool: "Packet Tracer", expected: "RSSI > -70 dBm", measured: "-72 dBm", status: "MARGINAL" },
  { test: "Aislamiento VLAN IoT vs Residentes", tool: "Packet Tracer", expected: "Sin tráfico cruzado", measured: "0 paquetes", status: "APROBADO" },
  { test: "BER fibra vertical 7 pisos", tool: "Wireshark + PT", expected: "< 10⁻¹⁰", measured: "< 10⁻¹²", status: "APROBADO" },
  { test: "Carga concurrente 6 cámaras HD", tool: "Packet Tracer", expected: "< 30% backbone", measured: "32%", status: "MARGINAL" },
];

export const MONITORING_EQUIV = [
  { doc: "Grafana", role: "Visualización métricas", here: "Dashboard señales y tráfico" },
  { doc: "Zabbix", role: "Alertas y disponibilidad", here: "Panel de alertas técnicas" },
  { doc: "The Dude", role: "Descubrimiento de red", here: "Vista Red y topología" },
  { doc: "PRTG", role: "Análisis de tráfico", here: "Ancho de banda por medio" },
];

export function calcPowerBudget(txDbm, attenTotal, rxSensitivity) {
  const rxDbm = txDbm - attenTotal;
  const margin = rxDbm - rxSensitivity;
  return {
    txDbm: Math.round(txDbm * 10) / 10,
    rxDbm: Math.round(rxDbm * 10) / 10,
    attenTotal: Math.round(attenTotal * 10) / 10,
    margin: Math.round(margin * 10) / 10,
  };
}

export function calcWifiFSPL(freqMHz, distM) {
  return 32.4 + 20 * Math.log10(freqMHz) + 20 * Math.log10(distM / 1000);
}

export function getDeviceSignalChain(device) {
  if (!device) return null;
  const medium = signalMedia[device.protocol] || null;
  const isAnalog = device.signal_type === "analog";
  const analogMedium = isAnalog ? signalMediaAnalog[device.protocol] || null : null;

  const hopData = { device, medium, isAnalog, analogMedium, powerBudget: null, fspl: null };

  if (device.protocol === "wifi" && device.data?.rssi) {
    const txPower = 20;
    const pathLoss = txPower - device.data.rssi;
    hopData.powerBudget = calcPowerBudget(txPower, pathLoss, -85);
    hopData.fspl = pathLoss;
  } else if (device.protocol === "ble" && device.data?.rssi) {
    const txPower = 4;
    const pathLoss = txPower - device.data.rssi;
    hopData.powerBudget = calcPowerBudget(txPower, pathLoss, -90);
    hopData.fspl = pathLoss;
  } else if (device.protocol === "fiber" && device.data) {
    const tx = device.data.wan_mbps > 100 ? -2 : -6;
    const rx = device.data.rssi || -18;
    hopData.powerBudget = calcPowerBudget(tx, tx - rx, -20);
  } else if (device.protocol === "zigbee") {
    const txPower = 8;
    const rssi = device.data?.rssi ?? -65;
    const pathLoss = txPower - rssi;
    hopData.powerBudget = calcPowerBudget(txPower, pathLoss, -92);
    hopData.fspl = pathLoss;
  } else if (device.protocol === "ethernet" && device.data?.bandwidth_mbps) {
    hopData.powerBudget = calcPowerBudget(2, 15 * 0.05, -8);
  }
  return hopData;
}
