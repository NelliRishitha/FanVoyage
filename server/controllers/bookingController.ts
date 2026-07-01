import { Request, Response } from 'express';
import { dbRun, dbAll, dbGet } from '../db';

export const createBooking = async (req: Request, res: Response) => {
  const { event_id, user_id, seats, total_price } = req.body;

  if (!event_id || !user_id || !seats || !total_price) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  try {
    // Check if event exists
    const event = await dbGet('SELECT * FROM events WHERE id = ?', [event_id]);
    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }

    const result = await dbRun(
      'INSERT INTO bookings (event_id, user_id, seats, total_price) VALUES (?, ?, ?, ?)',
      [event_id, user_id, seats, total_price]
    );

    res.status(201).json({ 
      message: 'Booking confirmed successfully',
      bookingId: (result as any).lastID 
    });
  } catch (error) {
    console.error('Error creating booking:', error);
    res.status(500).json({ error: 'Failed to process booking' });
  }
};

export const getBookings = async (req: Request, res: Response) => {
  try {
    const bookings = await dbAll(`
      SELECT b.*, e.title as event_title, e.location, e.date
      FROM bookings b
      JOIN events e ON b.event_id = e.id
      ORDER BY b.id DESC
    `);
    res.json(bookings);
  } catch (error) {
    console.error('Error fetching bookings:', error);
    res.status(500).json({ error: 'Failed to fetch bookings' });
  }
};
