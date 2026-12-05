import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    message: 'Hello from your new Next.js Node backend!',
    status: 'success'
  });
}
