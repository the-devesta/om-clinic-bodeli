import { NextResponse } from 'next/server';

const ADMIN_EMAIL = 'admin@omclinicbodeli.com';
const ADMIN_PASSWORD = 'OMClinic@Bodeli2026';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { username, password } = body;

    if (
      (username === ADMIN_EMAIL || username === 'admin') &&
      password === ADMIN_PASSWORD
    ) {
      const response = NextResponse.json({
        success: true,
        message: 'Authenticated successfully',
      });

      // Set secure HTTP-only cookie for session management
      response.cookies.set('om_admin_session', 'true', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 24 * 7, // 7 days
      });

      return response;
    }

    return NextResponse.json(
      { success: false, message: 'Invalid email or password' },
      { status: 401 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: 'Server error during authentication' },
      { status: 500 }
    );
  }
}
