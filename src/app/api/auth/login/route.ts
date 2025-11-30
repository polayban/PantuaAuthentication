import { NextRequest, NextResponse } from 'next/server';
import { users, tokens } from '../db';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { username, password } = body;

    // Validation
    if (!username || !password) {
      return NextResponse.json(
        { ok: false, message: 'Username and password are required' },
        { status: 400 }
      );
    }

    // Find user
    const user = users.find(u => u.username === username);

    if (!user) {
      return NextResponse.json(
        { ok: false, message: 'Incorrect username or password' },
        { status: 401 }
      );
    }

    // Verify password (in production, use bcrypt!)
    if (user.password !== password) {
      return NextResponse.json(
        { ok: false, message: 'Incorrect username or password' },
        { status: 401 }
      );
    }

    // Generate token
    const accessToken = 'token-' + Date.now() + '-' + Math.random().toString(36).substring(7);

    // Store token with user data
    tokens.set(accessToken, {
      id: user.id,
      username: user.username,
      first_name: user.first_name,
      last_name: user.last_name,
      email: user.email,
      created_at: user.created_at,
    });

    return NextResponse.json(
      { ok: true, accessToken },
      { status: 200 }
    );
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { ok: false, message: 'Server error' },
      { status: 500 }
    );
  }
}
