import { NextRequest, NextResponse } from 'next/server';
import { users } from '../db';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { first_name, last_name, email, username, password } = body;

    // Validation
    if (!first_name || !last_name || !email || !username || !password) {
      return NextResponse.json(
        { ok: false, message: 'All fields are required' },
        { status: 400 }
      );
    }

    if (username.length > 8) {
      return NextResponse.json(
        { ok: false, message: 'Username max 8 characters' },
        { status: 400 }
      );
    }

    // Check if username already exists
    if (users.find(u => u.username === username)) {
      return NextResponse.json(
        { ok: false, message: 'Username already exists' },
        { status: 400 }
      );
    }

    // Check if email already exists
    if (users.find(u => u.email === email)) {
      return NextResponse.json(
        { ok: false, message: 'Email already exists' },
        { status: 400 }
      );
    }

    // Create user object
    const user = {
      id: users.length + 1,
      first_name,
      last_name,
      email,
      username,
      password, // In production, hash the password!
      created_at: new Date().toISOString(),
    };

    // Save user to storage
    users.push(user);

    return NextResponse.json(
      { ok: true, user: { id: user.id, first_name, last_name, email, username } },
      { status: 201 }
    );
  } catch (error) {
    console.error('Register error:', error);
    return NextResponse.json(
      { ok: false, message: 'Server error' },
      { status: 500 }
    );
  }
}
