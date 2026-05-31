import { NextResponse } from 'next/server';
import { getToken, proxyGet } from '../lib';

export async function GET() {
  try {
    const token = await getToken();
    const data = await proxyGet('/topology/physical-topology', token);
    return NextResponse.json(data);
  } catch (err) {
    console.error('topology error', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
