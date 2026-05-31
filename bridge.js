const dgram = require('dgram'); // Packet Tracer usa UDP para telemetría
const server = dgram.createSocket('udp4');

// Esta variable guardará el último dato recibido
let ultimaLectura = { temperatura: 0 };

server.on('message', (msg) => {
  const data = JSON.parse(msg.toString());
  ultimaLectura = data;
  console.log("Datos recibidos:", ultimaLectura);
});

server.bind(8000); // Puerto donde Packet Tracer envía la data

// Exportamos una forma de que Next.js acceda a esto
module.exports = { getLatestData: () => ultimaLectura };