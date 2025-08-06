import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaFutbol, FaClock, FaChartBar, FaExchangeAlt, FaEuroSign } from 'react-icons/fa';
import { Match, statisticsData, bookmakerOdds } from '../data/mockData';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';

interface MatchDetailsProps {
  match: Match;
}

const MatchDetails: React.FC<MatchDetailsProps> = ({ match }) => {
  const [activeTab, setActiveTab] = useState<'events' | 'stats' | 'odds'>('events');
  
  const getEventIcon = (type: string) => {
    switch(type) {
      case 'goal': return <FaFutbol className="text-green-600" />;
      case 'yellow-card': return <div className="w-4 h-5 bg-yellow-400 rounded-sm"></div>;
      case 'red-card': return <div className="w-4 h-5 bg-red-600 rounded-sm"></div>;
      case 'substitution': return <FaExchangeAlt className="text-blue-600" />;
      default: return null;
    }
  };
  
  const getEventLabel = (type: string) => {
    switch(type) {
      case 'goal': return 'But';
      case 'yellow-card': return 'Carton jaune';
      case 'red-card': return 'Carton rouge';
      case 'substitution': return 'Remplacement';
      default: return '';
    }
  };

  // Récupérer les cotes pour ce match
  const odds = bookmakerOdds[match.id] || [];

  const renderTimelineEvents = () => {
    // Trier les événements par minute
    const sortedEvents = [...match.events].sort((a, b) => a.minute - b.minute);
    
    return (
      <div className="space-y-4 py-2">
        {sortedEvents.map((event) => (
          <motion.div 
            key={event.id}
            initial={{ opacity: 0, x: event.team === 'home' ? -20 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className={`flex items-center ${event.team === 'home' ? 'justify-start' : 'justify-end'}`}
          >
            <div className={`flex items-center bg-gray-100 rounded-lg p-2 max-w-[85%] ${event.team === 'home' ? 'flex-row' : 'flex-row-reverse'}`}>
              <div className={`flex items-center justify-center w-10 h-10 rounded-full bg-white shadow-md ${event.team === 'home' ? 'mr-3' : 'ml-3'}`}>
                {getEventIcon(event.type)}
              </div>
              <div className={`${event.team === 'home' ? 'text-left' : 'text-right'}`}>
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-semibold text-gray-800">{event.playerName}</span>
                  {event.type === 'goal' && event.assist && (
                    <span className="text-xs text-gray-500">
                      (assist. {event.assist})
                    </span>
                  )}
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-medium text-gray-500">{getEventLabel(event.type)}</span>
                  <span className="text-xs bg-gray-200 px-1 rounded">{event.minute}'</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
        
        {match.events.length === 0 && (
          <div className="text-center py-6 text-gray-500">
            Aucun événement majeur pour l'instant
          </div>
        )}
      </div>
    );
  };
  
  const renderStatistics = () => {
    return (
      <div className="py-4">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart 
            data={statisticsData}
            layout="vertical"
            margin={{ top: 20, right: 30, left: 70, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" horizontal={false} />
            <XAxis type="number" />
            <YAxis 
              dataKey="name" 
              type="category"
              width={100}
              tick={{ fontSize: 12 }}
            />
            <Tooltip />
            <Legend />
            <Bar 
              dataKey="home" 
              name={match.homeTeam.name} 
              fill="#003399" 
              radius={[4, 0, 0, 4]}
            />
            <Bar 
              dataKey="away" 
              name={match.awayTeam.name} 
              fill="#FF6600" 
              radius={[0, 4, 4, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  };
  
  const renderOdds = () => {
    if (odds.length === 0) {
      return (
        <div className="text-center py-6 text-gray-500">
          Aucune cote disponible pour ce match
        </div>
      );
    }
    
    return (
      <div className="py-4 space-y-4">
        {odds.map((bookmaker) => (
          <motion.div 
            key={bookmaker.id}
            className="bg-white rounded-lg shadow-sm p-4 border border-gray-100"
            whileHover={{ y: -2, boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center space-x-3 mb-3">
              <img 
                src={bookmaker.logo} 
                alt={bookmaker.name} 
                className="w-8 h-8 object-contain"
              />
              <span className="font-semibold">{bookmaker.name}</span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-gray-50 rounded-lg p-2">
                <p className="text-sm text-gray-500">{match.homeTeam.name}</p>
                <div className="flex justify-center items-center space-x-1 mt-1">
                  <FaEuroSign className="text-green-600 text-xs" />
                  <span className="text-lg font-bold">{bookmaker.homeWin}</span>
                </div>
              </div>
              <div className="bg-gray-50 rounded-lg p-2">
                <p className="text-sm text-gray-500">Nul</p>
                <div className="flex justify-center items-center space-x-1 mt-1">
                  <FaEuroSign className="text-green-600 text-xs" />
                  <span className="text-lg font-bold">{bookmaker.draw}</span>
                </div>
              </div>
              <div className="bg-gray-50 rounded-lg p-2">
                <p className="text-sm text-gray-500">{match.awayTeam.name}</p>
                <div className="flex justify-center items-center space-x-1 mt-1">
                  <FaEuroSign className="text-green-600 text-xs" />
                  <span className="text-lg font-bold">{bookmaker.awayWin}</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    );
  };
  
  return (
    <motion.div
      className="bg-white rounded-lg shadow-lg overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {/* En-tête du match */}
      <div className="bg-gradient-to-r from-[#001a4d] to-[#003399] text-white p-4">
        <div className="flex justify-between items-center mb-3">
          <div className="text-sm font-medium">{match.league}</div>
          <div className="flex items-center space-x-2">
            <FaClock />
            <span>{match.date} • {match.time}</span>
          </div>
        </div>
        
        <div className="flex justify-between items-center">
          <div className="flex flex-col items-center w-2/5">
            <img 
              src={match.homeTeam.logo} 
              alt={match.homeTeam.name} 
              className="w-16 h-16 object-contain bg-white p-2 rounded-full shadow-md mb-2"
            />
            <h3 className="font-bold text-center">{match.homeTeam.name}</h3>
          </div>
          
          <div className="text-center">
            <div className="bg-white bg-opacity-10 backdrop-filter backdrop-blur-sm rounded-lg px-6 py-3">
              <div className="text-4xl font-bold">
                {match.homeScore} - {match.awayScore}
              </div>
              <div className="mt-1 text-sm font-medium">
                {match.status === 'live' ? (
                  <span className="flex items-center justify-center">
                    <span className="w-2 h-2 bg-red-500 rounded-full mr-1 animate-pulse"></span>
                    {match.timeElapsed}' En direct
                  </span>
                ) : match.status === 'finished' ? 'Terminé' : 'À venir'}
              </div>
            </div>
          </div>
          
          <div className="flex flex-col items-center w-2/5">
            <img 
              src={match.awayTeam.logo} 
              alt={match.awayTeam.name} 
              className="w-16 h-16 object-contain bg-white p-2 rounded-full shadow-md mb-2"
            />
            <h3 className="font-bold text-center">{match.awayTeam.name}</h3>
          </div>
        </div>
      </div>
      
      {/* Navigation par onglets */}
      <div className="border-b border-gray-200">
        <nav className="flex">
          <button
            className={`px-4 py-3 text-sm font-medium flex items-center space-x-2 ${
              activeTab === 'events' 
                ? 'text-[#003399] border-b-2 border-[#003399]' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => setActiveTab('events')}
          >
            <FaFutbol />
            <span>Événements</span>
          </button>
          
          <button
            className={`px-4 py-3 text-sm font-medium flex items-center space-x-2 ${
              activeTab === 'stats' 
                ? 'text-[#003399] border-b-2 border-[#003399]' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => setActiveTab('stats')}
          >
            <FaChartBar />
            <span>Statistiques</span>
          </button>
          
          <button
            className={`px-4 py-3 text-sm font-medium flex items-center space-x-2 ${
              activeTab === 'odds' 
                ? 'text-[#003399] border-b-2 border-[#003399]' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => setActiveTab('odds')}
          >
            <FaEuroSign />
            <span>Cotes</span>
          </button>
        </nav>
      </div>
      
      {/* Contenu des onglets */}
      <div className="p-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'events' && renderTimelineEvents()}
            {activeTab === 'stats' && renderStatistics()}
            {activeTab === 'odds' && renderOdds()}
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default MatchDetails;
