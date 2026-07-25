import { NextResponse } from 'next/server';
import { getCustomPages, getCustomPageBySlug, saveCustomPage, deleteCustomPage } from '@/lib/cms';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get('slug');

  if (slug) {
    const page = getCustomPageBySlug(slug);
    if (!page) {
      return NextResponse.json({ success: false, message: 'Page not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, page });
  }

  const pages = getCustomPages();
  return NextResponse.json({ success: true, pages });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.title || !body.slug) {
      return NextResponse.json({ success: false, message: 'Title and Slug are required' }, { status: 400 });
    }

    const saved = saveCustomPage(body);
    return NextResponse.json({ success: true, page: saved });
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Failed to save page' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const slug = searchParams.get('slug');

    if (!slug) {
      return NextResponse.json({ success: false, message: 'Slug is required' }, { status: 400 });
    }

    deleteCustomPage(slug);
    return NextResponse.json({ success: true, message: 'Page deleted' });
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Failed to delete page' }, { status: 500 });
  }
}
