"use client";

import { useState, useEffect } from 'react';

export default function SmartHomeDashboard() {
  const [datos, setDatos] = useState({ infraestructura: [], dispositivosIoT: [] });
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [pestanaActiva, setPestanaActiva] = useState('arquitectura');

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
    }, 2000);
    return () => clearInterval(intervalSimulacion);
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
            <p className="text-slate-300 text-sm mt-2 max-w-2xl">Arquitectura, medios de transmisión, análisis de señales, diseño técnico y simulación orientados al tema Grupo 7.</p>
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

        {pestanaActiva === 'arquitectura' && (
          <div className="space-y-8">
            <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {zonas.map(zona => (
                <div key={zona.nombre} className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5">
                  <h2 className="text-sm font-bold text-white uppercase tracking-wider">{zona.nombre}</h2>
                  <p className="text-sm text-slate-300 mt-2">{zona.detalle}</p>
                </div>
              ))}
            </section>

            <section className="bg-slate-950/60 border border-slate-800 rounded-2xl p-6">
              <h2 className="text-lg font-bold text-slate-200 mb-4 border-l-4 border-blue-500 pl-3">7.1 Descripción del escenario</h2>
              <p className="text-sm text-slate-300 leading-7">
                Se propone una vivienda inteligente con control centralizado de confort, iluminación, videovigilancia y monitoreo ambiental. La red prioriza automatización local, acceso remoto seguro y una segmentación básica para separar administración, IoT, seguridad e invitados.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-slate-200 mb-4 border-l-4 border-blue-500 pl-3">7.2 Arquitectura de red</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {datos.infraestructura.map(equipo => (
                  <div key={equipo.id} className="bg-slate-900/60 p-4 rounded-2xl border border-slate-800">
                    <div className="flex justify-between">
                      <h3 className="font-bold text-sm">{equipo.hostname || 'Switch/Router'}</h3>
                      <span className={`text-[10px] px-2 py-0.5 rounded ${equipo.reachabilityStatus === 'Reachable' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                        {equipo.reachabilityStatus === 'Reachable' ? 'UP' : 'DOWN'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-2 font-mono">IP: {equipo.managementIpAddress} | MAC: {equipo.macAddress || 'N/A'}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-lg font-bold text-slate-200 mb-4 border-l-4 border-emerald-500 pl-3">Ecosistema domótico y videovigilancia</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {datos.dispositivosIoT.map((host, i) => {
                  const meta = analizarDispositivo(host.hostName || '');
                  return (
                    <div key={i} className="bg-slate-900/60 p-4 rounded-2xl border border-slate-800 flex gap-4">
                      <div className="text-3xl bg-slate-950 w-12 h-12 flex items-center justify-center rounded-xl border border-slate-700">{meta.icono}</div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-sm truncate">{host.hostName || 'Host'}</h3>
                        <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-wider">{meta.tipo} • {meta.red}</p>
                        <div className="flex justify-between items-end mt-2 text-xs font-mono">
                          <span className="text-slate-500">{host.hostIp}</span>
                          <span className={`${meta.color} font-bold`}>{meta.estado}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-slate-950/60 border border-slate-800 rounded-2xl p-6">
                <h2 className="text-lg font-bold text-cyan-400 mb-4">7.5 Diseño técnico</h2>
                <div className="space-y-3 text-sm text-slate-300">
                  <p><span className="text-white font-semibold">Direcciones IP:</span> esquema 192.168.25.0/24 con reservas para infraestructura y hosts críticos.</p>
                  <p><span className="text-white font-semibold">VLANs:</span> separación lógica entre administración, IoT, seguridad e invitados.</p>
                  <p><span className="text-white font-semibold">Seguridad:</span> WPA2/WPA3 en Wi-Fi, VPN IPSec para acceso remoto y filtrado por rol.</p>
                  <p><span className="text-white font-semibold">Redundancia:</span> gateway principal con salida secundaria de respaldo y monitoreo continuo.</p>
                  <p><span className="text-white font-semibold">QoS:</span> prioridad a video vigilancia y telemetría frente al tráfico de invitados.</p>
                </div>
                <div className="mt-5 space-y-3">
                  {vlanPlan.map(item => (
                    <div key={item.vlan} className="bg-slate-900/70 border border-slate-800 rounded-xl p-3 text-sm">
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-bold text-white">VLAN {item.vlan} - {item.nombre}</span>
                        <span className="text-xs text-slate-400">Segmentación</span>
                      </div>
                      <p className="text-slate-400 mt-1">{item.uso}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-slate-950/60 border border-slate-800 rounded-2xl p-6">
                <h2 className="text-lg font-bold text-emerald-400 mb-4">7.3 Infraestructura tecnológica</h2>
                <div className="space-y-4 text-sm text-slate-300">
                  <p>Home Gateway, router, switch administrable, access point, cámara IP, sensores, actuadores, servidor local y UPS.</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {ipPlan.map(item => (
                      <div key={item.dispositivo} className="bg-slate-900/70 rounded-xl border border-slate-800 p-3">
                        <p className="font-semibold text-white">{item.dispositivo}</p>
                        <p className="font-mono text-slate-400 text-xs mt-1">{item.ip}</p>
                        <p className="text-xs text-slate-500 mt-1">{item.rol}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {pestanaActiva === 'transmision' && (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-blue-400 mb-4">7.4 Medios de comunicación y transmisión</h3>
              <ul className="space-y-4 text-sm text-slate-300">
                <li className="bg-slate-950/80 p-3 rounded-xl border border-slate-800">
                  <span className="font-bold text-white block mb-1">Medio Guiado (UTP Cat6)</span>
                  Conecta el router, switch y gateway. Soporta Full-Duplex y reduce diafonía. Impedancia nominal: 100Ω.
                </li>
                <li className="bg-slate-950/80 p-3 rounded-xl border border-slate-800">
                  <span className="font-bold text-white block mb-1">Medio No Guiado (RF - Wi-Fi/Zigbee)</span>
                  Wi-Fi para cámaras y acceso remoto. Zigbee para iluminación y Bluetooth para sensores de corto alcance.
                </li>
                <li className="bg-slate-950/80 p-3 rounded-xl border border-slate-800">
                  <span className="font-bold text-white block mb-1">Cobertura y propagación</span>
                  Se prioriza cobertura interior estable, menor interferencia y mejor penetración para la capa IoT.
                </li>
              </ul>
            </div>

            <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-indigo-400 mb-4">7.6 Simulación y software utilizado</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center bg-slate-950/80 p-3 rounded-xl border border-slate-800">
                  <div>
                    <p className="text-xs text-slate-400">Impedancia del Cableado (Z0)</p>
                    <p className="text-2xl font-mono text-white mt-1">{telemetria.impedanciaCobre} Ω</p>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] bg-green-500/20 text-green-400 px-2 py-1 rounded">Línea Acoplada</span>
                  </div>
                </div>
                <div className="flex justify-between items-center bg-slate-950/80 p-3 rounded-xl border border-slate-800">
                  <div>
                    <p className="text-xs text-slate-400">Atenuación Espacio Libre (FSPL)</p>
                    <p className="text-2xl font-mono text-white mt-1">{telemetria.atenuacionWifi.toFixed(1)} dBm</p>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] bg-yellow-500/20 text-yellow-400 px-2 py-1 rounded">Dentro del Margen</span>
                  </div>
                </div>
                <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 text-sm text-slate-300 leading-7">
                  Cisco Packet Tracer se usa para topología, direccionamiento y verificación de conectividad. Wireshark y el análisis visual de la app permiten interpretar latencia, SNR y estabilidad de la red.
                </div>
              </div>
            </div>

            <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 xl:col-span-2">
              <h3 className="text-lg font-bold text-amber-400 mb-4">7.7 Costos aproximados y 7.8 resultados esperados</h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-3">
                  {costos.map(item => (
                    <div key={item.item} className="flex justify-between gap-4 bg-slate-950/80 border border-slate-800 rounded-xl p-3 text-sm">
                      <span className="text-slate-300">{item.item}</span>
                      <span className="font-mono text-white">{item.monto}</span>
                    </div>
                  ))}
                </div>
                <div className="space-y-3 text-sm text-slate-300 leading-7">
                  <p>Se espera una red estable para automatización doméstica, control centralizado, monitoreo en tiempo real y acceso remoto seguro.</p>
                  <p>La segmentación por VLAN mejora la seguridad y reduce el impacto de fallas o tráfico no deseado.</p>
                  <p>La priorización de vídeo y telemetría asegura mejor respuesta en cámaras, sensores y actuadores críticos.</p>
                </div>
              </div>
            </div>
          </div>
        )}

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