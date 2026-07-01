import { Router } from 'express';
import { getEvents } from '../controllers/eventController';
import { createBooking, getBookings } from '../controllers/bookingController';
import { getLiveMatchData } from '../controllers/liveController';

const router = Router();

router.get('/events', getEvents);
router.post('/bookings', createBooking);
router.get('/bookings', getBookings);
router.get('/live', getLiveMatchData);

// Mock Hotel API endpoint
router.get('/hotels', (req, res) => {
  const location = req.query.location || 'London';
  res.json([
    { id: 1, name: 'Grand Royal Hotel', price: 150, rating: 4.5, availability: 'Available', location },
    { id: 2, name: 'Stadium View Inn', price: 90, rating: 4.0, availability: 'Limited', location },
    { id: 3, name: 'Sports Hub Suites', price: 210, rating: 4.8, availability: 'Available', location }
  ]);
});

export default router;
