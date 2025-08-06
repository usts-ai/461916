import React from 'react';
import { motion } from 'framer-motion';
import { FaStar, FaRegStar, FaClock, FaCircle } from 'react-icons/fa';
import { Match } from '../data/mockData';

interface LiveScoreCardProps {
  match: Match;
  isFavorite?: boolean;
  onToggleFavorite?: (matchId: string) => void;
}

const LiveScoreCard: React.FC<LiveScoreCardProps> = ({ 
  match, 
  isFavorite = false, 
  onToggleFavorite = () => {}
}) => {
  const getStatusColor = (status: string) => {
    switch(status) {
      case 'live': return 'text-red-500';
      case 'finished': return 'text-gray-500';
      default: return 'text-blue-500';
    }
  };
  
  const getStatusLabel = (status: string, timeElapsed?: number) => {
    switch(status) {
      case 'live': return timeElapsed ? `${timeElapsed}'` : 'En direct';
      case 'finished': return 'Terminé';
      default: return match.time;
    }
  };
  
  return (
    <motion.div 
      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
      whileHover={{ y: -4 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="border-l-4 border-[#003399] px-4 py-3">
        <div className="flex justify-between items-center mb-3">
          <div className="flex items-center">
            <span className="text-sm font-medium text-gray-600">{match.league}</span>
          </div>
          <div className="flex items-center space-x-2">
            {match.status === 'live' && (
              <span className="flex items-center text-xs font-semibold">
                <FaCircle className="text-red-500 mr-1 animate-pulse" size={8} />
                <span className="text-red-500">LIVE</span>
              </span>
            )}
            <motion.button 
              onClick={() => onToggleFavorite(match.id)}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              className="text-yellow-400 focus:outline-none"
            >
              {isFavorite ? <FaStar size={18} /> : <FaRegStar size={18} />}
            </motion.button>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          {/* Équipe domicile */}
          <div className="flex items-center space-x-3 w-2/5">
            <img 
              src={match.homeTeam.logo} 
              alt={match.homeTeam.name} 
              className="w-8 h-8 object-contain"
            />
            <span className="font-medium text-gray-800 truncate">
              {match.homeTeam.name}
            </span>
          </div>
          
          {/* Score */}
          <div className="flex flex-col items-center">
            <div className="flex items-center justify-center bg-gray-100 rounded-lg px-4 py-2 min-w-[80px]">
              <span className={`text-xl font-bold ${match.status === 'live' ? 'text-red-500' : 'text-gray-800'}`}>
                {match.homeScore}
              </span>
              <span className="mx-1 text-xl font-bold text-gray-400">-</span>
              <span className={`text-xl font-bold ${match.status === 'live' ? 'text-red-500' : 'text-gray-800'}`}>
                {match.awayScore}
              </span>
            </div>
            <div className="mt-1 flex items-center justify-center">
              <span className={`text-xs font-semibold ${getStatusColor(match.status)}`}>
                {match.status === 'live' ? (
                  <span className="flex items-center">
                    <FaClock className="mr-1" size={10} />
                    {getStatusLabel(match.status, match.timeElapsed)}
                  </span>
                ) : (
                  getStatusLabel(match.status)
                )}
              </span>
            </div>
          </div>
          
          {/* Équipe extérieur */}
          <div className="flex items-center justify-end space-x-3 w-2/5">
            <span className="font-medium text-gray-800 text-right truncate">
              {match.awayTeam.name}
            </span>
            <img 
              src={match.awayTeam.logo} 
              alt={match.awayTeam.name} 
              className="w-8 h-8 object-contain"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default LiveScoreCard;
