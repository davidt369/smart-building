import { getLatestData } from '@/bridge'; // Importa el puente

export async function GET() {
  const data = getLatestData();
  return Response.json(data);
}