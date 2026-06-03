export const buildingData = {
  name: "Edificio Residencial Smart",
  location: "Cochabamba, Bolivia",
  floors: 7,
  apartments: [
    { id: "701", floor: 6, name: "Depto 701", status: "normal", devices: 9, rssi: -52, power_kw: 1.2, kwh_today: 28.8, temp: 23.0, humidity: 48, area_m2: 100 },
    { id: "601", floor: 5, name: "Depto 601", status: "normal", devices: 9, rssi: -58, power_kw: 0.9, kwh_today: 21.6, temp: 24.5, humidity: 52, area_m2: 85 },
    { id: "501", floor: 4, name: "Depto 501", status: "warning", devices: 9, rssi: -72, power_kw: 2.1, kwh_today: 50.4, temp: 26.2, humidity: 48, area_m2: 85 },
    { id: "401", floor: 3, name: "Depto 401", status: "critical", devices: 9, rssi: -61, power_kw: 1.1, kwh_today: 26.4, temp: 24.8, humidity: 55, area_m2: 85 },
    { id: "301", floor: 2, name: "Depto 301", status: "warning", devices: 9, rssi: -59, power_kw: 0.8, kwh_today: 19.2, temp: 27.5, humidity: 60, area_m2: 85 },
    { id: "201", floor: 1, name: "Depto 201", status: "normal", devices: 9, rssi: -55, power_kw: 0.7, kwh_today: 16.8, temp: 23.9, humidity: 50, area_m2: 85 },
    { id: "lobby", floor: 0, name: "Lobby + Técnico (Planta Baja)", status: "normal", devices: 6, rssi: null, power_kw: 1.6, kwh_today: 38.4, temp: 22.0, humidity: 45, area_m2: 120 },
  ],
  internet: {
    plan_type: "empresarial_edificio",
    provider: "ENTEL (Bolivia)",
    speed_down: 1000,
    speed_up: 1000,
    technology: "Fibra Óptica GPON / XGS-PON 1 Gbps",
    monthly_cost_bob: 2415,
    contract: "Simétrico 1 Gbps · IP fija · SLA 99.9%",
    distribution: "Backbone vertical fibra óptica a cada piso",
  },
};
