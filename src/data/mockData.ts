export interface Team {
  id: string;
  name: string;
  logo: string;
  shortName: string;
}

export interface Match {
  id: string;
  homeTeam: Team;
  awayTeam: Team;
  homeScore: number;
  awayScore: number;
  status: 'scheduled' | 'live' | 'finished';
  timeElapsed?: number;
  league: string;
  date: string;
  time: string;
  events: MatchEvent[];
}

export interface MatchEvent {
  id: string;
  type: 'goal' | 'yellow-card' | 'red-card' | 'substitution';
  team: 'home' | 'away';
  playerName: string;
  minute: number;
  assist?: string;
}

export interface BookmakerOdds {
  id: string;
  name: string;
  homeWin: number;
  draw: number;
  awayWin: number;
  logo: string;
}

export interface League {
  id: string;
  name: string;
  country: string;
  logo: string;
}

export const leagues: League[] = [
  {
    id: '1',
    name: 'Ligue 1',
    country: 'France',
    logo: 'https://images.pexels.com/photos/7370/startup-photos.jpg?auto=compress&cs=tinysrgb&w=150'
  },
  {
    id: '2',
    name: 'Premier League',
    country: 'Angleterre',
    logo: 'https://images.pexels.com/photos/278918/pexels-photo-278918.jpeg?auto=compress&cs=tinysrgb&w=150'
  },
  {
    id: '3',
    name: 'La Liga',
    country: 'Espagne',
    logo: 'https://images.pexels.com/photos/47343/the-ball-stadion-football-the-pitch-47343.jpeg?auto=compress&cs=tinysrgb&w=150'
  },
  {
    id: '4',
    name: 'Serie A',
    country: 'Italie',
    logo: 'https://images.pexels.com/photos/1884574/pexels-photo-1884574.jpeg?auto=compress&cs=tinysrgb&w=150'
  },
  {
    id: '5',
    name: 'Bundesliga',
    country: 'Allemagne',
    logo: 'https://images.pexels.com/photos/3621104/pexels-photo-3621104.jpeg?auto=compress&cs=tinysrgb&w=150'
  }
];

export const matches: Match[] = [
  {
    id: '1',
    homeTeam: {
      id: '101',
      name: 'Paris Saint-Germain',
      shortName: 'PSG',
      logo: 'https://images.pexels.com/photos/140851/pexels-photo-140851.jpeg?auto=compress&cs=tinysrgb&w=150'
    },
    awayTeam: {
      id: '102',
      name: 'Olympique de Marseille',
      shortName: 'OM',
      logo: 'https://images.pexels.com/photos/46798/the-ball-stadion-football-the-pitch-46798.jpeg?auto=compress&cs=tinysrgb&w=150'
    },
    homeScore: 2,
    awayScore: 1,
    status: 'live',
    timeElapsed: 67,
    league: 'Ligue 1',
    date: '06/08/2025',
    time: '21:00',
    events: [
      {
        id: 'e1',
        type: 'goal',
        team: 'home',
        playerName: 'Mbappé',
        minute: 23,
        assist: 'Dembélé'
      },
      {
        id: 'e2',
        type: 'goal',
        team: 'away',
        playerName: 'Aubameyang',
        minute: 41
      },
      {
        id: 'e3',
        type: 'yellow-card',
        team: 'away',
        playerName: 'Veretout',
        minute: 52
      },
      {
        id: 'e4',
        type: 'goal',
        team: 'home',
        playerName: 'Ramos',
        minute: 60
      }
    ]
  },
  {
    id: '2',
    homeTeam: {
      id: '103',
      name: 'Manchester City',
      shortName: 'MCI',
      logo: 'https://images.pexels.com/photos/47343/the-ball-stadion-football-the-pitch-47343.jpeg?auto=compress&cs=tinysrgb&w=150'
    },
    awayTeam: {
      id: '104',
      name: 'Arsenal FC',
      shortName: 'ARS',
      logo: 'https://images.pexels.com/photos/3148452/pexels-photo-3148452.jpeg?auto=compress&cs=tinysrgb&w=150'
    },
    homeScore: 0,
    awayScore: 0,
    status: 'live',
    timeElapsed: 12,
    league: 'Premier League',
    date: '06/08/2025',
    time: '21:00',
    events: []
  },
  {
    id: '3',
    homeTeam: {
      id: '105',
      name: 'Real Madrid',
      shortName: 'RMA',
      logo: 'https://images.pexels.com/photos/274506/pexels-photo-274506.jpeg?auto=compress&cs=tinysrgb&w=150'
    },
    awayTeam: {
      id: '106',
      name: 'FC Barcelone',
      shortName: 'FCB',
      logo: 'https://images.pexels.com/photos/1884574/pexels-photo-1884574.jpeg?auto=compress&cs=tinysrgb&w=150'
    },
    homeScore: 3,
    awayScore: 2,
    status: 'finished',
    league: 'La Liga',
    date: '06/08/2025',
    time: '19:30',
    events: [
      {
        id: 'e5',
        type: 'goal',
        team: 'home',
        playerName: 'Benzema',
        minute: 14
      },
      {
        id: 'e6',
        type: 'goal',
        team: 'away',
        playerName: 'Lewandowski',
        minute: 27
      },
      {
        id: 'e7',
        type: 'goal',
        team: 'home',
        playerName: 'Vinicius',
        minute: 56
      },
      {
        id: 'e8',
        type: 'red-card',
        team: 'away',
        playerName: 'Araujo',
        minute: 68
      },
      {
        id: 'e9',
        type: 'goal',
        team: 'home',
        playerName: 'Rodrygo',
        minute: 75
      },
      {
        id: 'e10',
        type: 'goal',
        team: 'away',
        playerName: 'Pedri',
        minute: 88
      }
    ]
  },
  {
    id: '4',
    homeTeam: {
      id: '107',
      name: 'Inter Milan',
      shortName: 'INT',
      logo: 'https://images.pexels.com/photos/3621104/pexels-photo-3621104.jpeg?auto=compress&cs=tinysrgb&w=150'
    },
    awayTeam: {
      id: '108',
      name: 'AC Milan',
      shortName: 'MIL',
      logo: 'https://images.pexels.com/photos/3184398/pexels-photo-3184398.jpeg?auto=compress&cs=tinysrgb&w=150'
    },
    homeScore: 2,
    awayScore: 2,
    status: 'finished',
    league: 'Serie A',
    date: '05/08/2025',
    time: '20:45',
    events: [
      {
        id: 'e11',
        type: 'goal',
        team: 'home',
        playerName: 'Lautaro',
        minute: 22
      },
      {
        id: 'e12',
        type: 'goal',
        team: 'away',
        playerName: 'Leao',
        minute: 34
      },
      {
        id: 'e13',
        type: 'goal',
        team: 'away',
        playerName: 'Giroud',
        minute: 56
      },
      {
        id: 'e14',
        type: 'goal',
        team: 'home',
        playerName: 'Barella',
        minute: 89
      }
    ]
  },
  {
    id: '5',
    homeTeam: {
      id: '109',
      name: 'Bayern Munich',
      shortName: 'FCB',
      logo: 'https://images.pexels.com/photos/47343/the-ball-stadion-football-the-pitch-47343.jpeg?auto=compress&cs=tinysrgb&w=150'
    },
    awayTeam: {
      id: '110',
      name: 'Borussia Dortmund',
      shortName: 'BVB',
      logo: 'https://images.pexels.com/photos/274506/pexels-photo-274506.jpeg?auto=compress&cs=tinysrgb&w=150'
    },
    homeScore: 0,
    awayScore: 0,
    status: 'scheduled',
    league: 'Bundesliga',
    date: '07/08/2025',
    time: '15:30',
    events: []
  },
  {
    id: '6',
    homeTeam: {
      id: '111',
      name: 'Lyon',
      shortName: 'OL',
      logo: 'https://images.pexels.com/photos/3148452/pexels-photo-3148452.jpeg?auto=compress&cs=tinysrgb&w=150'
    },
    awayTeam: {
      id: '112',
      name: 'Lens',
      shortName: 'RCL',
      logo: 'https://images.pexels.com/photos/1884574/pexels-photo-1884574.jpeg?auto=compress&cs=tinysrgb&w=150'
    },
    homeScore: 1,
    awayScore: 0,
    status: 'scheduled',
    league: 'Ligue 1',
    date: '07/08/2025',
    time: '17:00',
    events: []
  }
];

export const bookmakerOdds: { [matchId: string]: BookmakerOdds[] } = {
  '1': [
    {
      id: 'bk1',
      name: 'Bookie Paris',
      homeWin: 1.65,
      draw: 3.80,
      awayWin: 5.20,
      logo: 'https://images.pexels.com/photos/47343/the-ball-stadion-football-the-pitch-47343.jpeg?auto=compress&cs=tinysrgb&w=50'
    },
    {
      id: 'bk2',
      name: 'SuperBet',
      homeWin: 1.70,
      draw: 3.75,
      awayWin: 5.00,
      logo: 'https://images.pexels.com/photos/46798/the-ball-stadion-football-the-pitch-46798.jpeg?auto=compress&cs=tinysrgb&w=50'
    },
    {
      id: 'bk3',
      name: 'BetWin',
      homeWin: 1.62,
      draw: 3.85,
      awayWin: 5.25,
      logo: 'https://images.pexels.com/photos/274506/pexels-photo-274506.jpeg?auto=compress&cs=tinysrgb&w=50'
    }
  ],
  '2': [
    {
      id: 'bk1',
      name: 'Bookie Paris',
      homeWin: 1.90,
      draw: 3.50,
      awayWin: 4.20,
      logo: 'https://images.pexels.com/photos/47343/the-ball-stadion-football-the-pitch-47343.jpeg?auto=compress&cs=tinysrgb&w=50'
    },
    {
      id: 'bk2',
      name: 'SuperBet',
      homeWin: 1.95,
      draw: 3.40,
      awayWin: 4.10,
      logo: 'https://images.pexels.com/photos/46798/the-ball-stadion-football-the-pitch-46798.jpeg?auto=compress&cs=tinysrgb&w=50'
    },
    {
      id: 'bk3',
      name: 'BetWin',
      homeWin: 1.92,
      draw: 3.45,
      awayWin: 4.15,
      logo: 'https://images.pexels.com/photos/274506/pexels-photo-274506.jpeg?auto=compress&cs=tinysrgb&w=50'
    }
  ],
  '5': [
    {
      id: 'bk1',
      name: 'Bookie Paris',
      homeWin: 1.45,
      draw: 4.25,
      awayWin: 6.50,
      logo: 'https://images.pexels.com/photos/47343/the-ball-stadion-football-the-pitch-47343.jpeg?auto=compress&cs=tinysrgb&w=50'
    },
    {
      id: 'bk2',
      name: 'SuperBet',
      homeWin: 1.50,
      draw: 4.20,
      awayWin: 6.40,
      logo: 'https://images.pexels.com/photos/46798/the-ball-stadion-football-the-pitch-46798.jpeg?auto=compress&cs=tinysrgb&w=50'
    },
    {
      id: 'bk3',
      name: 'BetWin',
      homeWin: 1.48,
      draw: 4.30,
      awayWin: 6.35,
      logo: 'https://images.pexels.com/photos/274506/pexels-photo-274506.jpeg?auto=compress&cs=tinysrgb&w=50'
    }
  ],
  '6': [
    {
      id: 'bk1',
      name: 'Bookie Paris',
      homeWin: 2.10,
      draw: 3.30,
      awayWin: 3.60,
      logo: 'https://images.pexels.com/photos/47343/the-ball-stadion-football-the-pitch-47343.jpeg?auto=compress&cs=tinysrgb&w=50'
    },
    {
      id: 'bk2',
      name: 'SuperBet',
      homeWin: 2.05,
      draw: 3.35,
      awayWin: 3.65,
      logo: 'https://images.pexels.com/photos/46798/the-ball-stadion-football-the-pitch-46798.jpeg?auto=compress&cs=tinysrgb&w=50'
    },
    {
      id: 'bk3',
      name: 'BetWin',
      homeWin: 2.15,
      draw: 3.25,
      awayWin: 3.55,
      logo: 'https://images.pexels.com/photos/274506/pexels-photo-274506.jpeg?auto=compress&cs=tinysrgb&w=50'
    }
  ]
};

export const favoritesMatches = [matches[0], matches[2]];

export const statisticsData = [
  { name: 'Possession', home: 58, away: 42 },
  { name: 'Tirs', home: 14, away: 8 },
  { name: 'Tirs cadrés', home: 7, away: 3 },
  { name: 'Corners', home: 6, away: 2 },
  { name: 'Fautes', home: 10, away: 14 },
  { name: 'Cartons jaunes', home: 1, away: 2 },
  { name: 'Cartons rouges', home: 0, away: 0 },
  { name: 'Hors-jeu', home: 3, away: 1 },
];
