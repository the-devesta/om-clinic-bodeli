import { NextResponse } from 'next/server';
import {
  getAppointments,
  addAppointment,
  updateAppointmentStatus,
  deleteAppointment,
  Appointment,
} from '@/lib/db';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get('status');
  const query = searchParams.get('query');

  let list = getAppointments();

  if (status && status !== 'All') {
    list = list.filter((a) => a.status === status);
  }

  if (query) {
    const q = query.toLowerCase();
    list = list.filter(
      (a) =>
        a.patientName.toLowerCase().includes(q) ||
        a.phone.includes(q) ||
        a.bookingId.toLowerCase().includes(q)
    );
  }

  return NextResponse.json({ success: true, appointments: list });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.patientName || !body.phone) {
      return NextResponse.json(
        { success: false, message: 'Missing patient details' },
        { status: 400 }
      );
    }

    const newApp: Appointment = {
      bookingId:
        body.bookingId ||
        'OM-' +
          new Date().toISOString().slice(2, 10).replace(/-/g, '') +
          '-' +
          Math.floor(100 + Math.random() * 900),
      patientName: body.patientName,
      age: body.age || '',
      phone: body.phone,
      type: body.type || 'visit',
      typeTitle: body.typeTitle || 'Clinic Visit',
      when: body.when || 'Today',
      fee: Number(body.fee) || 200,
      payMode: body.payMode || 'clinic',
      status: body.status || 'Confirmed',
      note: body.note || '',
      createdAt: new Date().toISOString(),
    };

    const saved = addAppointment(newApp);
    return NextResponse.json({ success: true, appointment: saved });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: 'Failed to create appointment' },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const { bookingId, status } = body;
    if (!bookingId || !status) {
      return NextResponse.json(
        { success: false, message: 'Missing bookingId or status' },
        { status: 400 }
      );
    }

    const updated = updateAppointmentStatus(bookingId, status);
    if (!updated) {
      return NextResponse.json(
        { success: false, message: 'Appointment not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, appointment: updated });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: 'Failed to update appointment' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const bookingId = searchParams.get('bookingId');
    if (!bookingId) {
      return NextResponse.json(
        { success: false, message: 'Missing bookingId' },
        { status: 400 }
      );
    }

    deleteAppointment(bookingId);
    return NextResponse.json({ success: true, message: 'Deleted' });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: 'Failed to delete appointment' },
      { status: 500 }
    );
  }
}
