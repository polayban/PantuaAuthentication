import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { username, loginTime } = body;

    // Validation
    if (!username || !loginTime) {
      return NextResponse.json(
        { ok: false, message: 'Username and loginTime are required' },
        { status: 400 }
      );
    }

    // TODO: Save login record to database
    console.log(`User ${username} logged in at ${loginTime}`);

    return NextResponse.json(
      { ok: true, message: 'Login recorded' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Record login error:', error);
    return NextResponse.json(
      { ok: false, message: 'Server error' },
      { status: 500 }
    );
  }
}
