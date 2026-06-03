# GUION COMPLETO DE DIAPOSITIVAS — SMART HOME MONITOR

## DISEÑO E IMPLEMENTACIÓN DE UNA RED SMART HOME PARA DOMÓTICA, SEGURIDAD E IoT

**Universidad Privada Domingo Savio — Cochabamba, Bolivia — 2026**

---

## ÍNDICE DE DIAPOSITIVAS

| # | Diapositiva | Imagen Requerida | Archivo |
|---|-------------|------------------|---------|
| 1 | Portada | Logo UPDS o carátula | `00-portada.png` (crear) |
| 2 | Problema y Justificación | Foto edificio / Imagen 1 Canva | `02-problema.png` (tuya) |
| 3 | Objetivos Alineados con Rúbrica | Tabla rúbrica | `03-rubrica.png` (tuya) |
| 4 | Arquitectura Smart Home | Ilustración 3 o Diagrama 4 | `04-arquitectura.png` (tuya) |
| 5 | Dispositivos IoT y Señales Analógicas | Imagen 4 sensores / fotos IoT | `05-dispositivos.png` (tuya) |
| 6 | Análisis de Señales — Modelado Matemático | Gráfico FSPL / captura con valores | `06-fspl.png` (tuya) |
| 7 | Sistema de Monitoreo Web — Arquitectura | Diagrama arquitectura web | `07-arqui-web.png` (crear) |
| 8 | **Dashboard General** | **CAPTURA pantalla Dashboard** | **`01-dashboard.png`** ✅ |
| 9 | **Vista Edificio** | **CAPTURA pantalla Vista Edificio** | **`02-building-view.png`** ✅ |
| 10 | **Señales y Osciloscopio** | **CAPTURA con Osciloscopio abierto** | **`03-signals.png`** ✅ |
| 11 | **Flujo de Señal** | **CAPTURA SignalFlowView** | **`04-signal-flow.png`** ✅ |
| 12 | Pruebas y Resultados | Tabla 18 del doc | `12-pruebas.png` (tuya) |
| 13 | **Energía y Costos en Bolivianos** | **CAPTURA panel Energía y Costos** | **`05-energy.png`** ✅ |
| 14 | Seguridad y Acceso Remoto | Tabla 16 riesgos / diagrama capas | `14-seguridad.png` (tuya) |
| 15 | Innovación y Aplicabilidad | Split screen Osc+Flujo | `15-innovacion.png` (opcional) |
| 16 | Cierre y Agradecimientos | Screenshot favorito | `16-cierre.png` (opcional) |

---

## PARTE 1: APERTURA Y CONTEXTO (2 minutos)

---

### DIAPOSITIVA 1: PORTADA

**Texto en pantalla:**
```
DISEÑO E IMPLEMENTACIÓN DE UNA RED SMART HOME
PARA DOMÓTICA, SEGURIDAD E IoT

Universidad Privada Domingo Savio
Ingeniería en Sistemas

Marcelo Josue Flores Buendia
Erick Brayan Iraizos Zanizo
Daynor Fuentes Mendez
David Tola Mamani

Cochabamba - Bolivia | 2026
```

**Imagen:** Logo de la UPDS o tu carátula del documento.

**Qué decir:**
> "Buenos días. Presentamos el diseño de una red Smart Home para un edificio multifamiliar ubicado en Cochabamba, integrando tecnologías IoT, análisis de señales y un sistema de monitoreo web desarrollado como componente central del proyecto."

**✅ Demuestra:** Presentación profesional (Criterio: Presentación y Defensa).

---

### DIAPOSITIVA 2: PROBLEMA Y JUSTIFICACIÓN

**Texto en pantalla:**
```
¿POR QUÉ ESTE PROYECTO?

Situación problemática:
• 67% de robos en Cochabamba ocurren sin ocupantes presentes
• 25-30% de desperdicio energético por falta de monitoreo
• Dispositivos operan de forma aislada sin gestión central

Edificio tipo MDU (Multi-Dwelling Unit):
• 6 departamentos + lobby técnico
• 7 niveles de infraestructura compartida
• Backbone de fibra óptica, routers por piso
• Coexistencia de sistemas heredados (analógicos) y digitales
```

**Imagen:** Foto del edificio (Imagen 11 del documento: "Edificio de 6 pisos") o tu Imagen 1 elaborada en Canva.

**Qué decir:**
> "Tomamos como caso de estudio un edificio multifamiliar representativo de Cochabamba. Esta topología permite estudiar fenómenos reales: interferencia de canales entre pisos, atenuación de señal y consumo compartido. El proyecto responde a la necesidad real de monitoreo centralizado que aún no existe en este tipo de edificios."

**✅ Demuestra:** Planteamiento del Problema, Justificación Social y Técnica.

---

### DIAPOSITIVA 3: OBJETIVOS ALINEADOS CON LA RÚBRICA

**Texto en pantalla:**
```
OBJETIVOS ESPECÍFICOS Y CRITERIOS DE EVALUACIÓN

Objetivo 1: Arquitectura Smart Home
  → Criterio 1: Diseño de Arquitectura (20 pts)

Objetivo 2: Integración IoT y Domótica
  → Criterio 2: IoT y Domótica (20 pts)

Objetivo 3: Análisis de Señales
  → Criterio 3: Señales y Comunicaciones (20 pts)

Objetivo 4: Simulación y Software
  → Criterio 4: Simulación (15 pts)

Objetivo 5: Seguridad y Acceso
  → Criterio 5: Seguridad (15 pts)
```

**Imagen:** Tabla de la rúbrica completa o una versión simplificada.

**Qué decir:**
> "Nuestros objetivos están directamente alineados con cada criterio de evaluación. A continuación mostramos cómo cada uno se cumple."

**✅ Demuestra:** Alineación con rúbrica, planificación metodológica.

---

## PARTE 2: MARCO TEÓRICO Y TÉCNICO (3 minutos)

---

### DIAPOSITIVA 4: ARQUITECTURA SMART HOME — FÍSICA Y LÓGICA

**Texto en pantalla:**
```
ARQUITECTURA DE RED: EDIFICIO MULTIFAMILIAR

Topología Física: Estrella + Malla híbrida
  Core Switch (Fibra 10 Gbps) → Routers/AP → Dispositivos

Topología Lógica (por protocolo):
  WiFi 2.4/5 GHz      → Cámaras, sensores ambiente, actuadores
  Zigbee 2.4 GHz      → Cerraduras, sensores puerta
  Ethernet Cat6       → Infraestructura de red
  Fibra MM OM3        → Backbone vertical
  MQTT/TLS            → Medidores de consumo
  BLE                 → Beacon presencia

7 Pisos: Lobby (PB) + 201 + 301 + 401 + 501 + 601 + 701
```

**Imagen:** Ilustración 3 (Arquitectura de Red) o Diagrama 4 (Topología Lógica) de tu documento.

**Qué decir:**
> "La arquitectura combina topología de estrella para WiFi y malla para Zigbee. La clave es el backbone de fibra: un solo punto de entrada Internet distribuye a todos los pisos mediante el Core Switch."

**✅ Demuestra:** Criterio 1 — Arquitectura completa y correctamente segmentada.

---

### DIAPOSITIVA 5: DISPOSITIVOS IOT Y SEÑALES ANALÓGICAS

**Texto en pantalla:**
```
61 DISPOSITIVOS HARDWARE

56 Dispositivos Digitales:
  7 Cámaras IP WiFi (1080p, detección movimiento)
  12 Sensores Zigbee (puerta, temperatura, movimiento)
  7 Medidores MQTT (consumo eléctrico)
  6 Routers/AP (uno por piso)
  1 Router Principal (fiber/Internet)
  1 Core Switch (fiber 10 Gbps)
  1 Firewall
  1 Servidor Monitoreo
  1 UPS + medidores generales
  1 BLE Beacon

5 Señales Analógicas Heredadas:
  CCTV coaxial, Interfono 2-hilos, Sensor 4-20mA,
  Sensor 0-10V, Timbre 12V AC
```

**Imagen:** Tu Imagen 4 (Diferentes tipos de sensores) o una composición de fotos de dispositivos IoT.

**✅ Demuestra:** Criterio 2 — Integración correcta de sensores, actuadores y automatización.

---

### DIAPOSITIVA 6: ANÁLISIS DE SEÑALES — MODELADO MATEMÁTICO

**Texto en pantalla:**
```
ANÁLISIS DE SEÑALES: DE LA TEORÍA A LA PRÁCTICA

Señal WiFi a 2.4 GHz:
  Modelo FSPL: FSPL(dB) = 20·log(d) + 20·log(f) + 32.45
  Ejemplo: 6 pisos ≈ 18m → FSPL ≈ 56.6 dB
  Si TX = 20 dBm → RSSI ≈ -52 a -70 dBm

Clasificación por RSSI:
  RSSI > -60 dBm: GREEN (enlace estable, señal limpia)
  -60 a -70 dBm: YELLOW (advertencia, posible interferencia)
  < -70 dBm: RED (crítico, riesgo de desconexión)

Presupuesto de Potencia (Power Budget):
  PB(dB) = Ptx(dBm) - Atenuación(dB) - Margen_seguridad(3dB)
  Ejemplo: -52 dBm - (-91 dBm piso ruido) = 39 dB de margen >> 3dB ✅
```

**Imagen:** Tabla de comparación o gráfico de FSPL. Si tienes el equipo en funcionamiento, muestra una captura con los valores.

**Qué decir:**
> "Aplicamos el modelo teórico FSPL para predecir el RSSI esperado en cada piso. Comparamos con los valores medidos para validar que el diseño de red es correcto."

**✅ Demuestra:** Criterio 3 — Análisis técnico de señales con fundamento matemático.

---

## PARTE 3: LA SOLUCIÓN TÉCNICA — SISTEMA NEXT.JS (4 minutos)

---

### DIAPOSITIVA 7: SISTEMA DE MONITOREO WEB — ARQUITECTURA

**Texto en pantalla:**
```
SISTEMA DE MONITOREO: NEXT.JS + REACT + TAILWIND CSS

Componente          Tecnología              Función
-----------------------------------------------------------------------
Frontend            Next.js 15 + React      UI interactiva, SPA
Estilos             Tailwind CSS            Diseño responsive, modo oscuro
Estado              React useState/useEffect Datos y persistencia
Osciloscopio        SVG + requestAnimationFrame Ondas en tiempo real
Flujo de Señal      D3.js / SVG             Trazabilidad visual
Datos               JSON estructurado        Simulación telemetría IoT

61 dispositivos simulados    7 pisos    6 protocolos    4 escenarios de flujo
```

**Imagen:** Diagrama de arquitectura del software. Si tienes o puedes crear uno simple con cajas y flechas mostrando: Browser → Next.js Components → JSON Data → Visualización.

**✅ Demuestra:** Innovación, aplicabilidad real, dominio técnico.

---

### DIAPOSITIVA 8: DASHBOARD GENERAL — VISTA CONSOLIDADA

**Texto en pantalla:**
```
DASHBOARD GENERAL: 61 DISPOSITIVOS, 7 PISOS, 6 MEDIOS

Métricas en tiempo real simulado:
  51 en línea | 3 advertencia | 1 crítico | 5 analógicos
  Backbone: 960 / 10,000 Mbps (9.6% uso)
  Medios activos: WiFi · Zigbee · BLE · Fibra · Cobre · MQTT
```

**Imagen:** CAPTURA DE PANTALLA del Dashboard General de tu sistema Next.js.

**Qué decir:**
> "Este es nuestro sistema funcionando. Muestra 61 dispositivos en tiempo real simulado. La tarjeta de ancho de banda refleja que usamos solo el 9.6% del backbone de 10 Gbps, confirmando que la infraestructura está correctamente dimensionada."

**✅ Demuestra:** Criterio 4 — Simulación con capturas reales del software.

---

### DIAPOSITIVA 9: VISTA EDIFICIO — ESTADO POR PISO

**Texto en pantalla:**
```
VISTA EDIFICIO: ESTADO POR NIVEL

Piso 7 (701) → 9 dispositivos, -52 dBm, NORMAL
Piso 6 (601) → 9 dispositivos, -58 dBm, NORMAL
Piso 5 (501) → 9 dispositivos, -72 dBm, WARNING (canal 11 saturado)
Piso 4 (401) → 9 dispositivos, -61 dBm, CRITICAL (humo detectado)
Piso 3 (301) → 9 dispositivos, -59 dBm, WARNING (puerta abierta)
Piso 2 (201) → 9 dispositivos, -55 dBm, NORMAL
Lobby (PB)   → 6 dispositivos, Backbone, NORMAL
```

**Imagen:** CAPTURA DE PANTALLA de la Vista Edificio (buildingData renderizados como lista de pisos con colores).

**Qué decir:**
> "En esta vista identificamos que el piso 501 está en advertencia por WiFi débil en canal 11, y el 401 está en crítico por el detector de humo. Esto demuestra la capacidad de priorización de alertas del sistema."

**✅ Demuestra:** Monitoreo inteligente, análisis situacional.

---

### DIAPOSITIVA 10: ANÁLISIS DE SEÑALES Y OSCILOSCOPIO DIGITAL

**Texto en pantalla:**
```
ANÁLISIS DE SEÑALES POR MEDIO

WiFi:     7 AP | 56 clientes | RSSI prom: -58 dBm
Ethernet: 28/48 puertos activos | 1 Gbps | 0 CRC
Fibra:    Backbone 10 Gbps | Pérdida: 1.2-2.1 dB | RX: -18 dBm
Zigbee:   12 sensores | Mesh 2.4 GHz | Batería mín: 76%
MQTT:     7 tópicos | Publicación/Subscripción | TLS
```

**Imagen:** CAPTURA DE PANTALLA del panel de Señales con tarjetas de protocolos. Si es posible, captura la vista con el Osciloscopio abierto para algún dispositivo.

**Qué decir:**
> "Cada tarjeta desglosa métricas específicas del medio. Al hacer clic en un dispositivo, se abre el osciloscopio digital que genera su forma de onda basada en el RSSI y protocolo real."

**✅ Demuestra:** Criterio 3 profundizado — análisis de WiFi, Zigbee, cobertura, transmisión.

---

### DIAPOSITIVA 11: FLUJO DE SEÑAL — TRAZABILIDAD EVENTO A EVENTO

**Texto en pantalla:**
```
ESCENARIO: DETECTOR DE HUMO EN DEPTO 401

Paso 1: smoke_401 (Zigbee)     → 0 ms  | Batería: 88%
Paso 2: gateway_401 (WiFi)   → 12 ms | RSSI: -64 dBm
Paso 3: router_401 (Ethernet)  → 2 ms  | 1 Gbps FD
Paso 4: switch_piso_4          → 1 ms  | Fibra, -1.2 dB
Paso 5: core_switch (Fibra 10G) → 1 ms | -0.8 dB
Paso 6: servidor (MQTT/TLS)    → 8 ms  | Proc: alerta
Paso 7: Dashboard (UI)         → 2 ms  | Alerta visual + sonora

TOTAL: 26 ms | 6 saltos | Cadena verificada ✓
```

**Imagen:** CAPTURA DE PANTALLA del componente SignalFlowView mostrando uno de los 4 escenarios (preferiblemente el de Humo 401 o Temperatura 601).

**Qué decir:**
> "Este es el resultado de nuestro módulo de trazabilidad. No solo decimos que la alerta llegó: mostramos cada salto, cuánto tardó, qué protocolo usó y el estado físico del enlace en ese punto."

**✅ Demuestra:** Trazabilidad completa, dominio técnico avanzado.

---

## PARTE 4: RESULTADOS Y VALIDACIÓN (3 minutos)

---

### DIAPOSITIVA 12: PRUEBAS Y RESULTADOS

**Texto en pantalla:**
```
PRUEBAS REALIZADAS

Prueba              Resultado Esperado    Resultado Obtenido    Estado
--------------------------------------------------------------------------------
Conectividad ICMP   100% éxito            100%                  APROBADO
Latencia WiFi       < 10 ms              ~3.5 ms               APROBADO
Comando control     < 100 ms             45 ms                 APROBADO
Automatización      < 5 s método         2.1 s                 APROBADO
Ancho banda video   > 16 Mbps            18.2 Mbps             APROBADO
Alarmas             100%                 100%                  APROBADO
Bloqueo accesos     100% rechazo          100%                 APROBADO
```

**Imagen:** Tu Tabla 18 actual de Prueba y Seguridad. Si es posible, agrega una columna "Validado en" con "Packet Tracer / Dashboard Web" según corresponda.

**✅ Demuestra:** Criterio 4 — Simulación completa con resultados interpretados.

---

### DIAPOSITIVA 13: ENERGÍA Y COSTOS EN BOLIVIANOS

**Texto en pantalla:**
```
GESTIÓN ENERGÉTICA: COSTOS REALES EN COCHABAMBA

Tarifa: 0.65 BOB/kWh

Consumo diario:   202 kWh
Costo diario:     131.30 BOB

Ahorro potencial con automatización: 15%

Proyección mensual:
  6,060 kWh/mes → 3,939 BOB/mes

Depto más costoso: 501 (2.1 kW, breakout térmico)

Pago único ISP: 2,415 BOB/mes
  vs. 7 planes individuales: ~3,864 BOB/mes
  Ahorro: 37% menos con plan edificio
```

**Imagen:** CAPTURA DE PANTALLA del panel de Energía y Costos de tu sistema Next.js.

**✅ Demuestra:** Criterio 7 y 8 — Costos detallados y análisis de viabilidad.

---

## PARTE 5: CIERRE Y PROYECCIÓN (2 minutos)

---

### DIAPOSITIVA 14: SEGURIDAD Y ACCESO REMOTO

**Texto en pantalla:**
```
SEGURIDAD MULTICAPA (PROTOTIPO Y PROFESIONAL)

Prototipo Actual:              Implementación Profesional Propuesta:
─────────────────               ────────────────────────────────
Sin autenticación               OAuth 2.0 + JWT + MFA
Sin roles                       RBAC (Admin, Técnico, Residente)
localStorage básico             PostgreSQL + InfluxDB
Sin cifrado de datos            TLS 1.3 end-to-end
Sin firewall app                Firewall + IDS/IPS
Sin VPN                         WireGuard/OpenVPN
```

**Imagen:** Diagrama de arquitectura de seguridad por capas o tu Tabla 16 de Riesgos.

**Qué decir:**
> "Reconocemos que nuestro prototipo académico no implementa seguridad robusta. Hemos documentado la ruta hacia una implementación profesional con autenticación MFA, VPN para acceso remoto y segmentación por VLANs."

**✅ Demuestra:** Criterio 5 — Seguridad (con reconocimiento de limitaciones y proyección).

---

### DIAPOSITIVA 15: INNOVACIÓN Y APLICABILIDAD

**Texto en pantalla:**
```
¿QUÉ DISTINGUE ESTE PROYECTO?

1. Osciloscopio Digital por Dispositivo
   → No existe en sistemas académicos ni comerciales estándar

2. Trazabilidad Hop-by-Hop con Análisis Físico
   → Más allá de "online/offline": cómo llega la señal

3. Costos en Bolivianos con Tarifa Real CRE
   → Adaptado al contexto económico local

4. Consolidación Multiprotocolo en una Sola Interfaz
   → WiFi + Zigbee + BLE + Fibra + MQTT + Analógicos

Aplicabilidad:
  → Administradores de edificios multifamiliares
  → Empresas de telecomunicaciones (monitoring de redes)
  → Desarrolladores de sistemas IoT industriales
```

**Imagen:** Si es posible, pantalla dividida con tu Osciloscopio + Flujo de Señal lado a lado.

**✅ Demuestra:** Criterio 10 — Innovación y aplicabilidad a escenarios reales.

---

### DIAPOSITIVA 16: CIERRE Y AGRADECIMIENTOS

**Texto en pantalla:**
```
CONCLUSIÓN

El proyecto demuestra que el análisis de sistemas y señales
puede traducirse en herramientas prácticas de monitoreo IoT.

El sistema web desarrollado integra:
  ✓ 61 dispositivos simulados
  ✓ 6 protocolos de comunicación
  ✓ Análisis físico de señales (FSPL, Power Budget)
  ✓ Trazabilidad completa de eventos
  ✓ Gestión energética en Bolivianos

Gracias por su atención.

¿Preguntas?
```

**Imagen:** Opcional — tu screenshot favorito del Dashboard o una composición.

---

## CHECKLIST DE IMÁGENES REQUERIDAS

| # | Diapositiva | Imagen Necesaria | Estás |
|---|-------------|------------------|-------|
| 1 | Portada | Logo UPDS o carátula | ✅ Tuya |
| 2 | Problema | Foto edificio / Imagen 1 Canva | ✅ Tuya |
| 3 | Objetivos | Tabla rúbrica | ✅ Tuya |
| 4 | Arquitectura | Ilustración 3 o Diagrama 4 | ✅ Tuya |
| 5 | Dispositivos | Imagen 4 sensores / fotos IoT | ✅ Tuya |
| 6 | Señales | Gráfico FSPL / captura valores | ✅ Tuya |
| 7 | Next.js Arch | Diagrama arquitectura web | ⚠️ Crear |
| **8** | **Dashboard** | **CAPTURA pantalla Dashboard** | **🔴 URGENTE** |
| **9** | **Vista Edificio** | **CAPTURA pantalla Vista Edificio** | **🔴 URGENTE** |
| **10** | **Señales/Osc** | **CAPTURA con Osciloscopio abierto** | **🔴 URGENTE** |
| **11** | **Flujo Señal** | **CAPTURA SignalFlowView** | **🔴 URGENTE** |
| 12 | Pruebas | Tabla 18 del doc | ✅ Tuya |
| **13** | **Energía** | **CAPTURA panel Energía y Costos** | **🔴 URGENTE** |
| 14 | Seguridad | Tabla 16 riesgos / diagrama capas | ✅ Tuya |
| 15 | Innovación | Split screen Osc+Flujo | ⚠️ Opcional |
| 16 | Cierre | Screenshot favorito | ⚠️ Opcional |

---

## TIMING SUGERIDO

| Bloque | Diapositivas | Tiempo |
|--------|-------------|--------|
| Apertura | 1-3 | 2 min |
| Marco Teórico | 4-6 | 3 min |
| Solución Técnica | 7-11 | 4 min |
| Resultados | 12-13 | 3 min |
| Cierre Proyección | 14-16 | 3 min |
| **TOTAL** | **16 diapos** | **15 min** |

---

## INSTRUCCIONES PARA GENERAR CAPTURAS

Las capturas marcadas como **🔴 URGENTE** deben obtenerse manualmente de tu sistema Next.js:

1. Abre `http://localhost:3000/smart-building` en tu navegador
2. Usa las herramientas de desarrollador (F12) o una extensión como "GoFullPage" para capturar toda la página
3. Navega entre tabs usando la barra lateral
4. Guarda las capturas con los nombres indicados

Alternativamente, ejecuta el script automático (requiere que la app esté corriendo):

```bash
node capture-screenshots.js
```

**Nota técnica:** El sistema usa navegación interna por estado de React. Para soporte de URL automático, el sistema ha sido modificado para aceptar el parámetro `?view=` en la URL. Carga `http://localhost:3000/smart-building?view=signals` para ir directamente a la vista de señales.

Vistas disponibles:
- `?view=dashboard` — Dashboard General
- `?view=building` — Vista Edificio
- `?view=signals` — Análisis de Señales
- `?view=flow` — Flujo de Señal
- `?view=energy` — Energía y Costos
- `?view=network` — Red y Arquitectura
- `?view=simulation` — Simulación

---

*Documento generado automáticamente para defensa de proyecto académico.*
*Universidad Privada Domingo Savio — Cochabamba, Bolivia — 2026*
