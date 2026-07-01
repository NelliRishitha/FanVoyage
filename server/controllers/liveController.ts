import { Request, Response } from 'express';

// Mock live match data
const getMockLiveMatches = () => [
  {
    id: 1,
    sport: 'Cricket',
    teams: 'IND vs AUS',
    score: 'IND 245/4 (42.3 ov)',
    status: 'In Progress',
    stats: 'Virat: 82*(94), Cummins: 2/45'
  },
  {
    id: 2,
    sport: 'Football',
    teams: 'RMA vs FCB',
    score: '2 - 1',
    status: '78 min',
    stats: 'Possession: 52% - 48%'
  },
  {
    id: 3,
    sport: 'Tennis',
    teams: 'Alcaraz vs Sinner',
    score: '6-4, 3-2',
    status: 'Set 2',
    stats: 'Aces: 5 - 3'
  }
];

export const getLiveMatchData = (req: Request, res: Response) => {
  // In a real app, this would fetch from a sports API
  res.json(getMockLiveMatches());
};
