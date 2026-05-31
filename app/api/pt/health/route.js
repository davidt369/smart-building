import { NextResponse } from 'next/server';
import { getToken, proxyGet } from '../lib';

export async function GET() {
  try {
    const token = await getToken();
    const health = await proxyGet('/assurance/health', token);
    const overall = await proxyGet('/network-health', token).catch(() => null);
    return NextResponse.json({ health, overall });
  } catch (err) {
    console.error('health error', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
