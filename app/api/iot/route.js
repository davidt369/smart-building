import { NextResponse } from 'next/server';

// Esta variable en memoria guardará la última lectura que envíe Packet Tracer
let ultimaLectura = { estado: "Esperando datos de la simulación..." };

// Este método (POST) es el que "atrapa" los datos que envía el SBC de Packet Tracer
export async function POST(request) {
    try {
        const datos = await request.json();
        ultimaLectura = datos; // Guardamos el JSON
        
        // Imprimimos en la terminal de VSC para confirmar que llegó
        console.log(`⚡ [NUEVA LECTURA] Consumo Total: ${datos.network_status.total_power_W} W`);
        
        return NextResponse.json({ success: true, message: "Datos recibidos en Next.js" });
    } catch (error) {
        console.error("Error leyendo datos:", error);
        return NextResponse.json({ success: false }, { status: 400 });
    }
}

// Este método (GET) es para que tú (o tu frontend) puedan ver los datos
export async function GET() {
    return NextResponse.json(ultimaLectura);
}