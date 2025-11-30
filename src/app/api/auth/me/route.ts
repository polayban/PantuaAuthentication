import { NextRequest, NextResponse } from 'next/server';
import { tokens } from '../db';

export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization');
    const token = authHeader?.replace('Bearer ', '');

    if (!token) {
      return NextResponse.json(
        { ok: false, message: 'No token provided' },
        { status: 401 }
      );
    }

    // Get user data from stored token
    const userData = tokens.get(token);

    if (!userData) {
      return NextResponse.json(
        { ok: false, message: 'Invalid token' },
        { status: 401 }
      );
    }

    return NextResponse.json(
      { ok: true, user: userData },
      { status: 200 }
    );
  } catch (error) {
    console.error('Get user error:', error);
    return NextResponse.json(
      { ok: false, message: 'Server error' },
      { status: 500 }
    );
  }
}
