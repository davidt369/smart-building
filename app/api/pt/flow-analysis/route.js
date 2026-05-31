import { NextResponse } from 'next/server';
import { getToken } from '../lib';

const BASE = 'http://127.0.0.1:58000/api/v1';

export async function POST(request) {
  try {
    const body = await request.json();
    const token = await getToken();
    const res = await fetch(`${BASE}/flow-analysis`, {
      method: 'POST',
      headers: { 'X-Auth-Token': token, 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    return NextResponse.json(data);
  } catch (err) {
    console.error('flow init error', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) return NextResponse.json({ error: 'missing id' }, { status: 400 });
    const token = await getToken();
    const res = await fetch(`${BASE}/flow-analysis/${id}`, {
      headers: { 'X-Auth-Token': token, 'Content-Type': 'application/json' },
    });
    const data = await res.json();
    return NextResponse.json(data);
  } catch (err) {
    console.error('flow get error', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
