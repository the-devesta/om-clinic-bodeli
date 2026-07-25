import fs from 'fs';
import path from 'path';

export interface Appointment {
  bookingId: string;
  patientName: string;
  age?: string;
  phone: string;
  type: 'meet' | 'call' | 'visit' | 'message';
  typeTitle: string;
  when: string;
  fee: number;
  payMode: 'online' | 'clinic';
  status: 'Confirmed' | 'Completed' | 'Cancelled';
  note?: string;
  createdAt: string;
}

const DATA_DIR = path.join(process.cwd(), 'data');
const DATA_FILE = path.join(DATA_DIR, 'appointments.json');

const INITIAL_SEED: Appointment[] = [
  {
    bookingId: 'OM-260725-101',
    patientName: 'Ramesh Patel',
    age: '42',
    phone: '9876543210',
    type: 'meet',
    typeTitle: 'Google Meet Video',
    when: 'Today · 10:30 AM',
    fee: 400,
    payMode: 'online',
    status: 'Confirmed',
    note: 'Eczema breakout on hands for 2 months.',
    createdAt: new Date().toISOString(),
  },
  {
    bookingId: 'OM-260725-102',
    patientName: 'Sunita Mehra',
    age: '29',
    phone: '9123456789',
    type: 'visit',
    typeTitle: 'Clinic Visit',
    when: 'Today · 5:30 PM',
    fee: 200,
    payMode: 'clinic',
    status: 'Confirmed',
    note: 'Consultation for PCOS and irregular periods.',
    createdAt: new Date().toISOString(),
  },
  {
    bookingId: 'OM-260725-103',
    patientName: 'Anil Shah',
    age: '55',
    phone: '9988776655',
    type: 'call',
    typeTitle: 'Voice Call',
    when: 'Tmrw · 11:00 AM',
    fee: 250,
    payMode: 'online',
    status: 'Completed',
    note: 'Allergic sinusitis and morning sneezing.',
    createdAt: new Date().toISOString(),
  },
];

let memoryAppointments: Appointment[] = [...INITIAL_SEED];

function ensureDataFile() {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(DATA_FILE)) {
      fs.writeFileSync(DATA_FILE, JSON.stringify(INITIAL_SEED, null, 2), 'utf-8');
    }
  } catch (e) {
    // Read-only filesystem fallback
  }
}

export function getAppointments(): Appointment[] {
  try {
    ensureDataFile();
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, 'utf-8');
      memoryAppointments = JSON.parse(raw);
    }
  } catch (error) {
    // Return in-memory list on read-only environments
  }
  return memoryAppointments;
}

export function saveAppointments(appointments: Appointment[]): void {
  memoryAppointments = appointments;
  try {
    ensureDataFile();
    fs.writeFileSync(DATA_FILE, JSON.stringify(memoryAppointments, null, 2), 'utf-8');
  } catch (error) {
    console.warn('Read-only filesystem on deployment, saved appointments in memory:', error);
  }
}

export function addAppointment(app: Appointment): Appointment {
  const list = getAppointments();
  const updated = [app, ...list.filter((x) => x.bookingId !== app.bookingId)];
  saveAppointments(updated);
  return app;
}

export function updateAppointmentStatus(
  bookingId: string,
  status: 'Confirmed' | 'Completed' | 'Cancelled'
): Appointment | null {
  const list = getAppointments();
  const idx = list.findIndex((x) => x.bookingId === bookingId);
  if (idx === -1) return null;
  list[idx].status = status;
  saveAppointments(list);
  return list[idx];
}

export function deleteAppointment(bookingId: string): boolean {
  const list = getAppointments();
  const updated = list.filter((x) => x.bookingId !== bookingId);
  saveAppointments(updated);
  return true;
}
