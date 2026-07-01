import { Request, Response } from 'express';
import { dbAll } from '../db';

export const getEvents = async (req: Request, res: Response) => {
  try {
    const events = await dbAll('SELECT * FROM events ORDER BY date ASC');
    res.json(events);
  } catch (error) {
    console.error('Error fetching events:', error);
    res.status(500).json({ error: 'Failed to fetch events' });
  }
};
