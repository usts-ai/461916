import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LiveScoreCard from './LiveScoreCard';
import { Match } from '../data/mockData';

interface MatchListProps {
  title: string;
  matches: Match[];
  favorites?: string[];
  onToggleFavorite?: (matchId: string) => void;
  onSelectMatch?: (match: Match) => void;
}

const MatchList: React.FC<MatchListProps> = ({
  title,
  matches,
  favorites = [],
  onToggleFavorite = () => {},
  onSelectMatch = () => {}
}) => {
  const [filter, setFilter] = useState<'all' | 'live' | 'finished' | 'upcoming'>('all');
  
  const getFilteredMatches = () => {
    switch(filter) {
      case 'live': return matches.filter(match => match.status === 'live');
      case 'finished': return matches.filter(match => match.status === 'finished');
      case 'upcoming': return matches.filter(match => match.status === 'scheduled');
      default: return matches;
    }
  };
  
  const filteredMatches = getFilteredMatches();
  
  return (
    <div className="w-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-5">
        <h2 className="text-2xl font-bold text-gray-800 mb-3 sm:mb-0">{title}</h2>
        
        <div className="flex space-x-2 overflow-x-auto pb-2">
          {['all', 'live', 'finished', 'upcoming'].map((filterOption) => (
            <motion.button
              key={filterOption}
              className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                filter === filterOption
                  ? 'bg-[#003399] text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
              onClick={() => setFilter(filterOption as any)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {filterOption === 'all' ? 'Tous' : 
                filterOption === 'live' ? 'En direct' : 
                filterOption === 'finished' ? 'Terminés' : 'À venir'}
            </motion.button>
          ))}
        </div>
      </div>
      
      <div className="space-y-4">
        <AnimatePresence>
          {filteredMatches.length > 0 ? (
            filteredMatches.map((match, index) => (
              <motion.div
                key={match.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => onSelectMatch(match)}
              >
                <LiveScoreCard 
                  match={match} 
                  isFavorite={favorites.includes(match.id)}
                  onToggleFavorite={onToggleFavorite}
                />
              </motion.div>
            ))
          ) : (
            <motion.div 
              className="text-center py-10 bg-gray-50 rounded-lg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <p className="text-gray-500">Aucun match {
                filter === 'live' ? 'en direct' : 
                filter === 'finished' ? 'terminé' : 
                filter === 'upcoming' ? 'à venir' : ''
              }</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default MatchList;
