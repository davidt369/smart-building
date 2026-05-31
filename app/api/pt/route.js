import { NextResponse } from "next/server";

export async function GET() {
  try {
    // 1. Autenticación
    const authResponse = await fetch("http://127.0.0.1:58000/api/v1/ticket", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username: "admin",
        password: "admin.123", // Tu contraseña actual
      }),
    });

    if (!authResponse.ok) {
      throw new Error(`Error de autenticación (${authResponse.status})`);
    }

    const authData = await authResponse.json();
    const token = authData.response.serviceTicket;

    // 2. Obtener INFRAESTRUCTURA (Routers, Switches, Home Gateway, Controller)
    const deviceResponse = await fetch("http://127.0.0.1:58000/api/v1/network-device", {
      headers: {
        "X-Auth-Token": token,
        "Content-Type": "application/json",
      },
      cache: "no-store",
    });

    // 3. Obtener DISPOSITIVOS IOT y HOSTS (Focos, Ventiladores, PCs)
    const hostResponse = await fetch("http://127.0.0.1:58000/api/v1/host", {
      headers: {
        "X-Auth-Token": token,
        "Content-Type": "application/json",
      },
      cache: "no-store",
    });

    // Validamos que las respuestas sean correctas antes de procesarlas
    const deviceData = deviceResponse.ok ? await deviceResponse.json() : { response: [] };
    const hostData = hostResponse.ok ? await hostResponse.json() : { response: [] };

    // Enviamos los datos directamente sin filtrarlos manualmente
    return NextResponse.json({
      infraestructura: deviceData.response || [],
      dispositivosIoT: hostData.response || [],
    });
    
  } catch (error) {
    console.error("🔥 Error Packet Tracer:", error);
    return NextResponse.json(
      { error: error.message || "Error interno" },
      { status: 500 }
    );
  }
}