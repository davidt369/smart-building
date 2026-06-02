"use client";
import React, { useState, useEffect } from "react";
import {
  Zap,
  Plug,
  Wifi,
  DollarSign,
  Building,
  Home,
  BarChart3,
  Antenna,
  Thermometer,
  DoorOpen,
  AlertTriangle,
  Laptop,
  Smartphone,
  Monitor,
  Play,
  Send,
  Receiver,
  Activity,
  HelpCircle,
  Settings,
  Server,
  Code,
  GitBranch,
  GitMerge,
  GitPullRequest,
  AlertOctagon,
  Circle,
  Minus,
  Plus,
  X,
  Check,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileText,
  Folder,
  HardDrive,
  Hash,
  Image,
  Layout,
  List,
  Loader,
  Loader2,
  Map,
  Menu,
  MessageCircle,
  MessageSquare,
  MicOff,
  Mic,
  Pause,
  PauseCircle,
  PieChart,
  PlusCircle,
  PlusSquare,
  Power,
  Print,
  Radio,
  Repeat,
  Rewind,
  Save,
  Search,
  Share2,
  Shield,
  ShieldOff,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Sliders,
  
  Speaker,
  Square,
  Star,
  StopCircle,
  Sun,
  Sunrise,
  Sunset,
  Tablet,
  Tag,
  Target,
  Terminal,

  ThumbsDown,
  ThumbsUp,
  ToggleLeft,
  ToggleRight,
  Trash,
  Trash2,
  Tree,
  Truck,
  Tv,
  Type,
  Umbrella,
  Underline,
  Unlock,
  UnlockKey,
  Upload,
  UploadCloud,
  User,
  UserCheck,
  UserMinus,
  UserPlus,
  Users,
  Video,
  VideoOff,
  Volume,
  Volume1,
  Volume2,
  VolumeX,
  Watch,

  Wind,
  XCircle,
  XOctagon,

  ZoomIn,
  ZoomOut,
  Flame,
  Globe,
  Shuffle,
  Bell,
  AlertCircle,
  Eye,
  EyeOff,
  Signal,
  SignalHigh,
  SignalLow,
  SignalMedium,
  SignalZero,
  Router,
  Network,
  RefreshCcw,
  ArrowUpDown,
  ArrowLeftRight,
  Cable,
  WifiOff,
  Lightbulb,
  Package,
  ClipboardList,
} from "lucide-react";

const TARIFA_BOB = 0.65;
const ISP = {
  plan_type: "empresarial_edificio",
  provider: "ENTEL (Bolivia)",
  speed_down: 1000,
  speed_up: 1000,
  technology: "Fibra Óptica GPON / XGS-PON 1 Gbps",
  monthly_cost_bob: 2415,
  contract: "Simétrico 1 Gbps · IP fija · SLA 99.9%",
  distribution: "Backbone vertical fibra óptica a cada piso · 1 Gbps compartido entre todos los departamentos"
};

const buildingData = {
  name: "Edificio Residencial Smart",
  location: "La Paz, Bolivia",
  floors: 7,
  apartments: [
    { id: "701", floor: 6, name: "Depto 701", status: "normal", devices: 9, rssi: -52, power_kw: 1.2, kwh_today: 28.8, temp: 23.0, humidity: 48, area_m2: 100 },
    { id: "601", floor: 5, name: "Depto 601", status: "normal", devices: 9, rssi: -58, power_kw: 0.9, kwh_today: 21.6, temp: 24.5, humidity: 52, area_m2: 85 },
    { id: "501", floor: 4, name: "Depto 501", status: "warning", devices: 9, rssi: -72, power_kw: 2.1, kwh_today: 50.4, temp: 26.2, humidity: 48, area_m2: 85 },
    { id: "401", floor: 3, name: "Depto 401", status: "critical", devices: 9, rssi: -61, power_kw: 1.1, kwh_today: 26.4, temp: 24.8, humidity: 55, area_m2: 85 },
    { id: "301", floor: 2, name: "Depto 301", status: "warning", devices: 9, rssi: -59, power_kw: 0.8, kwh_today: 19.2, temp: 27.5, humidity: 60, area_m2: 85 },
    { id: "201", floor: 1, name: "Depto 201", status: "normal", devices: 9, rssi: -55, power_kw: 0.7, kwh_today: 16.8, temp: 23.9, humidity: 50, area_m2: 85 },
    { id: "lobby", floor: 0, name: "Lobby + Técnico (Planta Baja)", status: "normal", devices: 5, rssi: null, power_kw: 1.6, kwh_today: 38.4, temp: 22.0, humidity: 45, area_m2: 120 }
  ],
  internet: ISP
};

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
    { id: "power_lobby", name: "Medidor General", type: "energy", protocol: "mqtt", signal_type: "digital", status: "online", power_w: 5, data: { voltage: 220, amps: 18.4, watts: 4200, kwh_today: 98 } }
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

const flowNodeIcons = { flame: Flame, globe: Globe, antenna: Antenna, shuffle: Shuffle, circle: Circle, laptop: Laptop, chart: BarChart3, thermometer: Thermometer, door: DoorOpen, zap: Zap };
const flowScenarios = {
  smoke: {
    title: "Evento Crítico: sensor_humo_401 → Dashboard",
    event: "smoke_detected",
    nodes: [
      { icon: "flame", name: "smoke_401", type: "device", protocol: "Zigbee 2.4GHz", signal: "digital", power: "1.5W", status: "critical", meta: "Batería: 88% | Payload: 64 bytes" },
      { icon: "globe", name: "gateway_401", type: "gateway", protocol: "Wi-Fi 2.4GHz", signal: "digital", power: "3W", status: "normal", meta: "RSSI: -64 dBm | Latencia: 12ms" },
      { icon: "antenna", name: "router_401", type: "network", protocol: "Ethernet Cat6", signal: "digital", power: "12W", status: "normal", meta: "1000 Mbps FD | 0 errores CRC" },
      { icon: "shuffle", name: "switch_piso_4", type: "network", protocol: "Fibra MM 50/125", signal: "digital", power: "15W", status: "normal", meta: "1 Gbps | Pérdida: 1.2 dB | RX: -18 dBm" },
      { icon: "circle", name: "core_switch", type: "network", protocol: "Fibra 10G", signal: "digital", power: "65W", status: "normal", meta: "10 Gbps | Pérdida: 0.8 dB" },
      { icon: "laptop", name: "servidor", type: "server", protocol: "WebSocket TLS 1.3", signal: "digital", power: "180W", status: "normal", meta: "Proc: 8ms | QoS: 1" },
      { icon: "chart", name: "Dashboard", type: "ui", protocol: "HTTP/WS", signal: "digital", power: "—", status: "alert", meta: "Alerta renderizada | Sonido activado" }
    ],
    arrows: [
      { label: "Zigbee → WiFi", detail: "Digital | 1.5W | 12ms" },
      { label: "WiFi → Eth", detail: "Digital | -64 dBm | 0 err" },
      { label: "Eth → Fibra", detail: "Digital | 1 Gbps | 1.2 dB" },
      { label: "Fibra ↑", detail: "Digital | 10 Gbps | 0.8 dB" },
      { label: "Fibra → WS", detail: "Digital | TLS 1.3 | 8ms" },
      { label: "WS → UI", detail: "Digital | Renderizado" }
    ],
    summary: [
      { label: "Saltos", value: "6" },
      { label: "Latencia red", value: "18ms" },
      { label: "Latencia total", value: "26ms" },
      { label: "Consumo ruta", value: "276.5W" },
      { label: "Protocolos", value: "5" },
      { label: "Tipo señal", value: "100% Digital" }
    ],
    payload: {
      id: "smoke_401", floor: 4, apartment: "401",
      signal_chain: "zigbee→wifi→ethernet→fiber→websocket",
      event: "smoke_detected", detected: true, battery: 88,
      timestamp: "2026-06-01T12:34:15Z", latency_ms: 26, hops: 6,
      signal_type: "digital", analog_percentage: 0
    }
  },
  temp: {
    title: "Evento: sensor_temp_601 → Dashboard",
    event: "temperature_reading",
    nodes: [
      { icon: "thermometer", name: "temp_601", type: "device", protocol: "Wi-Fi 2.4GHz", signal: "digital", power: "1.2W", status: "normal", meta: "RSSI: -58 dBm | Batería: 88%" },
      { icon: "antenna", name: "router_601", type: "network", protocol: "Ethernet Cat6", signal: "digital", power: "12W", status: "normal", meta: "1000 Mbps FD | 0 errores CRC" },
      { icon: "shuffle", name: "switch_piso_6", type: "network", protocol: "Fibra MM 50/125", signal: "digital", power: "15W", status: "normal", meta: "1 Gbps | Pérdida: 2.1 dB | RX: -19 dBm" },
      { icon: "circle", name: "core_switch", type: "network", protocol: "Fibra 10G", signal: "digital", power: "65W", status: "normal", meta: "10 Gbps | Pérdida: 0.8 dB" },
      { icon: "laptop", name: "servidor", type: "server", protocol: "MQTT Broker", signal: "digital", power: "180W", status: "normal", meta: "QoS 1 | Proc: 5ms" },
      { icon: "chart", name: "Dashboard", type: "ui", protocol: "HTTP/WS", signal: "digital", power: "—", status: "normal", meta: "Dato mostrado | Gráfico actualizado" }
    ],
    arrows: [
      { label: "WiFi → Eth", detail: "Digital | -58 dBm | 0 err" },
      { label: "Eth → Fibra", detail: "Digital | 1 Gbps | 2.1 dB" },
      { label: "Fibra ↓", detail: "Digital | 10 Gbps | 0.8 dB" },
      { label: "Fibra → MQTT", detail: "Digital | QoS 1 | 5ms" },
      { label: "MQTT → UI", detail: "Digital | Renderizado" }
    ],
    summary: [
      { label: "Saltos", value: "5" },
      { label: "Latencia red", value: "14ms" },
      { label: "Latencia total", value: "19ms" },
      { label: "Consumo ruta", value: "273.2W" },
      { label: "Protocolos", value: "4" },
      { label: "Tipo señal", value: "100% Digital" }
    ],
    payload: {
      id: "temp_601", floor: 6, apartment: "601",
      signal_chain: "wifi→ethernet→fiber→mqtt",
      temperature: 24.5, humidity: 52, battery: 88,
      connected_to: "router_601",
      timestamp: "2026-06-01T12:34:00Z", latency_ms: 19, hops: 5,
      signal_type: "digital", analog_percentage: 0
    }
  },
  door: {
    title: "Evento: cerradura_301 → Notificación",
    event: "door_unlocked",
    nodes: [
      { icon: "door", name: "lock_301", type: "device", protocol: "Zigbee 2.4GHz", signal: "digital", power: "2W", status: "warning", meta: "Batería: 80% | Estado: unlocked" },
      { icon: "globe", name: "gateway_301", type: "gateway", protocol: "Wi-Fi 2.4GHz", signal: "digital", power: "3W", status: "normal", meta: "RSSI: -59 dBm | Latencia: 10ms" },
      { icon: "antenna", name: "router_301", type: "network", protocol: "Ethernet Cat6", signal: "digital", power: "12W", status: "normal", meta: "1000 Mbps FD | 0 errores CRC" },
      { icon: "shuffle", name: "switch_piso_3", type: "network", protocol: "Fibra MM 50/125", signal: "digital", power: "15W", status: "normal", meta: "1 Gbps | Pérdida: 1.5 dB" },
      { icon: "circle", name: "core_switch", type: "network", protocol: "Fibra 10G", signal: "digital", power: "65W", status: "normal", meta: "10 Gbps | Pérdida: 0.8 dB" },
      { icon: "laptop", name: "servidor", type: "server", protocol: "WebSocket TLS 1.3", signal: "digital", power: "180W", status: "normal", meta: "Proc: 6ms | Notificación push" },
      { icon: "chart", name: "Dashboard", type: "ui", protocol: "HTTP/WS", signal: "digital", power: "—", status: "warning", meta: "Notificación | Badge amarillo" }
    ],
    arrows: [
      { label: "Zigbee → WiFi", detail: "Digital | 2W | 10ms" },
      { label: "WiFi → Eth", detail: "Digital | -59 dBm | 0 err" },
      { label: "Eth → Fibra", detail: "Digital | 1 Gbps | 1.5 dB" },
      { label: "Fibra ↑", detail: "Digital | 10 Gbps | 0.8 dB" },
      { label: "Fibra → WS", detail: "Digital | TLS 1.3 | 6ms" },
      { label: "WS → UI", detail: "Digital | Notificación" }
    ],
    summary: [
      { label: "Saltos", value: "6" },
      { label: "Latencia red", value: "16ms" },
      { label: "Latencia total", value: "22ms" },
      { label: "Consumo ruta", value: "277W" },
      { label: "Protocolos", value: "5" },
      { label: "Tipo señal", value: "100% Digital" }
    ],
    payload: {
      id: "door_301", floor: 3, apartment: "301",
      signal_chain: "zigbee→wifi→ethernet→fiber→websocket",
      status: "unlocked", method: "manual", since: "12:20:00",
      battery: 80, timestamp: "2026-06-01T12:20:00Z",
      latency_ms: 22, hops: 6, signal_type: "digital", analog_percentage: 0
    }
  },
  power: {
    title: "Evento: medidor_501 → Alerta de consumo",
    event: "high_power_consumption",
    nodes: [
      { icon: "zap", name: "power_501", type: "device", protocol: "MQTT", signal: "digital", power: "3W", status: "warning", meta: "V: 219V | A: 9.1A | W: 2100" },
      { icon: "antenna", name: "router_501", type: "network", protocol: "Ethernet Cat6", signal: "digital", power: "12W", status: "normal", meta: "1000 Mbps FD | 0 errores CRC" },
      { icon: "shuffle", name: "switch_piso_5", type: "network", protocol: "Fibra MM 50/125", signal: "digital", power: "15W", status: "normal", meta: "1 Gbps | Pérdida: 1.8 dB" },
      { icon: "circle", name: "core_switch", type: "network", protocol: "Fibra 10G", signal: "digital", power: "65W", status: "normal", meta: "10 Gbps | Pérdida: 0.8 dB" },
      { icon: "laptop", name: "servidor", type: "server", protocol: "MQTT Broker", signal: "digital", power: "180W", status: "normal", meta: "QoS 1 | Proc: 4ms | Umbral excedido" },
      { icon: "chart", name: "Dashboard", type: "ui", protocol: "HTTP/WS", signal: "digital", power: "—", status: "warning", meta: "Alerta amarilla | Costo: 32.76 BOB" }
    ],
    arrows: [
      { label: "MQTT → Eth", detail: "Digital | 3W | 4ms" },
      { label: "Eth → Fibra", detail: "Digital | 1 Gbps | 1.8 dB" },
      { label: "Fibra ↓", detail: "Digital | 10 Gbps | 0.8 dB" },
      { label: "Fibra → MQTT", detail: "Digital | QoS 1 | 4ms" },
      { label: "MQTT → UI", detail: "Digital | Alerta" }
    ],
    summary: [
      { label: "Saltos", value: "5" },
      { label: "Latencia red", value: "12ms" },
      { label: "Latencia total", value: "16ms" },
      { label: "Consumo ruta", value: "275W" },
      { label: "Protocolos", value: "4" },
      { label: "Tipo señal", value: "100% Digital" }
    ],
    payload: {
      id: "power_501", floor: 5, apartment: "501",
      signal_chain: "mqtt→ethernet→fiber→mqtt",
      voltage: 219, amps: 9.1, watts: 2100, kwh_today: 14.8,
      cost_today_bob: 32.76, timestamp: "2026-06-01T12:30:00Z",
      latency_ms: 16, hops: 5, signal_type: "digital", analog_percentage: 0
    }
  }
};

function fmtNum(n, d) { return Number(n).toFixed(d || 1); }
function costBob(kwh) { return fmtNum(kwh * TARIFA_BOB, 2); }
function barColor(pct) { return pct < 50 ? 'bg-emerald-500' : pct < 80 ? 'bg-amber-500' : 'bg-rose-500'; }
function statusColor(s) { return s === 'normal' ? 'text-emerald-400' : s === 'warning' ? 'text-amber-400' : 'text-rose-400'; }
function statusBg(s) { return s === 'normal' ? 'bg-emerald-500/10 border-emerald-500/20' : s === 'warning' ? 'bg-amber-500/10 border-amber-500/20' : 'bg-rose-500/10 border-rose-500/20'; }
function statusText(s) { return s === 'normal' ? 'Normal' : s === 'warning' ? 'Advertencia' : 'Crítico'; }
function signalBadgeCls(protocol) {
  const map = { wifi: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30', ethernet: 'text-amber-400 bg-amber-500/10 border-amber-500/30', fiber: 'text-sky-400 bg-sky-500/10 border-sky-500/30', zigbee: 'text-violet-400 bg-violet-500/10 border-violet-500/30', mqtt: 'text-rose-400 bg-rose-500/10 border-rose-500/30' };
  return map[protocol] || 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30';
}
function signalBadgeText(protocol) {
  const map = { wifi: 'Wi-Fi', ethernet: 'Ethernet', fiber: 'Fibra', zigbee: 'Zigbee', mqtt: 'MQTT' };
  return map[protocol] || (protocol || '').toUpperCase();
}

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

function oscColor(protocol) {
  const map = { wifi: "#10b981", zigbee: "#8b5cf6", ethernet: "#f59e0b", fiber: "#06b6d4", mqtt: "#f43f5e" };
  return map[protocol] || "#10b981";
}

// =============================
// SEÑALES — ESPECIFICACIONES FÍSICAS POR MEDIO
// =============================
const signalMedia = {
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
    noiseImmunity: "Alta (balance diferencial + ferritas)",
    signalType: "Digital — Trama Ethernet (MAC + LLC)",
    protocolStack: "IEEE 802.3 — CSMA/CD → Switch → Full Duplex",
    rxFreq: null,
    txPowerDbm: null,
    noiseFloorDbm: null,
    analogBandwidthHz: null
  },
  wifi: {
    label: "Wi-Fi 802.11ac (5 GHz)",
    medium: "Radiofrecuencia — Espacio Libre",
    impedance: "50 Ω (antena + línea de transmisión)",
    encoding: "OFDM — 256-QAM / 64-QAM / BPSK (adaptativo)",
    freq: "2.4 GHz (CH 1-11) / 5 GHz (CH 36-165)",
    voltage: "—",
    bitsPerSymbol: "8 bits/símbolo (256-QAM) … 1 bit/símbolo (BPSK)",
    attenPerM: "FSPL: 32.4 + 20·log₁₀(f[MHz]) + 20·log₁₀(d[km])",
    maxLength: "30-50 m interiores (depende de muros)",
    nextMin: "—",
    returnLoss: "—",
    ber: "~10⁻⁶ (depende de SNR)",
    latencyPerHop: "3-10 ms (contienda CSMA/CA)",
    noiseImmunity: "Media — susceptible a interferencia co-canal y solapamiento",
    signalType: "Digital — Trama 802.11 (PLCP + PPDU)",
    protocolStack: "IEEE 802.11 — CSMA/CA → ACK → RTS/CTS",
    rxFreq: "2.4 GHz / 5 GHz",
    txPowerDbm: "20 dBm (100 mW típico AP)",
    noiseFloorDbm: "-87 dBm a -95 dBm",
    analogBandwidthHz: 20000000
  },
  zigbee: {
    label: "Zigbee 3.0 (IEEE 802.15.4)",
    medium: "Radiofrecuencia — Mesh 2.4 GHz",
    impedance: "50 Ω",
    encoding: "O-QPSK + DSSS (Direct Sequence Spread Spectrum)",
    freq: "2.4 GHz (CH 11-26, 5 MHz espaciado)",
    voltage: "—",
    bitsPerSymbol: "4 bits/símbolo",
    attenPerM: "FSPL similar a WiFi + pérdida por muros (~15 dB c/u)",
    maxLength: "10-20 m interiores (con mesh puede saltar)",
    nextMin: "—",
    returnLoss: "—",
    ber: "~10⁻⁵",
    latencyPerHop: "10-30 ms por salto mesh",
    noiseImmunity: "Alta (DSSS + CSMA/CA)",
    signalType: "Digital — Trama 802.15.4 (SHR + PHR + PSDU)",
    protocolStack: "IEEE 802.15.4 → Zigbee NWK → APS → ZCL",
    rxFreq: "2.4 GHz ISM",
    txPowerDbm: "8 dBm (6.3 mW típico)",
    noiseFloorDbm: "-92 dBm",
    analogBandwidthHz: 2000000
  },
  fiber: {
    label: "Fibra Óptica Multimodo OM3 (10GBase-SR)",
    medium: "Vidrio — Fibra Óptica 50/125 μm",
    impedance: "— (No aplica; transmisión óptica)",
    encoding: "NRZ (64B/66B para 10G)",
    freq: "λ = 850 nm (VCSEL) / 1310 nm (FP-Laser)",
    voltage: "— (Potencia óptica en dBm)",
    bitsPerSymbol: "1 bit/símbolo (NRZ) — 10.3125 Gbaud",
    attenPerM: "0.5 dB/km @ 850nm; 0.3 dB/km @ 1310nm",
    maxLength: "300 m (OM3 @ 10G) / 550 m (OM4)",
    nextMin: "—",
    returnLoss: "— (ORL > 26 dB)",
    ber: "< 10⁻¹²",
    latencyPerHop: "~4.9 μs/km (fibra) + 1-2 μs conector",
    noiseImmunity: "Máxima — inmune a RFI/EMI",
    signalType: "Digital — Pulsos ópticos modulados",
    protocolStack: "IEEE 802.3ae — 10GBASE-SR → WDM (si aplica)",
    rxFreq: "λ 850 nm",
    txPowerDbm: "-2.0 dBm (TX VCSEL típico)",
    noiseFloorDbm: "-18 dBm (RX sensibilidad)",
    analogBandwidthHz: null
  },
  mqtt: {
    label: "MQTT sobre TCP/IP",
    medium: "Capa de Aplicación (sobre IP — cualquier medio físico)",
    impedance: "—",
    encoding: "UTF-8 → TCP Segment → IP Packet → Ethernet/WiFi/…",
    freq: "— (Depende del medio subyacente)",
    voltage: "—",
    bitsPerSymbol: "— (Depende del medio subyacente)",
    attenPerM: "— (Depende del medio subyacente)",
    maxLength: "— (Ilimitado, enrutado por IP)",
    nextMin: "—",
    returnLoss: "—",
    ber: "— (Depende del medio subyacente)",
    latencyPerHop: "1-5 ms (procesamiento broker) + latencia red",
    noiseImmunity: "— (Depende del medio subyacente)",
    signalType: "Digital — Payload JSON sobre TCP",
    protocolStack: "MQTT 3.1.1 / 5.0 → TCP → IP → [Medio Físico]",
    rxFreq: null,
    txPowerDbm: null,
    noiseFloorDbm: null,
    analogBandwidthHz: null
  }
};

const signalMediaAnalog = {
  coaxial: {
    label: "CCTV Analógico CVBS (PAL)",
    medium: "Coaxial RG-59 75 Ω",
    encoding: "PAL/NTSC — Modulación Amplitud (Sync Negativo)",
    freq: "~5 MHz ancho de banda video",
    voltage: "1 Vpp (video compuesto) + 0.3 Vpp (sync)",
    snr: "> 48 dB (señal nominal)",
    attenPer100m: "5 dB @ 5 MHz (RG-59)",
    maxLength: "200-300 m (con compensación)",
    interference: "Loop de tierra, diafonía de 50/60 Hz",
    signalType: "Analógica — Variación de tensión continua + sincronismo"
  },
  loop420ma: {
    label: "Sensor 4-20 mA (Lazo de Corriente)",
    medium: "Par de cobre 2 hilos 18-22 AWG",
    encoding: "4-20 mA DC proporcional a la variable medida",
    voltage: "12-24 V DC (alimentación lazo)",
    range: "4 mA = 0% ; 20 mA = 100% ; < 4 mA = fallo",
    resolution: "0.1% del span típico",
    accuracy: "±0.5% (incluye linealidad + histéresis)",
    maxLength: "> 1000 m (depende de resistencia de lazo)",
    interference: "Inductiva (motores cercanos) — usar cable blindado",
    signalType: "Analógica — Corriente continua proporcional"
  },
  sensor010v: {
    label: "Sensor 0-10 V DC",
    medium: "Par de cobre 3 hilos (señal + GND + alimentación)",
    encoding: "0-10 V DC lineal",
    voltage: "0-10 V DC (señal) ; 24 V DC (alimentación)",
    resolution: "0.01 V típico (ADC 10-12 bits)",
    accuracy: "±1%",
    maxLength: "50-100 m (caída resistiva)",
    interference: "Captación capacitiva — usar par trenzado blindado",
    signalType: "Analógica — Tensión continua proporcional"
  },
  twoWire: {
    label: "Interfono 2 Hilos (Audio Analógico)",
    medium: "Par de cobre 2 hilos",
    encoding: "AM / FM — Señal de audio en banda base",
    freq: "300 Hz — 3.4 kHz (voz)",
    voltage: "12 V DC (alimentación fantasma)",
    snr: "> 40 dB",
    maxLength: "500 m típico",
    interference: "Cruce de pares (crosstalk) — usar pares balanceados",
    signalType: "Analógica — Forma de onda de audio"
  }
};

const calcPowerBudget = (txDbm, attenTotal, rxSensitivity) => {
  const rxDbm = txDbm - attenTotal;
  const margin = rxDbm - rxSensitivity;
  return { txDbm: Math.round(txDbm * 10) / 10, rxDbm: Math.round(rxDbm * 10) / 10, attenTotal: Math.round(attenTotal * 10) / 10, margin: Math.round(margin * 10) / 10 };
};

const calcWifiFSPL = (freqMHz, distM) => 32.4 + 20 * Math.log10(freqMHz) + 20 * Math.log10(distM / 1000);

const getDeviceSignalChain = (device) => {
  if (!device) return null;
  const medium = signalMedia[device.protocol] || null;
  const isAnalog = device.signal_type === "analog";
  const analogMedium = isAnalog ? (signalMediaAnalog[device.protocol] || null) : null;

  let hopData = { device, medium, isAnalog, analogMedium, powerBudget: null, fspl: null };
  if (device.protocol === "wifi" && device.data && device.data.rssi) {
    const txPower = 20;
    const rssi = device.data.rssi;
    const pathLoss = txPower - rssi;
    hopData.powerBudget = calcPowerBudget(txPower, pathLoss, -85);
    hopData.fspl = pathLoss;
  } else if (device.protocol === "fiber" && device.data) {
    const tx = device.data.wan_mbps > 100 ? -2 : -6;
    const rx = device.data.rssi || -18;
    const atten = tx - rx;
    hopData.powerBudget = calcPowerBudget(tx, atten, -20);
  } else if (device.protocol === "zigbee") {
    const txPower = 8;
    const rssi = device.data && device.data.rssi ? device.data.rssi : -65;
    const pathLoss = txPower - rssi;
    hopData.powerBudget = calcPowerBudget(txPower, pathLoss, -92);
    hopData.fspl = pathLoss;
  } else if (device.protocol === "ethernet" && device.data && device.data.bandwidth_mbps) {
    const lengthM = 15;
    const attenCat6 = lengthM * 0.05;
    hopData.powerBudget = calcPowerBudget(2, attenCat6, -8);
  }
  return hopData;
};

const ANALOG_SIGNAL_META = {
  coaxial: { type: "Video Compuesto CVBS", format: "PAL", impedance: "75 Ω", vpp: "1.0 V", freq: "~5 MHz", snr: ">48 dB", atten: "5 dB/100m" },
  "2-hilos": { type: "Audio Analógico", format: "AM/FM banda base", impedance: "600 Ω", vpp: "0.5-1.0 V", freq: "300 Hz-3.4 kHz", snr: ">40 dB", atten: "0.5 dB/km" },
  "4-20mA": { type: "Lazo de Corriente 4-20mA", format: "DC proporcional", impedance: "250 Ω (receptor)", vpp: "4-20 mA", freq: "DC (hasta ~10 Hz)", snr: ">60 dB", atten: "0.1% caída/100m" },
  "0-10V": { type: "Tensión Analógica 0-10V", format: "DC lineal", impedance: ">10 kΩ (entrada)", vpp: "0-10 V", freq: "DC (hasta ~100 Hz)", snr: ">50 dB", atten: "0.5 V caída/100m" },
  "12V AC": { type: "Timbre AC 12V", format: "Onda sinusoidal AC", impedance: "8-16 Ω (campana)", vpp: "12 V RMS", freq: "50 Hz", snr: "—", atten: "2 V/100m" }
};

function NavItem({ icon: Icon, label, isActive, onClick, badge }) {
  return (
    <button onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all cursor-pointer ${isActive ? "bg-indigo-600/20 text-indigo-300 border border-indigo-500/30" : "text-slate-400 hover:bg-slate-800 hover:text-slate-200 border border-transparent"}`}>
      <Icon className="w-5 h-5" /><span>{label}</span>
      {badge > 0 && <span className="ml-auto bg-rose-500 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">{badge}</span>}
    </button>
  );
}

export default function SmartBuildingMonitor() {
  const [currentView, setCurrentView] = useState("dashboard");
  const [selectedApt, setSelectedApt] = useState(null);
  const [selectedFlow, setSelectedFlow] = useState("smoke");
  const [alerts, setAlerts] = useState(initialAlerts.map(a => ({ ...a, acked: false })));
  const [faseOnda, setFaseOnda] = useState(0);
  const [energyTab, setEnergyTab] = useState("building");
  const [bwTab, setBwTab] = useState("building");
  const [signalTab, setSignalTab] = useState("building");
  const [expandedSignalDev, setExpandedSignalDev] = useState(null);
  const [expandedAptDev, setExpandedAptDev] = useState(null);

  const activeAlertsCount = alerts.filter(a => !a.acked).length;
  const scopeDev = findDeviceById(expandedSignalDev);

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
  const renderIcon = (iconKey, className) => { const IC = flowNodeIcons[iconKey]; return IC ? <IC className={className} /> : null; };
  const renderAlertIcon = (type, className) => { const IC = alertIconMap[type]; return IC ? <IC className={className} /> : null; };

  const genFiberOptical = (device) => {
    const bw = device?.data?.lan_mbps || 10000;
    const pulseWidth = Math.max(12, Math.min(60, 80000 / bw));
    const noiseLvl = device?.data?.rssi ? Math.abs(device.data.rssi) / 120 : 0.025;
    let pts = [];
    for (let x = 0; x <= 400; x += 2) {
      const bit = Math.floor(x / pulseWidth) % 2;
      const t = (x % pulseWidth) / pulseWidth;
      const transition = pulseWidth * 0.15;
      const edge = t < transition / pulseWidth ? Math.sin(t / (transition / pulseWidth) * Math.PI / 2) : t > 1 - transition / pulseWidth ? Math.sin((1 - t) / (transition / pulseWidth) * Math.PI / 2) : 1;
      let y = bit ? 50 - 30 * edge : 50 + 5;
      y += (Math.random() - 0.5) * noiseLvl * 30;
      pts.push(x + "," + y);
    }
    return "M " + pts.join(" L ");
  };

  const genEthernetPAM5 = (device) => {
    const bw = device?.data?.bandwidth_mbps || 100;
    const symbolRate = Math.max(5, Math.min(40, 4000 / bw));
    const errRate = device?.data?.crc_errors || 0;
    const glitchProb = Math.min(0.3, errRate / 50);
    const levels = [-35, -18, 0, 18, 35];
    let pts = [], lastLvl = 2;
    for (let x = 0; x <= 400; x += 4) {
      if (x % symbolRate === 0) lastLvl = Math.floor(Math.random() * 5);
      let y = 50 + levels[lastLvl];
      if (Math.random() < glitchProb) y += (Math.random() - 0.5) * 20;
      pts.push(x + "," + y);
    }
    return "M " + pts.join(" L ");
  };

  const genWifiCarrier = (device) => {
    const rssi = device?.data?.rssi || -60;
    const noiseMult = Math.max(0.05, Math.min(0.5, (-rssi - 30) / 120));
    const freq = device?.data?.channel ? (device.data.channel <= 3 ? 0.06 : device.data.channel <= 8 ? 0.08 : 0.1) : 0.08;
    let pts = [];
    for (let x = 0; x <= 400; x += 4) {
      let y = 50 + Math.sin(x * freq + faseOnda) * (30 - noiseMult * 10);
      y += (Math.random() - 0.5) * noiseMult * 50;
      pts.push(x + "," + y);
    }
    return "M " + pts.join(" L ");
  };

  const genAnalogWave = (device) => {
    const type = device?.protocol;
    let pts = [];
    for (let x = 0; x <= 400; x += 4) {
      const t = x / 400;
      let y = 50;
      if (type === "coaxial") {
        const sync = t < 0.04 ? -20 : t < 0.08 ? 15 : 0;
        y += Math.sin(t * Math.PI * 6) * 20 + sync + Math.sin(t * Math.PI * 0.5 + faseOnda) * 5;
      } else if (type === "4-20mA" || type === "loop420ma") {
        const mA = device?.data?.signal_ma || 12;
        const level = (mA - 4) / 16;
        y += (level - 0.5) * 40 + Math.sin(t * Math.PI * 1.5) * 3;
      } else if (type === "0-10V" || type === "sensor010v") {
        const v = device?.data?.signal_v || 5;
        const level = v / 10;
        y += (level - 0.5) * 40 + Math.sin(t * Math.PI * 2) * 2;
      } else if (type === "2-hilos" || type === "twoWire") {
        y += Math.sin(t * Math.PI * 2 + faseOnda) * 25 + Math.sin(t * Math.PI * 0.3) * 10;
      } else if (type === "12V AC") {
        y += Math.sin(t * Math.PI * 4 + faseOnda) * 30;
      } else {
        y += Math.sin(t * Math.PI * 3) * 20 + Math.sin(t * Math.PI * 0.7 + faseOnda) * 15;
      }
      y += (Math.random() - 0.5) * 3;
      pts.push(x + "," + y);
    }
    return "M " + pts.join(" L ");
  };

  const genFiberNRZ = (device) => {
    const bw = device?.data?.lan_mbps || 10000;
    const bitW = Math.max(6, Math.min(40, 40000 / bw));
    let pts = [];
    for (let x = 0; x <= 400; x += 2) {
      const bit = Math.floor(x / bitW) % 2;
      const y = bit ? 25 : 75;
      pts.push(x + "," + y);
    }
    return "M " + pts.join(" L ");
  };

  const genEthernetLogic = (device) => {
    const bw = device?.data?.bandwidth_mbps || 100;
    const pktLen = Math.max(10, Math.min(50, 5000 / bw));
    const errRate = device?.data?.crc_errors || 0;
    const glitchProb = Math.min(0.3, errRate / 40);
    let pts = [], high = true;
    for (let x = 0; x <= 400; x += 2) {
      if (x % pktLen === 0) high = !high;
      let y = high ? 25 : 75;
      if (Math.random() < glitchProb) { y += (Math.random() - 0.5) * 25; high = !high; }
      pts.push(x + "," + y);
    }
    return "M " + pts.join(" L ");
  };

  const genDigitalPulses = (device) => {
    const bw = device?.data?.bandwidth_mbps || 50;
    const pulseW = Math.max(10, Math.min(50, 4000 / Math.max(1, bw)));
    const rssi = device?.data?.rssi || -60;
    const glitchProb = Math.min(0.3, (-rssi - 40) / 150);
    let pts = [], high = true;
    for (let x = 0; x <= 400; x += pulseW) {
      let y = high ? 25 : 75;
      if (Math.random() < glitchProb) y += (Math.random() - 0.5) * 25;
      pts.push(x + "," + y);
      pts.push(Math.min(x + pulseW, 400) + "," + y);
      high = !high;
    }
    return "M " + pts.join(" L ");
  };

  const renderDeviceOscilloscope = (dev) => {
    if (!dev) {
      return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          <div className="bg-[#0e121e] border border-emerald-900/30 rounded-2xl overflow-hidden flex flex-col">
            <div className="p-5 border-b border-slate-800 bg-slate-900/30 flex justify-between items-center z-10">
              <h3 className="font-bold text-emerald-400 flex items-center gap-2"><Wifi className="w-5 h-5" /> Osciloscopio RF</h3>
              <span className="text-[10px] bg-emerald-950/50 border border-emerald-900 text-emerald-400 px-2 py-1 rounded">2.4 GHz</span>
            </div>
            <div className="p-6 flex-1 flex flex-col justify-center z-10">
              <div className="h-40 bg-[#090c15] rounded-xl border border-slate-800 relative overflow-hidden mb-4 shadow-inner">
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "linear-gradient(#334155 1px, transparent 1px), linear-gradient(90deg, #334155 1px, transparent 1px)", backgroundSize: "20px 20px" }}></div>
                <svg className="w-full h-full absolute inset-0"><path d={genWifiCarrier(null)} fill="none" stroke="#10b981" strokeWidth="2" style={{ filter: "drop-shadow(0 0 4px #10b981)" }} /></svg>
              </div>
              <div className="text-xs text-slate-400 text-center">Selecciona un dispositivo para ver su forma de onda específica</div>
            </div>
          </div>
          <div className="bg-[#0e121e] border border-blue-900/30 rounded-2xl overflow-hidden flex flex-col">
            <div className="p-5 border-b border-slate-800 bg-slate-900/30 flex justify-between items-center z-10">
              <h3 className="font-bold text-blue-400 flex items-center gap-2"><Plug className="w-5 h-5" /> Analizador Lógico</h3>
              <span className="text-[10px] bg-blue-950/50 border border-blue-900 text-blue-400 px-2 py-1 rounded">Digital</span>
            </div>
            <div className="p-6 flex-1 flex flex-col justify-center z-10">
              <div className="h-40 bg-[#090c15] rounded-xl border border-slate-800 relative overflow-hidden mb-4 shadow-inner">
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "linear-gradient(#334155 1px, transparent 1px), linear-gradient(90deg, #334155 1px, transparent 1px)", backgroundSize: "20px 20px" }}></div>
                <svg className="w-full h-full absolute inset-0"><path d={genDigitalPulses(null)} fill="none" stroke="#3b82f6" strokeWidth="2" style={{ filter: "drop-shadow(0 0 4px #3b82f6)" }} /></svg>
              </div>
              <div className="text-xs text-slate-400 text-center">Selecciona un dispositivo para ver su trama digital</div>
            </div>
          </div>
        </div>
      );
    }
    const proto = dev.protocol;
    const col = oscColor(proto);
    const isAnalog = dev.signal_type === "analog";
    const isWireless = proto === "wifi" || proto === "zigbee";
    const isFiber = proto === "fiber";
    const isEth = proto === "ethernet";

    let rfTitle, rfBadge, rfDesc, rfWave, rfColor;
    let logicTitle, logicBadge, logicDesc, logicWave, logicColor;

    if (isAnalog) {
      const signalLabel = dev?.data?.signal_ma ? dev.data.signal_ma + " mA" : dev?.data?.signal_v ? dev.data.signal_v + "V" : dev?.data?.signal_db ? dev.data.signal_db + " dB" : "Tiempo Real";
      rfTitle = "Osciloscopio Analógico"; rfBadge = signalLabel; rfDesc = "Forma de onda analógica del sensor " + dev.name + ". Señal " + (dev.protocol === "coaxial" ? "de video compuesto CVBS/PAL." : dev.protocol === "4-20mA" ? "de lazo de corriente 4-20 mA proporcional a la variable medida." : dev.protocol === "0-10V" ? "de tensión DC 0-10V lineal." : "de audio en banda base."); rfWave = genAnalogWave(dev); rfColor = col;
      logicTitle = "Analizador Serial"; logicBadge = "ADC 10-12 bits"; logicDesc = "Digitalización de " + dev.name + " vía ADC. Muestreo a " + (dev.protocol === "coaxial" ? "13.5 MHz (PAL)." : dev.protocol === "4-20mA" ? "10 Hz con resolución 0.1% del span." : dev.protocol === "0-10V" ? "100 Hz, ADC 10-12 bits." : "8 kHz (audio digitalizado)."); logicWave = genDigitalPulses(dev); logicColor = "#3b82f6";
    } else if (isFiber) {
      const bw = dev?.data?.lan_mbps || dev?.data?.wan_mbps || 10000;
      rfTitle = "Osciloscopio Óptico"; rfBadge = bw >= 10000 ? "10G Base-SR" : bw >= 1000 ? "1G Base-LX" : "100M-FX"; rfDesc = "Tren de pulsos ópticos NRZ de " + dev.name + ". " + (bw >= 10000 ? "VCSEL 850nm a 10.3125 Gbaud." : bw >= 1000 ? "FP-Laser 1310nm a 1.25 Gbaud." : "LED 1310nm a 125 Mbaud.") + " Potencia TX: " + (dev?.data?.wan_mbps > 100 ? "-2 dBm" : "-6 dBm") + "."; rfWave = genFiberOptical(dev); rfColor = col;
      logicTitle = "Analizador Lógico Óptico"; logicBadge = bw >= 10000 ? "NRZ 64B/66B" : bw >= 1000 ? "NRZ 8B/10B" : "NRZ 4B/5B"; logicDesc = "Trama digital " + (bw >= 10000 ? "10GBASE-SR" : bw >= 1000 ? "1000BASE-LX" : "100BASE-FX") + ". Codificación " + (bw >= 10000 ? "64B/66B" : bw >= 1000 ? "8B/10B" : "4B/5B") + " a " + (bw >= 10000 ? "10.3125" : bw >= 1000 ? "1.25" : "0.125") + " Gbaud."; logicWave = genFiberNRZ(dev); logicColor = col;
    } else if (isEth) {
      const bw = dev?.data?.bandwidth_mbps || 100;
      rfTitle = "Osciloscopio de Cobre"; rfBadge = bw >= 1000 ? "1000BASE-T" : bw >= 100 ? "100BASE-TX" : "10BASE-T"; rfDesc = "Señal " + (bw >= 1000 ? "PAM-5" : "MLT-3") + " sobre UTP Cat6. " + dev.name + " a " + bw + " Mbps. " + (dev?.data?.crc_errors > 0 ? dev.data.crc_errors + " errores CRC detectados." : "0 errores CRC. Full Duplex."); rfWave = genEthernetPAM5(dev); rfColor = col;
      logicTitle = "Analizador Lógico Ethernet"; logicBadge = bw >= 1000 ? "PAM-5" : "MLT-3 / NRZ"; logicDesc = "Trama digital " + (bw >= 1000 ? "1000BASE-T con codificación PAM-5 (5 niveles de tensión)." : bw >= 100 ? "100BASE-TX con codificación MLT-3." : "10BASE-T con codificación Manchester.") + " " + dev.name + " — " + bw + " Mbps FD."; logicWave = genEthernetLogic(dev); logicColor = col;
    } else if (isWireless) {
      const rssi = dev?.data?.rssi || -60;
      const noiseDesc = rssi >= -55 ? "Excelente relación señal/ruido." : rssi >= -65 ? "Buena relación señal/ruido." : rssi >= -75 ? "Relación señal/ruido marginal." : "Mala relación señal/ruido — posible interferencia.";
      const freqBadge = proto === "zigbee" ? "2.4 GHz ISM CH " + (dev?.data?.channel || "15") : (dev?.data?.channel ? "CH " + dev.data.channel : "2.4 / 5 GHz");
      rfTitle = "Osciloscopio RF"; rfBadge = freqBadge; rfDesc = "Portadora " + (proto === "zigbee" ? "Zigbee O-QPSK + DSSS" : "Wi-Fi OFDM") + " de " + dev.name + ". RSSI: " + rssi + " dBm. " + noiseDesc; rfWave = genWifiCarrier(dev); rfColor = col;
      logicTitle = "Analizador Lógico Digital"; logicBadge = proto === "zigbee" ? "802.15.4" : "802.11"; logicDesc = "Trama digital " + (proto === "zigbee" ? "802.15.4 (SHR+PHR+PSDU) de " + dev.name + ". Red mesh." : "802.11 (PLCP+PPDU) de " + dev.name + ". CSMA/CA con ACK.") + " Ancho de banda: " + (dev?.data?.bandwidth_mbps || "N/A") + " Mbps."; logicWave = genDigitalPulses(dev); logicColor = col;
    } else {
      rfTitle = "Osciloscopio Señal"; rfBadge = "Digital"; rfDesc = "Señal de " + dev.name + " (" + proto + ")"; rfWave = genWifiCarrier(dev); rfColor = col;
      logicTitle = "Analizador Lógico"; logicBadge = "Digital"; logicDesc = "Trama digital de " + dev.name; logicWave = genDigitalPulses(dev); logicColor = "#3b82f6";
    }

    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <div className="bg-[#0e121e] border border-emerald-900/30 rounded-2xl overflow-hidden flex flex-col relative">
          <div className="p-5 border-b border-slate-800 bg-slate-900/30 flex justify-between items-center z-10">
            <h3 className="font-bold" style={{ color: rfColor }}>{rfTitle}</h3>
            <span className="text-[10px] bg-slate-800 border border-slate-700 text-slate-300 px-2 py-1 rounded font-mono">{rfBadge}</span>
          </div>
          <div className="p-6 flex-1 flex flex-col justify-center z-10">
            <div className="h-40 bg-[#090c15] rounded-xl border border-slate-800 relative overflow-hidden mb-4 shadow-inner">
              <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "linear-gradient(#334155 1px, transparent 1px), linear-gradient(90deg, #334155 1px, transparent 1px)", backgroundSize: "20px 20px" }}></div>
              <svg className="w-full h-full absolute inset-0">
                <path d={rfWave} fill="none" stroke={rfColor} strokeWidth="2" style={{ filter: "drop-shadow(0 0 4px " + rfColor + ")" }} />
              </svg>
            </div>
            <div className="text-xs text-slate-400 text-center">{rfDesc}</div>
          </div>
        </div>
        <div className="bg-[#0e121e] border border-blue-900/30 rounded-2xl overflow-hidden flex flex-col relative">
          <div className="p-5 border-b border-slate-800 bg-slate-900/30 flex justify-between items-center z-10">
            <h3 className="font-bold" style={{ color: logicColor }}>{logicTitle}</h3>
            <span className="text-[10px] bg-slate-800 border border-slate-700 text-slate-300 px-2 py-1 rounded font-mono">{logicBadge}</span>
          </div>
          <div className="p-6 flex-1 flex flex-col justify-center z-10">
            <div className="h-40 bg-[#090c15] rounded-xl border border-slate-800 relative overflow-hidden mb-4 shadow-inner">
              <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "linear-gradient(#334155 1px, transparent 1px), linear-gradient(90deg, #334155 1px, transparent 1px)", backgroundSize: "20px 20px" }}></div>
              <svg className="w-full h-full absolute inset-0">
                <path d={logicWave} fill="none" stroke={logicColor} strokeWidth="2" style={{ filter: "drop-shadow(0 0 4px " + logicColor + ")" }} />
              </svg>
            </div>
            <div className="text-xs text-slate-400 text-center">{logicDesc}</div>
          </div>
        </div>
      </div>
    );
  };

  const renderDashboard = () => (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">Dashboard General</h1>
          <p className="text-slate-400 text-sm mt-1">Edificio Residencial Inteligente — 6 Pisos, Cochabamba, Bolivia</p>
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
          <div className="flex items-center justify-between mb-3"><span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Costo Hoy</span><DollarSign className="w-6 h-6 text-rose-400" /></div>
          <div className="text-3xl font-bold text-white">{costBob(buildingData.apartments.reduce((s, a) => s + a.kwh_today, 0))} BOB</div>
          <div className="text-sm text-rose-400 mt-1">Tarifa: {TARIFA_BOB} BOB/kWh</div>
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
                      <span className="inline-flex items-center gap-1 text-slate-300"><DollarSign className="w-3 h-3" /> {costBob(a.kwh_today)} BOB/hoy</span>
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

  const renderSignalDetailCard = (device) => {
    const chain = getDeviceSignalChain(device);
    if (!chain) return null;
    const medium = chain.medium;
    const isAnalog = chain.isAnalog;
    const analogMedium = chain.analogMedium;
    const pb = chain.powerBudget;
    return (
      <div className="mt-3 pt-3 border-t border-slate-800">
        <div className="text-xs font-semibold text-indigo-400 mb-2 uppercase tracking-wider inline-flex items-center gap-1.5"><BarChart3 className="w-3.5 h-3.5" /> Inspector de Señal</div>
        {medium && !isAnalog && (
          <div className="space-y-1 text-[11px] text-slate-400">
            <div className="flex justify-between"><span>Medio</span><span className="text-slate-300">{medium.label}</span></div>
            <div className="flex justify-between"><span>Frecuencia</span><span className="text-slate-300">{medium.freq}</span></div>
            <div className="flex justify-between"><span>Codificación</span><span className="text-slate-300">{medium.encoding.split(' (')[0]}</span></div>
            <div className="flex justify-between"><span>TX típico</span><span className="text-slate-300">{medium.txPowerDbm || "—"}</span></div>
            <div className="flex justify-between"><span>Piso ruido</span><span className="text-slate-300">{medium.noiseFloorDbm || "—"}</span></div>
            <div className="flex justify-between"><span>Atenuación</span><span className="text-slate-300">{medium.attenPerM}</span></div>
            <div className="flex justify-between"><span>BER</span><span className="text-slate-300">{medium.ber}</span></div>
            <div className="flex justify-between"><span>Latencia/salto</span><span className="text-slate-300">{medium.latencyPerHop}</span></div>
            <div className="flex justify-between"><span>Inmunidad ruido</span><span className="text-slate-300">{medium.noiseImmunity}</span></div>
          </div>
        )}
        {pb && (
          <div className="mt-2 pt-2 border-t border-slate-800/50">
            <div className="text-[11px] font-semibold text-amber-400 mb-1">Presupuesto de Potencia</div>
            <div className="space-y-1 text-[11px] text-slate-400">
              <div className="flex justify-between"><span>TX</span><span className="text-emerald-400">{pb.txDbm} dBm</span></div>
              <div className="flex justify-between"><span>Atenuación total</span><span className="text-amber-400">{pb.attenTotal} dB</span></div>
              <div className="flex justify-between"><span>RX calculado</span><span className="text-sky-400">{pb.rxDbm} dBm</span></div>
              <div className="flex justify-between"><span>Margen</span><span className={pb.margin > 5 ? 'text-emerald-400' : 'text-rose-400'}>{pb.margin} dB</span></div>
            </div>
          </div>
        )}
        {chain.fspl !== null && (
          <div className="mt-2 pt-2 border-t border-slate-800/50 text-[11px] text-slate-400">
            <div className="flex justify-between"><span>FSPL (Path Loss)</span><span className="text-slate-300">{Math.round(chain.fspl * 10) / 10} dB</span></div>
          </div>
        )}
        {isAnalog && analogMedium && (
          <div className="space-y-1 text-[11px] text-slate-400">
            <div className="flex justify-between"><span>Medio</span><span className="text-slate-300">{analogMedium.medium}</span></div>
            <div className="flex justify-between"><span>Nivel</span><span className="text-slate-300">{analogMedium.voltage}</span></div>
            <div className="flex justify-between"><span>SNR</span><span className="text-slate-300">{analogMedium.snr || analogMedium.accuracy || "—"}</span></div>
            <div className="flex justify-between"><span>Atenuación</span><span className="text-slate-300">{analogMedium.attenPer100m || analogMedium.maxLength}</span></div>
            <div className="flex justify-between"><span>Interferencia</span><span className="text-slate-300">{analogMedium.interference}</span></div>
          </div>
        )}
      </div>
    );
  };

  const renderSignals = () => {
    if (signalTab === "building") {
      return <>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-6">
          <div className="bg-[#0f172a]/85 backdrop-blur border border-slate-700/50 rounded-2xl p-5" style={{ boxShadow: "0 0 20px rgba(16,185,129,0.15)" }}>
            <div className="flex items-center justify-between mb-3"><span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full inline-block bg-emerald-500" /> Wi-Fi (Inalámbrica)</span><Wifi className="w-6 h-6 text-emerald-400" /></div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-slate-400">AP Activos</span><span className="text-white font-mono">7 / 7</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Clientes</span><span className="text-white font-mono">56</span></div>
              <div className="flex justify-between"><span className="text-slate-400">RSSI Promedio</span><span className="text-emerald-400 font-mono">-58 dBm</span></div>
              <div className="flex justify-between"><span className="text-slate-400">RSSI Mínimo</span><span className="text-amber-400 font-mono">-72 dBm (501)</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Canales usados</span><span className="text-white font-mono">1, 6, 11</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Ruido</span><span className="text-white font-mono">-87 dBm prom</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Tipo señal</span><span className={"px-2 py-0.5 rounded text-xs " + signalBadgeCls("ethernet")}>DIGITAL</span></div>
            </div>
          </div>
          <div className="bg-[#0f172a]/85 backdrop-blur border border-slate-700/50 rounded-2xl p-5" style={{ boxShadow: "0 0 20px rgba(245,158,11,0.15)" }}>
            <div className="flex items-center justify-between mb-3"><span className="text-xs font-semibold text-amber-400 uppercase tracking-wider inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full inline-block bg-amber-500" /> Cobre / Ethernet</span><Cable className="w-6 h-6 text-amber-400" /></div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-slate-400">Puertos activos</span><span className="text-white font-mono">28 / 48</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Velocidad</span><span className="text-white font-mono">1000 Mbps</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Duplex</span><span className="text-emerald-400 font-mono">Full</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Errores CRC</span><span className="text-emerald-400 font-mono">0</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Colisiones</span><span className="text-emerald-400 font-mono">0</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Cableado</span><span className="text-white font-mono">Cat6</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Tipo señal</span><span className={"px-2 py-0.5 rounded text-xs " + signalBadgeCls("ethernet")}>DIGITAL</span></div>
            </div>
          </div>
          <div className="bg-[#0f172a]/85 backdrop-blur border border-slate-700/50 rounded-2xl p-5" style={{ boxShadow: "0 0 20px rgba(14,165,233,0.15)" }}>
            <div className="flex items-center justify-between mb-3"><span className="text-xs font-semibold text-sky-400 uppercase tracking-wider inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full inline-block bg-sky-500" /> Fibra Óptica</span><Cable className="w-6 h-6 text-sky-400" /></div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-slate-400">Backbone</span><span className="text-white font-mono">Vertical 7 pisos</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Tipo</span><span className="text-white font-mono">MM 50/125 μm</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Velocidad</span><span className="text-white font-mono">10 Gbps</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Pérdida avg</span><span className="text-emerald-400 font-mono">1.2 dB</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Pérdida máx</span><span className="text-amber-400 font-mono">2.1 dB (P5)</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Potencia RX</span><span className="text-white font-mono">-18 dBm avg</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Tipo señal</span><span className={"px-2 py-0.5 rounded text-xs " + signalBadgeCls("ethernet")}>DIGITAL</span></div>
            </div>
          </div>
          <div className="bg-[#0f172a]/85 backdrop-blur border border-slate-700/50 rounded-2xl p-5" style={{ boxShadow: "0 0 20px rgba(139,92,246,0.15)" }}>
            <div className="flex items-center justify-between mb-3"><span className="text-xs font-semibold text-violet-400 uppercase tracking-wider inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full inline-block bg-violet-500" /> Zigbee / IoT</span><Antenna className="w-6 h-6 text-violet-400" /></div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-slate-400">Dispositivos</span><span className="text-white font-mono">12</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Frecuencia</span><span className="text-white font-mono">2.4 GHz</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Red mesh</span><span className="text-emerald-400 font-mono">Activa</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Batería min</span><span className="text-amber-400 font-mono">76% (501)</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Gateway</span><span className="text-white font-mono">1 por depto</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Tipo señal</span><span className={"px-2 py-0.5 rounded text-xs " + signalBadgeCls("ethernet")}>DIGITAL</span></div>
            </div>
          </div>
          <div className="bg-[#0f172a]/85 backdrop-blur border border-slate-700/50 rounded-2xl p-5" style={{ boxShadow: "0 0 20px rgba(244,63,94,0.15)" }}>
            <div className="flex items-center justify-between mb-3"><span className="text-xs font-semibold text-rose-400 uppercase tracking-wider inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full inline-block bg-rose-500" /> MQTT / Digital</span><Monitor className="w-6 h-6 text-rose-400" /></div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-slate-400">Broker</span><span className="text-white font-mono">Mosquitto</span></div>
              <div className="flex justify-between"><span className="text-slate-400">QoS</span><span className="text-white font-mono">1 (Al menos una vez)</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Tópicos</span><span className="text-white font-mono">156 activos</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Mensajes/min</span><span className="text-white font-mono">~380</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Formato</span><span className="text-white font-mono">JSON</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Tipo señal</span><span className={"px-2 py-0.5 rounded text-xs " + signalBadgeCls("ethernet")}>DIGITAL</span></div>
            </div>
          </div>
          <div className="bg-[#0f172a]/85 backdrop-blur border border-slate-700/50 rounded-2xl p-5">
            <div className="flex items-center justify-between mb-3"><span className="text-xs font-semibold text-slate-400 uppercase tracking-wider inline-flex items-center gap-1.5"><Radio className="w-4 h-4" /> Señales Analógicas</span><Radio className="w-6 h-6 text-slate-400" /></div>
            <div className="space-y-2 text-sm">
              {analogSignals.map(s => (
                <div key={s.id}>
                  <div onClick={() => setExpandedSignalDev(expandedSignalDev === s.id ? null : s.id)}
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
                    {expandedSignalDevice === d.id && renderSignalDetailCard(d)}
                  </div>
                );
              })}
            </div>
          </div>
          <div className="bg-[#0f172a]/85 backdrop-blur border border-slate-700/50 rounded-2xl p-6">
            <h3 className="font-semibold text-white mb-4 inline-flex items-center gap-2"><Search className="w-4 h-4" /> Especificaciones de Señales Analógicas</h3>
            <div className="space-y-4">
              {Object.entries(ANALOG_SIGNAL_META).map(([key, meta]) => (
                <div key={key} className="bg-slate-800/30 rounded-xl p-4 border border-slate-700/50">
                  <div className="text-sm font-semibold text-amber-400 mb-2">{meta.type}</div>
                  <div className="space-y-1 text-[11px] text-slate-400">
                    <div className="flex justify-between"><span>Formato</span><span className="text-slate-300">{meta.format}</span></div>
                    <div className="flex justify-between"><span>Impedancia</span><span className="text-slate-300">{meta.impedance}</span></div>
                    <div className="flex justify-between"><span>Nivel</span><span className="text-slate-300">{meta.vpp}</span></div>
                    <div className="flex justify-between"><span>Frecuencia</span><span className="text-slate-300">{meta.freq}</span></div>
                    <div className="flex justify-between"><span>SNR</span><span className="text-slate-300">{meta.snr}</span></div>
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

  const renderFlow = () => {
    const ex = flowScenarios[selectedFlow];
    const scenarioBtns = [
      { key: "smoke", label: "Humo 401", icon: Flame, cls: "bg-rose-500/20 text-rose-300 border-rose-500/30" },
      { key: "temp", label: "Temp 601", icon: Thermometer, cls: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30" },
      { key: "door", label: "Puerta 301", icon: DoorOpen, cls: "bg-amber-500/20 text-amber-300 border-amber-500/30" },
      { key: "power", label: "Consumo 501", icon: Zap, cls: "bg-sky-500/20 text-sky-300 border-sky-500/30" }
    ];

    return (
      <div>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3"><Shuffle className="w-7 h-7 text-indigo-400" /><div><h1 className="text-2xl font-bold text-white">Flujo de Señal</h1><p className="text-slate-400 text-sm mt-1">Trazabilidad completa: cómo viaja la información de componente a componente</p></div></div>
          <div className="flex gap-2">
            {scenarioBtns.map(b => (
              <button key={b.key} onClick={() => setSelectedFlow(b.key)}
                className={"px-4 py-2 rounded-lg text-sm font-medium border transition-all " + (selectedFlow === b.key ? b.cls + " opacity-100" : "bg-slate-800 text-slate-400 border-slate-700 hover:text-slate-200")}>
                {(() => { const Ic = b.icon; return Ic ? <Ic className="w-4 h-4 inline-block mr-1.5" /> : null; })()}{b.label}
              </button>
            ))}
          </div>
        </div>
        <div className="bg-[#0f172a]/85 backdrop-blur border border-slate-700/50 rounded-2xl p-6 mb-6">
          <div className="flex items-center gap-3 mb-6"><div className="w-2 h-8 rounded-full bg-indigo-500"></div><h3 className="font-bold text-white text-lg">{ex.title}</h3></div>
          <div className="overflow-x-auto pb-4">
            <div className="flex items-center gap-2 min-w-max px-2">
              {ex.nodes.map((node, i) => (
                <React.Fragment key={i}>
                  <div className="flex-shrink-0">
                    <div className={"bg-[#0f172a]/85 backdrop-blur rounded-xl p-4 min-w-[140px] text-center border " + (node.status === 'critical' ? 'border-rose-500/40' : node.status === 'warning' ? 'border-amber-500/40' : 'border-slate-700') + " hover:border-indigo-500/50 transition-all"}>
                      <div className="text-3xl mb-2 flex justify-center">{renderIcon(node.icon, "w-8 h-8")}</div>
                      <div className="font-semibold text-white text-sm">{node.name}</div>
                      <div className="text-[10px] text-slate-400 mt-1">{node.protocol}</div>
                      <div className="text-[10px] text-slate-500 mt-0.5">{node.power}</div>
                      <div className="mt-2"><span className={"px-2 py-0.5 rounded text-[10px] " + signalBadgeCls(node.signal === 'digital' ? 'ethernet' : 'mqtt')}>{node.signal === 'digital' ? 'DIGITAL' : 'ANALÓGICA'}</span></div>
                      <div className="text-[10px] text-slate-500 mt-1 leading-tight">{node.meta}</div>
                    </div>
                  </div>
                  {i < ex.arrows.length && (
                    <div className="flex flex-col items-center justify-center min-w-[90px] px-2">
                      <div className="w-full h-0.5 bg-gradient-to-r from-slate-700 via-indigo-500 to-slate-700 relative">
                        <div className="absolute right-0 top-1/2 -translate-y-1/2 text-indigo-400 text-[10px]">▶</div>
                      </div>
                      <div className="text-[10px] text-indigo-300 mt-1 text-center whitespace-nowrap bg-slate-900/80 px-2 py-0.5 rounded border border-indigo-500/20">{ex.arrows[i].label}</div>
                      <div className="text-[9px] text-slate-500 text-center whitespace-nowrap">{ex.arrows[i].detail}</div>
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-6 pt-6 border-t border-slate-800">
            {ex.summary.map((s, i) => (
              <div key={i} className="text-center"><div className="text-2xl font-bold text-indigo-400">{s.value}</div><div className="text-xs text-slate-500 mt-1">{s.label}</div></div>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-[#0f172a]/85 backdrop-blur border border-slate-700/50 rounded-2xl p-6">
            <h4 className="font-semibold text-white mb-4 inline-flex items-center gap-2"><ClipboardList className="w-4 h-4" /> Métricas por Salto</h4>
            <div className="space-y-3">
              {ex.nodes.map((n, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-slate-800/30">
                  <div>{renderIcon(n.icon, "w-5 h-5")}</div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-white">{n.name}</div>
                    <div className="text-xs text-slate-400">{n.protocol} · {n.power} · {n.signal.toUpperCase()}</div>
                    <div className="text-xs text-slate-500 mt-1">{n.meta}</div>
                  </div>
                  <div className={"text-xs " + (n.status === 'normal' ? 'text-emerald-400' : n.status === 'warning' ? 'text-amber-400' : 'text-rose-400')}>{n.status.toUpperCase()}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-[#0f172a]/85 backdrop-blur border border-slate-700/50 rounded-2xl p-6">
            <h4 className="font-semibold text-white mb-4 inline-flex items-center gap-2"><Package className="w-4 h-4" /> Contenido JSON</h4>
            <pre className="bg-slate-950 rounded-xl p-4 text-xs text-emerald-400 overflow-x-auto font-mono leading-relaxed border border-slate-800">{JSON.stringify(ex.payload, null, 2)}</pre>
          </div>
        </div>
        <div className="mt-6 bg-[#0f172a]/85 backdrop-blur border border-indigo-700/30 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-6"><Search className="w-5 h-5 text-indigo-400" /><h3 className="font-semibold text-white">Cadena de Señal — Inspector Físico por Salto</h3></div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {ex.nodes.slice(0, -1).map((n, i) => {
              const protoKey = n.protocol.toLowerCase().includes('zigbee') ? 'zigbee'
                : n.protocol.toLowerCase().includes('wifi') ? 'wifi'
                : n.protocol.toLowerCase().includes('ethernet') || n.protocol.toLowerCase().includes('cat6') ? 'ethernet'
                : n.protocol.toLowerCase().includes('fibra') ? 'fiber'
                : n.protocol.toLowerCase().includes('mqtt') || n.protocol.toLowerCase().includes('websocket') ? 'mqtt'
                : null;
              const med = protoKey ? signalMedia[protoKey] : null;
              if (!med) return null;
              const txPower = protoKey === 'wifi' ? 20 : protoKey === 'zigbee' ? 8 : protoKey === 'fiber' ? -2 : protoKey === 'ethernet' ? 2 : null;
              const rxSens = protoKey === 'wifi' ? -85 : protoKey === 'zigbee' ? -92 : protoKey === 'fiber' ? -18 : protoKey === 'ethernet' ? -8 : null;
              const attenEst = protoKey === 'wifi' ? calcWifiFSPL(2450, 15) : protoKey === 'zigbee' ? calcWifiFSPL(2450, 10) : protoKey === 'fiber' ? 1.5 : protoKey === 'ethernet' ? 0.5 : 0;
              const pb = txPower !== null && rxSens !== null ? calcPowerBudget(txPower, attenEst, rxSens) : null;
              return (
                <div key={i} className="bg-slate-800/30 rounded-xl p-4 border border-slate-700/50">
                  <div className="flex items-center gap-2 mb-2">
                    <span>{renderIcon(n.icon, "w-4 h-4")}</span>
                    <span className="text-sm font-medium text-white">{n.name}</span>
                    <span className={"text-[10px] px-1.5 py-0.5 rounded " + signalBadgeCls(protoKey)}>{signalBadgeText(protoKey)}</span>
                  </div>
                  <div className="space-y-1 text-[11px] text-slate-400">
                    <div className="flex justify-between"><span>Medio</span><span className="text-slate-300">{med.medium.split(' — ')[0]}</span></div>
                    <div className="flex justify-between"><span>Frecuencia</span><span className="text-slate-300">{med.freq.split(' / ')[0]}</span></div>
                    <div className="flex justify-between"><span>TX</span><span className="text-emerald-400">{med.txPowerDbm || "—"}</span></div>
                    <div className="flex justify-between"><span>Piso ruido</span><span className="text-slate-300">{med.noiseFloorDbm || "—"}</span></div>
                    <div className="flex justify-between"><span>Atenuación</span><span className="text-slate-300">{med.attenPerM}</span></div>
                    <div className="flex justify-between"><span>BER</span><span className="text-slate-300">{med.ber}</span></div>
                    <div className="flex justify-between"><span>Latencia/salto</span><span className="text-slate-300">{med.latencyPerHop}</span></div>
                    {pb && (
                      <>
                        <div className="border-t border-slate-700/50 my-1"></div>
                        <div className="text-[10px] font-semibold text-amber-400">Presupuesto de Potencia:</div>
                        <div className="flex justify-between"><span>TX</span><span className="text-emerald-400">{pb.txDbm} dBm</span></div>
                        <div className="flex justify-between"><span>RX</span><span className="text-sky-400">{pb.rxDbm} dBm</span></div>
                        <div className="flex justify-between"><span>Aten.</span><span className="text-amber-400">{pb.attenTotal} dB</span></div>
                        <div className="flex justify-between"><span>Margen</span><span className={pb.margin > 5 ? 'text-emerald-400' : 'text-rose-400'}>{pb.margin} dB</span></div>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  const renderInternet = () => {
    const i = buildingData.internet;
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[#0f172a]/85 backdrop-blur border border-slate-700/50 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-sky-500/10 flex items-center justify-center"><Globe className="w-7 h-7 text-sky-400" /></div>
            <div><h3 className="font-bold text-white text-lg">Plan Recomendado: Empresarial Edificio</h3><p className="text-sm text-slate-400">Un solo plan para todo el edificio · Distribución por backbone</p></div>
          </div>
          <div className="space-y-4">
            <div className="bg-slate-800/50 rounded-xl p-4"><div className="text-xs text-slate-400 uppercase tracking-wider mb-1">Proveedores Bolivia</div><div className="text-white font-semibold">{i.provider}</div></div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-800/50 rounded-xl p-4"><div className="text-xs text-slate-400">Descarga</div><div className="text-2xl font-bold text-sky-400">{i.speed_down} Mbps</div></div>
              <div className="bg-slate-800/50 rounded-xl p-4"><div className="text-xs text-slate-400">Subida</div><div className="text-2xl font-bold text-emerald-400">{i.speed_up} Mbps</div></div>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-4"><div className="text-xs text-slate-400 uppercase tracking-wider mb-1">Tecnología</div><div className="text-white font-semibold">{i.technology}</div><div className="text-xs text-slate-500 mt-1">{i.contract}</div></div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-800/50 rounded-xl p-4"><div className="text-xs text-slate-400">Costo mensual (BOB)</div><div className="text-xl font-bold text-white">{i.monthly_cost_bob} BOB</div></div>
              <div className="bg-slate-800/50 rounded-xl p-4"><div className="text-xs text-slate-400">Costo por depto</div><div className="text-xl font-bold text-white">~{Math.round(i.monthly_cost_bob / 6)} BOB</div><div className="text-xs text-slate-500">7 niveles (6 deptos + lobby) comparten 1 Gbps</div></div>
            </div>
          </div>
        </div>
        <div className="space-y-6">
          <div className="bg-[#0f172a]/85 backdrop-blur border border-slate-700/50 rounded-2xl p-6">
            <h4 className="font-bold text-white mb-4 inline-flex items-center gap-2"><Check className="w-5 h-5 text-emerald-400" /> Por qué plan a nivel de EDIFICIO (no por departamento)</h4>
            <div className="space-y-3">
              {[
                { num: "1", title: "Backbone centralizado", desc: "Una fibra vertical desde el cuarto técnico distribuye a todos los pisos. No se necesitan múltiples conexiones desde la calle." },
                { num: "2", title: "Simetría para IoT", desc: "Las cámaras IP suben video a la nube. Se necesita subida alta (1 Gbps simétrico). Un plan residencial asimétrico no sirve." },
                  { num: "3", title: "Costo menor por unidad", desc: "1 plan empresarial a 2415 BOB vs. 7 planes residenciales a ~552 BOB c/u = 3864 BOB. Además: 1 IP fija, 1 contrato, 1 factura." },
                { num: "4", title: "QoS y gestión centralizada", desc: "El administrador puede priorizar tráfico de cámaras y sensores sobre streaming de residentes. VLANs por departamento." },
                { num: "5", title: "SLA empresarial", desc: "99.9% disponibilidad garantizada. Soporte prioritario. Respaldo de fibra disponible en Bolivia con ENTEL/COTAS." }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-emerald-500/5 border border-emerald-500/10">
                  <span className="text-emerald-400 font-bold">{item.num}</span>
                  <div><div className="text-sm font-medium text-white">{item.title}</div><div className="text-xs text-slate-400">{item.desc}</div></div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-[#0f172a]/85 backdrop-blur border border-slate-700/50 rounded-2xl p-6">
            <h4 className="font-bold text-white mb-4 inline-flex items-center gap-2"><BarChart3 className="w-5 h-5 text-indigo-400" /> Comparativa: Edificio vs. Por Departamento</h4>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="text-slate-400 border-b border-slate-700"><th className="text-left py-2">Aspecto</th><th className="text-left py-2 text-emerald-400">Plan Edificio <Check className="w-3.5 h-3.5 inline-block" /></th><th className="text-left py-2 text-rose-400">Por Depto <X className="w-3.5 h-3.5 inline-block" /></th></tr></thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="py-2">Costo mensual</td><td className="py-2 text-emerald-400">2415 BOB</td><td className="py-2 text-rose-400">~3864 BOB</td></tr>
                  <tr className="border-b border-slate-800"><td className="py-2">Velocidad por depto</td><td className="py-2 text-emerald-400">~170 Mbps</td><td className="py-2 text-rose-400">50-100 Mbps</td></tr>
                  <tr className="border-b border-slate-800"><td className="py-2">Subida</td><td className="py-2 text-emerald-400">1 Gbps simétrico</td><td className="py-2 text-rose-400">10-50 Mbps</td></tr>
                  <tr className="border-b border-slate-800"><td className="py-2">Backbone vertical</td><td className="py-2 text-emerald-400">Fibra óptica 10G</td><td className="py-2 text-rose-400">No aplica</td></tr>
                  <tr className="border-b border-slate-800"><td className="py-2">Gestión IoT</td><td className="py-2 text-emerald-400">Centralizada</td><td className="py-2 text-rose-400">Fragmentada</td></tr>
                  <tr><td className="py-2">SLA / Soporte</td><td className="py-2 text-emerald-400">Empresarial 99.9%</td><td className="py-2 text-rose-400">Residencial básico</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    );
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
    if (!apt) return null;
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
                  <div className="bg-slate-900/50 rounded-lg p-2">
                    {Object.entries(d.data).map(([k, v]) => (
                      <div key={k} className="flex justify-between text-xs py-1 border-b border-slate-800/50 last:border-0">
                        <span className="text-slate-500">{k.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}</span>
                        <span className="text-slate-200 font-mono">{String(v)}</span>
                      </div>
                    ))}
                  </div>
                </div>
                {isExpanded && renderSignalDetailCard(d)}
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
            <div><div className="font-bold text-white text-sm tracking-wide">SMART MONITOR</div><div className="text-xs text-slate-500">Bolivia — Edificio Demo</div></div>
          </div>
        </div>
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto scrollbar-thin" style={{ scrollbarWidth: "thin", scrollbarColor: "#334155 transparent" }}>
          <NavItem icon={BarChart3} label="Dashboard" onClick={() => navigateTo("dashboard")} isActive={currentView === "dashboard"} />

          <NavItem icon={Building} label="Edificio" onClick={() => navigateTo("building")} isActive={currentView === "building" || currentView === "apartment"} />

          <NavItem icon={Zap} label="Energía & Costos" onClick={() => navigateTo("energy")} isActive={currentView === "energy"} />

          <NavItem icon={Wifi} label="Ancho de Banda" onClick={() => navigateTo("bandwidth")} isActive={currentView === "bandwidth"} />

          <NavItem icon={Antenna} label="Señales" onClick={() => navigateTo("signals")} isActive={currentView === "signals"} />

          <NavItem icon={Shuffle} label="Flujo de Señal" onClick={() => navigateTo("flow")} isActive={currentView === "flow"} />

          <NavItem icon={Globe} label="Plan Internet" onClick={() => navigateTo("internet")} isActive={currentView === "internet"} />

          <NavItem icon={Bell} label="Alertas" onClick={() => navigateTo("alerts")} isActive={currentView === "alerts"} badge={activeAlertsCount} />
        </nav>
        <div className="p-4 border-t border-slate-800 text-xs text-slate-600 text-center">v2.0 Pro — Modo Demo<br />Tarifa: {TARIFA_BOB} BOB/kWh</div>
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

            {renderDeviceOscilloscope(scopeDev)}
          </div>
        )}

        {currentView === "flow" && renderFlow()}

        {currentView === "internet" && (
          <div>
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3"><Globe className="w-7 h-7 text-sky-400" /><div><h1 className="text-2xl font-bold text-white">Plan de Internet</h1><p className="text-slate-400 text-sm mt-1">Análisis de conectividad: plan a nivel de edificio vs. por departamento</p></div></div>
            </div>
            {renderInternet()}
          </div>
        )}

        {currentView === "alerts" && renderAlerts()}
      </main>
    </div>
  );
}
