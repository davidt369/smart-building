/** Máx. 2 métricas para la vista compacta de una tarjeta de dispositivo. */
export function getDevicePreviewMetrics(device) {
  if (!device?.data) return [];
  const d = device.data;
  const candidates = [];

  if (d.rssi != null) candidates.push({ label: "RSSI", value: `${d.rssi} dBm` });
  if (d.bandwidth_mbps != null) candidates.push({ label: "Enlace", value: `${d.bandwidth_mbps} Mbps` });
  if (d.wan_mbps != null) candidates.push({ label: "WAN", value: `${d.wan_mbps} Mbps` });
  if (d.signal_ma != null) candidates.push({ label: "Lazo", value: `${d.signal_ma} mA` });
  if (d.signal_v != null) candidates.push({ label: "Señal", value: `${d.signal_v} V` });
  if (d.watts != null) candidates.push({ label: "Consumo", value: `${d.watts} W` });
  if (d.temperature != null) candidates.push({ label: "Temp", value: `${d.temperature}°C` });
  if (d.battery != null) candidates.push({ label: "Batería", value: `${d.battery}%` });
  if (d.detected === true) candidates.push({ label: "Humo", value: "DETECTADO" });
  if (d.open === true) candidates.push({ label: "Puerta", value: "Abierta" });
  if (d.brightness != null && d.on) candidates.push({ label: "Luz", value: `${d.brightness}%` });

  return candidates.slice(0, 2);
}

export function isSignalInspectable(device) {
  if (!device) return false;
  if (device.signal_type === "analog" || device.type === "analog") return true;
  return ["wifi", "zigbee", "ble", "ethernet", "fiber", "mqtt"].includes(device.protocol);
}

/** Filas del Inspector de Señal (solo lo esencial por protocolo). */
export function getInspectorSpec(chain, device) {
  if (!chain) return { rows: [], powerBudget: null };

  const { medium, isAnalog, analogMedium, powerBudget } = chain;
  const rows = [];
  const proto = device?.protocol;

  if (isAnalog && analogMedium) {
    rows.push({ label: "Medio", value: analogMedium.medium });
    const level =
      device?.data?.signal_ma != null
        ? `${device.data.signal_ma} mA`
        : device?.data?.signal_v != null
          ? `${device.data.signal_v} V`
          : analogMedium.voltage;
    rows.push({ label: "Nivel", value: level });
    if (analogMedium.snr) rows.push({ label: "SNR", value: analogMedium.snr });
    return { rows, powerBudget: null };
  }

  if (!medium) return { rows, powerBudget };

  rows.push({ label: "Medio", value: medium.label });

  if (proto === "fiber") {
    if (medium.freq) rows.push({ label: "Frecuencia", value: medium.freq });
    rows.push({ label: "Codificación", value: (medium.encoding || "NRZ").split(" (")[0] });
    if (medium.txPowerDbm) rows.push({ label: "TX típico", value: medium.txPowerDbm });
    if (medium.noiseFloorDbm) rows.push({ label: "Piso ruido", value: medium.noiseFloorDbm });
    if (medium.attenPerM) rows.push({ label: "Atenuación", value: medium.attenPerM });
  } else if (proto === "wifi" || proto === "zigbee" || proto === "ble") {
    if (medium.freq) rows.push({ label: "Frecuencia", value: medium.freq.split("/")[0].trim() });
    rows.push({ label: "Codificación", value: (medium.encoding || "—").split(" (")[0] });
    if (device?.data?.rssi != null) rows.push({ label: "RSSI", value: `${device.data.rssi} dBm` });
  } else if (proto === "ethernet") {
    rows.push({ label: "Codificación", value: (medium.encoding || "—").split(" (")[0] });
    if (device?.data?.bandwidth_mbps != null)
      rows.push({ label: "Velocidad", value: `${device.data.bandwidth_mbps} Mbps` });
    if (device?.data?.crc_errors > 0) rows.push({ label: "Errores CRC", value: String(device.data.crc_errors) });
  } else if (proto === "mqtt") {
    rows.push({ label: "Protocolo", value: "MQTT / JSON" });
  }

  return { rows, powerBudget };
}
