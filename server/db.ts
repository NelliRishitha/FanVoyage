import fs from 'fs/promises';
import path from 'path';

const dbPath = path.resolve(process.cwd(), 'database.json');

// Interface for our simple JSON store
interface DbSchema {
  users: any[];
  events: any[];
  bookings: any[];
}

const defaultDb: DbSchema = {
  users: [],
  events: [],
  bookings: []
};

async function readDb(): Promise<DbSchema> {
  try {
    const data = await fs.readFile(dbPath, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    return defaultDb;
  }
}

async function writeDb(data: DbSchema): Promise<void> {
  await fs.writeFile(dbPath, JSON.stringify(data, null, 2));
}

export const db = {}; // Placeholder to maintain export

export async function dbRun(query: string, params: any[] = []): Promise<{ lastID: number }> {
  const data = await readDb();
  
  if (query.includes('INSERT INTO bookings')) {
    const [event_id, user_id, seats, total_price] = params;
    const newBooking = {
      id: data.bookings.length + 1,
      event_id,
      user_id,
      seats,
      total_price
    };
    data.bookings.push(newBooking);
    await writeDb(data);
    return { lastID: newBooking.id };
  }
  
  if (query.includes('INSERT INTO events')) {
    const [title, location, date, sport] = params;
    const newEvent = {
      id: data.events.length + 1,
      title,
      location,
      date,
      sport: sport || 'General'
    };
    data.events.push(newEvent);
    await writeDb(data);
    return { lastID: newEvent.id };
  }

  if (query.includes('INSERT INTO users')) {
    const [name, email] = params;
    const newUser = {
      id: data.users.length + 1,
      name,
      email
    };
    data.users.push(newUser);
    await writeDb(data);
    return { lastID: newUser.id };
  }

  return { lastID: 0 };
}

export async function dbAll(query: string, params: any[] = []): Promise<any[]> {
  const data = await readDb();
  
  if (query.includes('FROM events')) {
    return data.events.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }
  
  if (query.includes('FROM bookings')) {
    return data.bookings.map(b => {
      const event = data.events.find(e => e.id === b.event_id);
      return {
        ...b,
        event_title: event?.title || 'Unknown Event',
        location: event?.location || 'Unknown Location',
        date: event?.date || ''
      };
    }).sort((a, b) => b.id - a.id);
  }
  
  return [];
}

export async function dbGet(query: string, params: any[] = []): Promise<any> {
  const data = await readDb();
  
  if (query.includes('SELECT COUNT(*) as count FROM events')) {
    return { count: data.events.length };
  }
  
  if (query.includes('SELECT COUNT(*) as count FROM users')) {
    return { count: data.users.length };
  }
  
  if (query.includes('SELECT * FROM events WHERE id = ?')) {
    return data.events.find(e => e.id === params[0]) || null;
  }
  
  return null;
}

// Initial Seeding
async function initDb() {
  const data = await readDb();
  
  if (data.events.length === 0) {
    const seedEvents = [
      { title: 'Champions League Final', location: 'London, UK', date: '2026-05-30', sport: 'Football' },
      { title: 'IPL Grand Finale', location: 'Mumbai, India', date: '2026-05-25', sport: 'Cricket' },
      { title: 'Wimbledon Finals', location: 'London, UK', date: '2026-07-12', sport: 'Tennis' },
      { title: 'Super Bowl LXI', location: 'Inglewood, USA', date: '2027-02-14', sport: 'American Football' },
      { title: 'NBA Finals Game 1', location: 'Los Angeles, USA', date: '2026-06-04', sport: 'Basketball' }
    ];

    for (const event of seedEvents) {
      data.events.push({ id: data.events.length + 1, ...event });
    }
  }

  if (data.users.length === 0) {
    data.users.push({ id: 1, name: 'Demo User', email: 'demo@fanvoyage.com' });
  }

  await writeDb(data);
}

initDb().catch(console.error);
