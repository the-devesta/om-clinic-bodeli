import { NextResponse } from 'next/server';
import { getSiteContent, saveSiteContent } from '@/lib/cms';

export async function GET() {
  const content = getSiteContent();
  return NextResponse.json({ success: true, content });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const updated = saveSiteContent(body);
    return NextResponse.json({ success: true, content: updated });
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Failed to update CMS content' }, { status: 500 });
  }
}
