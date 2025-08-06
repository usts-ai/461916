import React from 'react';
import { motion } from 'framer-motion';
import LiveScoreCard from './LiveScoreCard';
import { Match } from '../data/mockData';
import { FaStar } from 'react-icons/fa';

interface FavoriteMatchesProps {
  favorites: Match[];
  onToggleFavorite: (matchId: string) => void;
  onSelectMatch: (match: Match) => void;
}

const FavoriteMatches: React.FC<FavoriteMatchesProps> = ({
  favorites,
  onToggleFavorite,
  onSelectMatch
}) => {
  if (favorites.length === 0) {
    return (
      <motion.div
        className="bg-white rounded-lg shadow-md p-6 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <FaStar className="text-yellow-400 text-4xl mx-auto mb-3" />
        <h3 className="text-lg font-semibold text-gray-800 mb-2">Aucun match favori</h3>
        <p className="text-gray-600 mb-4">
          Ajoutez des matchs à vos favoris pour les suivre plus facilement
        </p>
        <p className="text-sm text-gray-500">
          Cliquez sur l'étoile à côté d'un match pour l'ajouter à vos favoris
        </p>
      </motion.div>
    );
  }
  
  return (
    <motion.div
      className="space-y-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {favorites.map((match, index) => (
        <motion.div
          key={match.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          onClick={() => onSelectMatch(match)}
        >
          <LiveScoreCard
            match={match}
            isFavorite={true}
            onToggleFavorite={onToggleFavorite}
          />
        </motion.div>
      ))}
    </motion.div>
  );
};

export default FavoriteMatches;
