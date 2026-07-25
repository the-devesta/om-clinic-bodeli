import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function GET() {
  const cookieStore = cookies();
  const sessionToken = cookieStore.get('om_admin_session');

  if (sessionToken?.value === 'true') {
    return NextResponse.json({
      authenticated: true,
      user: { email: 'admin@omclinicbodeli.com', role: 'Super Admin' },
    });
  }

  return NextResponse.json({ authenticated: false }, { status: 401 });
}
