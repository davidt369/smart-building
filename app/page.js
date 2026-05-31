"use client";

import { useState, useEffect } from 'react';

export default function SmartHomeDashboard() {
  const [datos, setDatos] = useState({ infraestructura: [], dispositivosIoT: [] });
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [pestanaActiva, setPestanaActiva] = useState('arquitectura');
  const [topology, setTopology] = useState(null);
  const [healthInfo, setHealthInfo] = useState(null);
  const [flowId, setFlowId] = useState(null);
  const [flowResult, setFlowResult] = useState(null);
  const [policyResult, setPolicyResult] = useState(null);
  const [loadingAction, setLoadingAction] = useState(false);
  const [boliviaTime, setBoliviaTime] = useState(new Date().toLocaleString('es-BO', { timeZone: 'America/La_Paz' }));
  const [flowSrc, setFlowSrc] = useState('');
  const [flowDst, setFlowDst] = useState('');
  const [consumo, setConsumo] = useState({
    totalW: 12.4,
    items: [
      { name: 'Servidor local', powerW: 7.0 },
      { name: 'Cámara frontal', powerW: 2.1 },
      { name: 'Router y AP', powerW: 2.0 },
      { name: 'Sensores y actuadores', powerW: 1.3 },
    ],
    voltage: 230,
    batteryPercent: 96,
    estimateBsPerKwh: 0.80
  });

  // Telemetría avanzada para cumplir con el análisis de señales
  const [telemetria, setTelemetria] = useState({
    temperatura: 25.0,
    ventiladorGirando: false,
    faseOnda: 0,
    // Variables de Señales y Transmisión
    atenuacionWifi: -62,
    impedanciaCobre: 100.2,
    snr: 28, // Signal-to-Noise Ratio (dB)
    latencia: 12, // ms
    anchoBandaUsado: 4.5 // Mbps
  });

  const zonas = [
    { nombre: 'Seguridad', detalle: 'Cámaras IP, sensor de movimiento y acceso remoto VPN.' },
    { nombre: 'Confort', detalle: 'Ventilador, aire acondicionado, foco inteligente y termostato.' },
    { nombre: 'Automatización', detalle: 'Disparo de eventos por temperatura, presencia y horario.' },
  ];

  const vlanPlan = [
    { vlan: '10', nombre: 'Administración', uso: 'Control y gestión del Home Gateway' },
    { vlan: '20', nombre: 'IoT Confort', uso: 'Foco, ventilador, aire acondicionado, termostato' },
    { vlan: '30', nombre: 'Seguridad', uso: 'Cámaras, sensores y monitoreo' },
    { vlan: '40', nombre: 'Invitados', uso: 'Acceso temporal a Internet' },
  ];

  const ipPlan = [
    { dispositivo: 'Home Gateway', ip: '192.168.25.1', rol: 'Gateway / DHCP / NAT' },
    { dispositivo: 'Router principal', ip: '192.168.25.2', rol: 'Salida a Internet / VPN' },
    { dispositivo: 'Servidor local', ip: '192.168.25.50', rol: 'Servicios y almacenamiento' },
    { dispositivo: 'Cámaras y sensores', ip: '192.168.25.100-199', rol: 'DHCP reservado para IoT' },
  ];

  const costos = [
    { item: 'Home Gateway y router', monto: 'Bs 1.200' },
    { item: 'Switch administrable', monto: 'Bs 850' },
    { item: 'Access point Wi-Fi 5GHz', monto: 'Bs 650' },
    { item: 'Sensores y actuadores IoT', monto: 'Bs 1.500' },
    { item: 'Cámara IP y almacenamiento', monto: 'Bs 1.350' },
    { item: 'Cableado, conectores y UPS', monto: 'Bs 900' },
  ];

  // Loop de simulación física y ambiental
  useEffect(() => {
    const intervalSimulacion = setInterval(() => {
      setTelemetria(prev => {
        const nuevaTemp = prev.temperatura + (Math.random() * 0.6 - 0.3);
        const tempLimitada = Math.min(Math.max(nuevaTemp, 22), 28);
        return {
          ...prev,
          temperatura: parseFloat(tempLimitada.toFixed(1)),
          ventiladorGirando: tempLimitada > 25.0,
          faseOnda: (prev.faseOnda + 0.5) % (Math.PI * 2),
          atenuacionWifi: Math.min(Math.max(prev.atenuacionWifi + (Math.random() * 2 - 1), -70), -50),
          impedanciaCobre: parseFloat((100 + (Math.random() * 0.4 - 0.2)).toFixed(2)),
          snr: Math.min(Math.max(prev.snr + (Math.random() * 2 - 1), 20), 35),
          latencia: Math.floor(Math.random() * 5) + 10,
          anchoBandaUsado: parseFloat((4.5 + Math.random() * 2).toFixed(1))
        };
      });
      // Simular consumo eléctrico leve
      setConsumo(prev => {
        const items = prev.items.map(it => ({ ...it, powerW: Math.max(0.1, +(it.powerW + (Math.random() * 0.4 - 0.2)).toFixed(2)) }));
        const totalW = +(items.reduce((s, i) => s + i.powerW, 0)).toFixed(2);
        return { ...prev, items, totalW, batteryPercent: Math.max(40, Math.min(100, prev.batteryPercent + (Math.random()*1-0.5))) };
      });
    }, 2000);
    return () => clearInterval(intervalSimulacion);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setBoliviaTime(new Date().toLocaleString('es-BO', { timeZone: 'America/La_Paz' })), 1000);
    return () => clearInterval(t);
  }, []);

  // Sincronización real con Packet Tracer
  useEffect(() => {
    const obtenerDatos = async () => {
      try {
        const res = await fetch('/api/pt');
        if (!res.ok) throw new Error("Fallo de conexión SDN");
        const data = await res.json();
        setDatos(data);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setCargando(false);
      }
    };
    obtenerDatos();
    const intervaloRed = setInterval(obtenerDatos, 5000);
    return () => clearInterval(intervaloRed);
  }, []);

  // --- API helpers desde la UI hacia los endpoints proxy ---
  const fetchTopology = async () => {
    try {
      setLoadingAction(true);
      const res = await fetch('/api/pt/topology');
      const data = await res.json();
      setTopology(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingAction(false);
    }
  };

  const fetchHealth = async () => {
    try {
      setLoadingAction(true);
      const res = await fetch('/api/pt/health');
      const data = await res.json();
      setHealthInfo(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingAction(false);
    }
  };

  const startFlowAnalysis = async (srcIp, dstIp) => {
    try {
      setLoadingAction(true);
      const res = await fetch('/api/pt/flow-analysis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sourceIP: srcIp, destIP: dstIp }),
      });
      const data = await res.json();
      // response may include request id or task id
      const id = data.flowAnalysisId || data.requestId || data.id || data.response?.flowAnalysisId;
      setFlowId(id);
      setFlowResult(null);
      return id;
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingAction(false);
    }
  };

  const pollFlowResult = async (id) => {
    if (!id) return;
    try {
      setLoadingAction(true);
      const res = await fetch(`/api/pt/flow-analysis?id=${encodeURIComponent(id)}`);
      const data = await res.json();
      setFlowResult(data);
      return data;
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingAction(false);
    }
  };

  const applyQoSForCameras = async () => {
    try {
      setLoadingAction(true);
      // seleccionar dispositivos con 'cam' o 'web' en el nombre
      const cams = (datos.dispositivosIoT || []).filter(h => (h.hostName||'').toLowerCase().includes('cam') || (h.hostName||'').toLowerCase().includes('web'));
      const deviceList = cams.map(c => ({ deviceIp: c.hostIp, deviceName: c.hostName }));
      const res = await fetch('/api/pt/policy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ policyTag: 'QoS-Cameras', deviceList }),
      });
      const data = await res.json();
      setPolicyResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingAction(false);
    }
  };

  if (cargando) return <div className="p-10 text-center text-slate-400 bg-slate-900 min-h-screen">Iniciando simulador de red...</div>;

  const estadisticas = [
    { etiqueta: 'Nodos IoT', valor: datos.dispositivosIoT.length || 0, tono: 'text-emerald-400' },
    { etiqueta: 'Equipos core', valor: datos.infraestructura.length || 0, tono: 'text-blue-400' },
    { etiqueta: 'SNR', valor: `${telemetria.snr.toFixed(1)} dB`, tono: 'text-cyan-400' },
    { etiqueta: 'Latencia', valor: `${telemetria.latencia} ms`, tono: 'text-yellow-400' },
  ];

  const generarOndaAnaloga = () => {
    let puntos = [];
    for (let x = 0; x <= 400; x += 5) {
      // La amplitud varía según la atenuación simulada
      const amplitud = (Math.abs(telemetria.atenuacionWifi) / 70) * 30;
      const y = 50 + Math.sin(x * 0.05 + telemetria.faseOnda) * amplitud;
      puntos.push(`${x},${y}`);
    }
    return `M ${puntos.join(' L ')}`;
  };

  const generarTramaDigital = () => {
    let puntos = [];
    let alto = true;
    for (let x = 0; x <= 400; x += 40) {
      const y = alto ? 20 : 80;
      puntos.push(`${x},${y}`);
      puntos.push(`${x + 40},${y}`);
      alto = !alto;
    }
    return `M ${puntos.join(' L ')}`;
  };

  // Función enriquecida para abarcar Videovigilancia y Domótica
  const analizarDispositivo = (hostname) => {
    const nombre = hostname.toLowerCase();
    if (nombre.includes('cam') || nombre.includes('video')) return { icono: '📹', tipo: 'Videovigilancia (H.265)', red: 'Wi-Fi 5GHz', estado: 'Grabando', color: 'text-red-400' };
    if (nombre.includes('foco') || nombre.includes('luz')) return { icono: '💡', tipo: 'Actuador Domótico', red: 'Zigbee 3.0', estado: telemetria.ventiladorGirando ? 'ON' : 'Atenuado', color: 'text-yellow-400' };
    if (nombre.includes('ventilador') || nombre.includes('fan')) return { icono: '🌀', tipo: 'Climatización IoT', red: 'Wi-Fi 2.4GHz', estado: telemetria.ventiladorGirando ? 'Girando' : 'Standby', color: telemetria.ventiladorGirando ? 'text-blue-400' : 'text-slate-500' };
    if (nombre.includes('term')) return { icono: '🌡️', tipo: 'Sensor Ambiental', red: 'Bluetooth Low Energy', estado: `${telemetria.temperatura} °C`, color: 'text-emerald-400' };
    return { icono: '📡', tipo: 'Host Genérico', red: 'Ethernet/Wi-Fi', estado: 'Conectado', color: 'text-slate-400' };
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(37,99,235,0.18),_transparent_40%),linear-gradient(180deg,_#020617_0%,_#0f172a_45%,_#020617_100%)] text-slate-100 p-6 md:p-8 font-sans">
      <div className="max-w-7xl mx-auto">

        <header className="mb-8 border border-slate-800/70 bg-slate-950/60 backdrop-blur rounded-3xl p-6 md:p-8 shadow-2xl shadow-slate-950/40 flex flex-col md:flex-row justify-between items-start gap-6">
            <div>
            <span className="text-xs font-bold tracking-widest text-blue-500 uppercase">Proyecto Final - Análisis de Sistemas y Señales</span>
            <h1 className="text-3xl md:text-4xl font-black tracking-tight text-white mt-1">Diseño de una Red Smart Home basada en IoT</h1>
            {/* PDF: teoría */}
            <p className="text-slate-300 text-sm mt-2 max-w-2xl">Arquitectura, medios de transmisión, análisis de señales, diseño técnico y simulación orientados al tema Grupo 7.</p>
            <p className="text-slate-400 text-sm mt-1">Dirigido a: propietarios y técnicos que instalan o mantienen redes domésticas inteligentes, docentes y estudiantes que analizan señales y comportamiento de dispositivos.</p>
            {/* /PDF */}
          </div>
          <div className="bg-slate-900/80 px-4 py-3 rounded-2xl border border-slate-700 text-xs min-w-[260px]">
            <div className="flex justify-between gap-6 border-b border-slate-700 pb-2 mb-2">
              <span className="text-slate-400">Acceso Remoto (VPN):</span>
              <span className="font-bold text-green-400">IPSec Activo 🔒</span>
            </div>
            <div className="flex justify-between gap-6">
              <span className="text-slate-400">Network Controller:</span>
              <span className="font-bold text-blue-400 animate-pulse">Sincronizado</span>
            </div>
            <div className="mt-2 text-xs text-slate-300">Hora Bolivia: <span className="font-mono">{boliviaTime}</span></div>
            <div className="mt-3 flex gap-2">
              <button onClick={fetchHealth} className="text-xs px-3 py-1 bg-indigo-600/80 hover:bg-indigo-500 rounded-md">Ver Health</button>
              <button onClick={fetchTopology} className="text-xs px-3 py-1 bg-emerald-600/80 hover:bg-emerald-500 rounded-md">Cargar Topología</button>
              <button onClick={() => applyQoSForCameras()} className="text-xs px-3 py-1 bg-amber-600/80 hover:bg-amber-500 rounded-md">Aplicar QoS Cámaras</button>
            </div>
          </div>
        </header>

        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {estadisticas.map(item => (
            <div key={item.etiqueta} className="bg-slate-900/60 border border-slate-800 rounded-2xl p-4">
              <p className="text-xs text-slate-400 uppercase tracking-wider">{item.etiqueta}</p>
              <p className={`text-2xl font-mono font-bold mt-2 ${item.tono}`}>{item.valor}</p>
            </div>
          ))}
        </section>

        {error && <div className="bg-red-950/50 border-l-4 border-red-500 text-red-300 p-4 mb-8 text-sm">Error SDN: {error}</div>}

        <nav className="flex flex-wrap gap-2 mb-8 border border-slate-800 rounded-2xl p-2 bg-slate-950/50 text-sm">
          <button onClick={() => setPestanaActiva('arquitectura')} className={`pb-3 px-4 font-medium border-b-2 transition-colors ${pestanaActiva === 'arquitectura' ? 'border-blue-500 text-blue-400 font-bold' : 'border-transparent text-slate-400'}`}>1. Arquitectura y escenario</button>
          <button onClick={() => setPestanaActiva('transmision')} className={`pb-3 px-4 font-medium border-b-2 transition-colors ${pestanaActiva === 'transmision' ? 'border-blue-500 text-blue-400 font-bold' : 'border-transparent text-slate-400'}`}>2. Diseño técnico y transmisión</button>
          <button onClick={() => setPestanaActiva('senales')} className={`pb-3 px-4 font-medium border-b-2 transition-colors ${pestanaActiva === 'senales' ? 'border-blue-500 text-blue-400 font-bold' : 'border-transparent text-slate-400'}`}>3. Señales y simulación</button>
        </nav>

        {/* DATOS: paneles clave para la toma de decisiones (mantener en UI) */}
        <div className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-4 text-sm">
            <p className="text-xs text-slate-400">Señales: Resumen simple</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <div className="p-2 bg-slate-950/50 rounded">
                <p className="text-[10px] text-slate-400">SNR</p>
                <p className="font-mono text-lg text-emerald-400">{telemetria.snr.toFixed(1)} dB</p>
              </div>
              <div className="p-2 bg-slate-950/50 rounded">
                <p className="text-[10px] text-slate-400">Atenuación (estimada)</p>
                <p className="font-mono text-lg text-yellow-400">{telemetria.atenuacionWifi.toFixed(1)} dBm</p>
              </div>
              <div className="p-2 bg-slate-950/50 rounded">
                <p className="text-[10px] text-slate-400">Impedancia Cable</p>
                <p className="font-mono text-lg text-cyan-300">{telemetria.impedanciaCobre} Ω</p>
              </div>
              <div className="p-2 bg-slate-950/50 rounded">
                <p className="text-[10px] text-slate-400">Latencia promedio</p>
                <p className="font-mono text-lg text-yellow-300">{telemetria.latencia} ms</p>
              </div>
            </div>
            <p className="text-xs text-slate-400 mt-3">Consejo: Valores altos de atenuación o SNR bajo degradan video y telemetría.</p>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-4 text-sm md:col-span-2">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs text-slate-400">Topología física (visión y señales)</p>
              <div className="text-xs text-slate-400">{loadingAction ? 'Actualizando...' : topology ? `${(topology.nodes&&topology.nodes.length)||'Datos'} nodos` : 'Sin datos'}</div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="text-sm text-slate-300">
                <p className="text-xs text-slate-400">Qué significa (usuario):</p>
                <p className="mt-2">Cada enlace muestra cómo viajan las señales eléctricas o inalámbricas entre equipos. Una línea débil sugiere alta atenuación o interferencia.</p>
                <p className="mt-2 text-xs text-slate-400">Recomendación rápida:</p>
                <ul className="list-disc list-inside text-xs text-slate-300">
                  <li>Si SNR &lt; 20 dB, mover AP o reducir interferencias.</li>
                  <li>Si atenuación &lt; -70 dBm, mejorar cobertura o usar cableado.</li>
                  <li>Para cámaras: priorizar tráfico (QoS) si latencia &gt; 50 ms.</li>
                </ul>
              </div>
              <div className="text-sm">
                <p className="text-xs text-slate-400">Estado por dispositivo (señales)</p>
                <div className="mt-2 space-y-2 max-h-40 overflow-auto">
                  {datos.dispositivosIoT.slice(0,8).map((h,i) => (
                    <div key={i} className="bg-slate-950/50 p-2 rounded border border-slate-800">
                      <div className="flex justify-between items-center">
                        <div>
                          <div className="text-sm font-bold">{h.hostName || h.hostIp}</div>
                          <div className="text-[11px] text-slate-400">{h.hostIp}</div>
                        </div>
                        <div className="text-right text-[11px]">
                          <div>SNR: <span className="font-mono">{telemetria.snr.toFixed(1)} dB</span></div>
                          <div>RSSI: <span className="font-mono">{telemetria.atenuacionWifi.toFixed(1)} dBm</span></div>
                        </div>
                      </div>
                      <div className="text-xs text-slate-400 mt-1">Consejo: {telemetria.snr < 22 ? 'Mover dispositivo/AP' : 'Señal aceptable'}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* DATOS: consumo eléctrico — información operativa para decisiones */}
        <section className="mb-8">
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6">
            <h2 className="text-lg font-bold text-amber-300 mb-3">Consumo eléctrico y recomendaciones (fácil)</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-3 bg-slate-950/50 rounded">
                <p className="text-xs text-slate-400">Consumo instantáneo</p>
                <p className="text-2xl font-mono text-white mt-1">{consumo.totalW} W</p>
                <p className="text-xs text-slate-400 mt-1">Voltaje: {consumo.voltage} V • Batería respaldo: {Math.round(consumo.batteryPercent)} %</p>
              </div>

              <div className="p-3 bg-slate-950/50 rounded md:col-span-2">
                <p className="text-xs text-slate-400">Desglose por equipo</p>
                <div className="mt-2 space-y-2 max-h-40 overflow-auto">
                  {consumo.items.map((it, idx) => (
                    <div key={idx} className="flex justify-between items-center bg-slate-900/40 p-2 rounded">
                      <div className="text-sm">{it.name}</div>
                      <div className="font-mono text-sm text-slate-200">{it.powerW} W</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="p-3 bg-slate-950/50 rounded">
                <p className="text-xs text-slate-400">Costo estimado (mensual)</p>
                <p className="text-sm text-slate-200 mt-1">Asumiendo {consumo.estimateBsPerKwh} Bs/kWh</p>
                <p className="font-mono text-lg text-white mt-1">Bs {( (consumo.totalW/1000) * 24 * 30 * consumo.estimateBsPerKwh ).toFixed(2)}</p>
              </div>

              <div className="p-3 bg-slate-950/50 rounded md:col-span-2">
                <p className="text-xs text-slate-400">Qué puede hacer (sugerencias simples)</p>
                <ul className="list-inside list-disc text-sm text-slate-300 mt-2">
                  <li>Apague cámaras o equipos cuando no sean necesarios en la noche.</li>
                  <li>Use cable en cámaras críticas para ahorrar energía de retransmisión inalámbrica y mejorar la señal.</li>
                  <li>Si la batería baja, prepare respaldo o reduzca la carga crítica (servidor y cámaras).</li>
                  <li>Revise que el router y el servidor estén en buen flujo de ventilación; el calor aumenta consumo.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {pestanaActiva === 'arquitectura' && (
          <div className="space-y-4">
            <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5">
              <h2 className="text-lg font-bold text-white mb-2">Resumen ejecutivo</h2>
              <p className="text-sm text-slate-300">Red doméstica segmentada: administración, IoT y seguridad. Mantener prioridad para cámaras y telemetría.</p>
              <div className="mt-3 text-sm text-slate-400">Acciones recomendadas: <span className="font-semibold">Priorizar QoS para cámaras; verificar SNR &lt; 20 dB; revisar atenuación &lt; -70 dBm.</span></div>
            </div>

            <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-4">
              <h3 className="text-sm font-bold text-slate-200 mb-2">Dispositivos detectados (rápido)</h3>
              <div className="space-y-2 max-h-64 overflow-auto">
                {datos.dispositivosIoT.map((d, i) => (
                  <div key={i} className="flex justify-between items-center bg-slate-950/50 p-2 rounded">
                    <div className="text-sm font-medium">{d.hostName || d.hostIp}</div>
                    <div className="text-xs text-slate-400">{d.hostIp}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* PDF: apartados teóricos sobre medios y simulación (incluir en PDF)
          DATOS: el bloque de 'Análisis de flujo' dentro de esta pestaña debe permanecer en la UI para pruebas y decisiones */}
        {pestanaActiva === 'transmision' && (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-blue-400 mb-2">Medios y señal (resumen)</h3>
              <p className="text-sm text-slate-300">Cable para backbone; Wi‑Fi para acceso; Zigbee/BLE para sensores. Vigilar SNR y atenuación.</p>
              <div className="mt-3 text-sm text-slate-400">Acción: usar cable en cámaras críticas y priorizar tráfico.</div>
            </div>

            <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-indigo-400 mb-2">Simulación (valores clave)</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center bg-slate-950/80 p-3 rounded-xl border border-slate-800">
                  <div>
                    <p className="text-xs text-slate-400">Impedancia cable</p>
                    <p className="text-2xl font-mono text-white mt-1">{telemetria.impedanciaCobre} Ω</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-400">Atenuación</p>
                    <p className="text-2xl font-mono text-white mt-1">{telemetria.atenuacionWifi.toFixed(1)} dBm</p>
                  </div>
                </div>
                <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800 text-sm text-slate-300 leading-7">Packet Tracer y capturas se usan para validar conectividad y medir latencia.</div>
              </div>
            </div>

            <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 xl:col-span-2">
              <h3 className="text-lg font-bold text-amber-400 mb-4">Costos rápidos</h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-3">
                  {costos.map(item => (
                    <div key={item.item} className="flex justify-between gap-4 bg-slate-950/80 border border-slate-800 rounded-xl p-3 text-sm">
                      <span className="text-slate-300">{item.item}</span>
                      <span className="font-mono text-white">{item.monto}</span>
                    </div>
                  ))}
                </div>
                <div className="space-y-3 text-sm text-slate-300 leading-7">Resumen: inversión moderada; priorizar switch y AP de buena calidad.</div>
              </div>
            </div>
            {/* DATOS: Interfaz interactiva para análisis de flujo (mantener en UI) */}
            <div className="mt-6 bg-slate-950/60 border border-slate-800 rounded-2xl p-5">
              <h4 className="text-sm font-bold text-white mb-3">Análisis de flujo — Selecciona origen y destino</h4>
              <p className="text-xs text-slate-400 mb-3">Toca un dispositivo para marcarlo como origen o destino. Los colores indican selección.</p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-3">
                {datos.dispositivosIoT.map((d, i) => (
                  <button key={i} onClick={() => {
                    // alterna asignación: si no hay origen, poner como origen; si hay origen y no destino, poner como destino; si ya ambos, reemplaza origen
                    if (!flowSrc) setFlowSrc(d.hostIp);
                    else if (!flowDst && d.hostIp !== flowSrc) setFlowDst(d.hostIp);
                    else if (d.hostIp === flowSrc) { setFlowSrc(''); }
                    else { setFlowSrc(d.hostIp); setFlowDst(''); }
                  }}
                    className={`text-left p-3 rounded border ${flowSrc === d.hostIp ? 'border-cyan-500 bg-cyan-900/30' : flowDst === d.hostIp ? 'border-amber-500 bg-amber-900/20' : 'border-slate-800 bg-slate-900/40'}`}>
                    <div className="font-bold text-sm">{d.hostName || d.hostIp}</div>
                    <div className="text-[11px] text-slate-400">{d.hostIp}</div>
                  </button>
                ))}
              </div>

              <div className="flex gap-2 items-center mb-3">
                <div className="text-sm">
                  <div className="text-xs text-slate-400">Origen</div>
                  <div className="font-mono">{flowSrc || '—'}</div>
                </div>
                <div className="text-sm">
                  <div className="text-xs text-slate-400">Destino</div>
                  <div className="font-mono">{flowDst || '—'}</div>
                </div>
                <button disabled={!flowSrc || !flowDst} onClick={async () => { const id = await startFlowAnalysis(flowSrc, flowDst); if (id) { setTimeout(()=>pollFlowResult(id), 2000); } }} className="ml-4 text-sm px-3 py-1 bg-cyan-600/80 hover:bg-cyan-500 rounded disabled:opacity-50">Iniciar análisis</button>
                <button onClick={() => flowId && pollFlowResult(flowId)} className="ml-2 text-sm px-3 py-1 bg-slate-700/60 hover:bg-slate-700 rounded">Actualizar resultado</button>
                <button onClick={() => { setFlowSrc(''); setFlowDst(''); setFlowId(null); setFlowResult(null); }} className="ml-2 text-sm px-3 py-1 bg-red-700/60 hover:bg-red-600 rounded">Limpiar</button>
              </div>

              <div className="text-sm text-slate-300">
                <div className="text-xs text-slate-400 mb-2">ID del análisis: <span className="font-mono">{flowId || '—'}</span></div>
                <div className="bg-slate-900/50 p-3 rounded max-h-56 overflow-auto">
                  {flowResult ? (
                    (() => {
                      const r = flowResult.response || flowResult;
                      const req = r.request || r.response?.request || r;
                      const nodes = r.networkElementsInfo || [];
                      const created = req && req.createTime ? new Date(Number(req.createTime)).toLocaleString('es-BO', { timeZone: 'America/La_Paz' }) : (r.lastUpdate || r.response?.lastUpdate) || '—';
                      const status = req && req.status ? req.status : (r.request && r.request.status) || '—';

                      const interpretarTipo = (el) => {
                        const t = (el.type||'').toLowerCase();
                        const phys = el.ingressInterface && el.ingressInterface.physicalInterface && el.ingressInterface.physicalInterface.name;
                        if (phys === 'UNKNOWN') return 'Señal inalámbrica (radio) — onda RF';
                        if (t.includes('mcu') || t.includes('sensor') || t.includes('component')) return 'Señal de control/telemetría (digital)';
                        return 'Señal de datos (paquetes de red)';
                      };

                      return (
                        <div>
                          <div className="text-sm text-slate-200 font-semibold mb-2">Resumen (en palabras simples)</div>
                          <div className="text-sm mb-2">El análisis muestra una comunicación desde <span className="font-semibold">{req && req.sourceIP}</span> hacia <span className="font-semibold">{req && req.destIP}</span>. Estado: <span className="font-mono">{status}</span>. Última actualización: <span className="font-mono">{created}</span>.</div>
                          <div className="text-sm text-slate-200 font-semibold mb-2">Nodos por los que pasó la señal</div>
                          <ul className="list-inside list-disc text-sm text-slate-300 mb-2">
                            {nodes.map((n, i) => (
                              <li key={i}><span className="font-semibold">{n.name || n.ip}</span> ({n.ip}) — {interpretarTipo(n)}</li>
                            ))}
                          </ul>
                          <div className="text-sm text-slate-200 font-semibold mb-1">Qué significa esto para usted</div>
                          <div className="text-sm text-slate-300">Si aparece "Señal inalámbrica", la calidad depende de la ubicación y obstáculos; acérquese al router o reduzca interferencias. Si aparece "Señal de control/telemetría", son mensajes cortos que encienden/apagan o informan estado; debe llegar rápido. Si aparece "Señal de datos", es información más grande (video, archivos) y necesita buen ancho de banda.</div>
                          <div className="mt-3 text-sm font-semibold">Recomendación</div>
                          <ul className="list-disc list-inside text-sm text-slate-300">
                            <li>Si la comunicación falla, verifique que ambos dispositivos estén encendidos y conectados.</li>
                            <li>Para cámaras: si la latencia es alta, priorice su tráfico (QoS) o use cable si es posible.</li>
                            <li>Para sensores/actuadores: asegurar señal estable; pequeñas pérdidas pueden causar retrasos en el control.</li>
                          </ul>
                        </div>
                      );
                    })()
                  ) : (
                    <div className="text-xs text-slate-400">Sin resultados. Inicie un análisis para ver un resumen legible.</div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* MIX: mostrar métricas en UI; conclusiones y recomendaciones pueden ir al PDF */}
        {pestanaActiva === 'senales' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-2">
              <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-2xl text-center">
                <p className="text-xs text-slate-400">Relación Señal-Ruido (SNR)</p>
                <p className="text-2xl font-mono text-emerald-400 mt-1">{telemetria.snr.toFixed(1)} dB</p>
              </div>
              <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-2xl text-center">
                <p className="text-xs text-slate-400">Latencia de Red</p>
                <p className="text-2xl font-mono text-yellow-400 mt-1">{telemetria.latencia} ms</p>
              </div>
              <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-2xl text-center">
                <p className="text-xs text-slate-400">Ancho de Banda (Throughput)</p>
                <p className="text-2xl font-mono text-blue-400 mt-1">{telemetria.anchoBandaUsado} Mbps</p>
              </div>
              <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-2xl text-center">
                <p className="text-xs text-slate-400">Modulación RF</p>
                <p className="text-2xl font-mono text-purple-400 mt-1">64-QAM</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-slate-950/80 p-4 rounded-2xl border border-slate-800">
                <p className="text-xs font-bold text-yellow-500 mb-2">OSCILOSCOPIO: Modulación Analógica (Medio Inalámbrico)</p>
                <div className="h-32 bg-slate-900 rounded-xl border border-slate-800 relative overflow-hidden">
                  <svg className="w-full h-full absolute inset-0"><path d={generarOndaAnaloga()} fill="none" stroke="#eab308" strokeWidth="2" className="transition-all duration-75"/></svg>
                </div>
                <p className="text-[10px] text-slate-500 mt-2">La amplitud varía según la interferencia (Ruido AWGN) y la atenuación física.</p>
              </div>

              <div className="bg-slate-950/80 p-4 rounded-2xl border border-slate-800">
                <p className="text-xs font-bold text-cyan-500 mb-2">ANALIZADOR LÓGICO: Trama Digital (Cableado Estructurado)</p>
                <div className="h-32 bg-slate-900 rounded-xl border border-slate-800 relative overflow-hidden">
                  <svg className="w-full h-full absolute inset-0"><path d={generarTramaDigital()} fill="none" stroke="#06b6d4" strokeWidth="2"/></svg>
                </div>
                <p className="text-[10px] text-slate-500 mt-2">Codificación de línea (Pulsos eléctricos) transportando telemetría de sensores al SDN.</p>
              </div>
            </div>

            <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* PDF: Conclusiones técnicas — incluir bullets en el informe */}
              <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6">
                <h3 className="text-lg font-bold text-emerald-400 mb-4">Conclusiones técnicas</h3>
                <ul className="space-y-3 text-sm text-slate-300 list-disc list-inside">
                  <li>La segmentación lógica mejora la administración y la seguridad de la red doméstica.</li>
                  <li>Wi-Fi, Zigbee y Bluetooth cumplen funciones complementarias según alcance y consumo.</li>
                  <li>La videovigilancia exige priorización de tráfico por su sensibilidad a latencia y pérdida.</li>
                  <li>El monitoreo continuo permite detectar cambios de señal e inferir estabilidad del enlace.</li>
                  <li>Packet Tracer facilita validar la topología antes de una implementación física.</li>
                </ul>
              </div>

              {/* PDF: Recomendaciones y bibliografía — mover al informe (resumir para el lector) */}
              <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6">
                <h3 className="text-lg font-bold text-sky-400 mb-4">Recomendaciones y bibliografía</h3>
                <ul className="space-y-3 text-sm text-slate-300 list-disc list-inside">
                  <li>Usar contraseñas fuertes y cambiar credenciales por defecto del gateway y del router.</li>
                  <li>Separar invitados de dispositivos críticos mediante VLAN o SSID dedicado.</li>
                  <li>Agregar UPS para continuidad de operación ante cortes de energía.</li>
                  <li>Documentar capturas de Packet Tracer y explicar cada decisión de diseño en el informe.</li>
                  <li>Complementar con fuentes APA 7 sobre IoT, redes inalámbricas y seguridad doméstica.</li>
                </ul>
              </div>
            </section>
          </div>
        )}

      </div>
    </div>
  );
}