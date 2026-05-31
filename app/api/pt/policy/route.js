import { NextResponse } from 'next/server';
import { getToken } from '../lib';

const BASE = 'http://127.0.0.1:58000/api/v1';

export async function POST(request) {
  try {
    const body = await request.json();
    const { policyTag, deviceList } = body; // deviceList: [{deviceIp, deviceName, deviceId?}]
    const token = await getToken();

    // create tag
    await fetch(`${BASE}/policy/tag`, {
      method: 'POST',
      headers: { 'X-Auth-Token': token, 'Content-Type': 'application/json' },
      body: JSON.stringify({ policyTag }),
    });

    // associate tag to devices
    await fetch(`${BASE}/policy/tag/association`, {
      method: 'POST',
      headers: { 'X-Auth-Token': token, 'Content-Type': 'application/json' },
      body: JSON.stringify({ policyTagAssociationDTO: { networkDevices: deviceList, policyTag } }),
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('policy error', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
