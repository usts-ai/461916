import React from 'react';
import { motion } from 'framer-motion';
import { leagues, League } from '../data/mockData';

interface LeagueSelectorProps {
  activeLeagueId: string;
  onLeagueChange: (leagueId: string) => void;
}

const LeagueSelector: React.FC<LeagueSelectorProps> = ({ 
  activeLeagueId, 
  onLeagueChange 
}) => {
  return (
    <motion.div 
      className="overflow-x-auto pb-2"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex space-x-4 p-1">
        <LeagueButton 
          key="all"
          league={{ id: 'all', name: 'Tous', country: '', logo: 'https://images.pexels.com/photos/47343/the-ball-stadion-football-the-pitch-47343.jpeg?auto=compress&cs=tinysrgb&w=150' }}
          isActive={activeLeagueId === 'all'}
          onClick={() => onLeagueChange('all')}
        />
        
        {leagues.map(league => (
          <LeagueButton 
            key={league.id}
            league={league}
            isActive={activeLeagueId === league.id}
            onClick={() => onLeagueChange(league.id)}
          />
        ))}
      </div>
    </motion.div>
  );
};

const LeagueButton: React.FC<{ 
  league: League; 
  isActive: boolean; 
  onClick: () => void 
}> = ({ league, isActive, onClick }) => {
  return (
    <motion.button
      className={`flex flex-col items-center min-w-[80px] p-2 rounded-lg transition-colors ${
        isActive ? 'bg-[#003399] shadow-md' : 'bg-white hover:bg-gray-100'
      }`}
      onClick={onClick}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.95 }}
    >
      <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-1 overflow-hidden ${isActive ? 'bg-white' : 'bg-gray-100'}`}>
        <img 
          src={league.logo} 
          alt={league.name} 
          className="w-8 h-8 object-contain"
        />
      </div>
      <span className={`text-xs font-medium ${isActive ? 'text-white' : 'text-gray-800'}`}>
        {league.name}
      </span>
      {league.country && (
        <span className={`text-[10px] ${isActive ? 'text-blue-100' : 'text-gray-500'}`}>
          {league.country}
        </span>
      )}
    </motion.button>
  );
};

export default LeagueSelector;
