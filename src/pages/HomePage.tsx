import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import MatchList from '../components/MatchList';
import FavoriteMatches from '../components/FavoriteMatches';
import LeagueSelector from '../components/LeagueSelector';
import MatchDetails from '../components/MatchDetails';
import { matches, favoritesMatches, Match } from '../data/mockData';
import { FaStar, FaRegStar, FaTimes } from 'react-icons/fa';

const HomePage: React.FC = () => {
  const [activeLeagueId, setActiveLeagueId] = useState<string>('all');
  const [favorites, setFavorites] = useState<Match[]>(favoritesMatches);
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  
  // Filtre les matchs par ligue
  const filteredMatches = activeLeagueId === 'all'
    ? matches
    : matches.filter(match => match.league === 
        matches.find(m => m.league === activeLeagueId)?.league);
  
  const favoriteIds = favorites.map(match => match.id);
  
  const handleToggleFavorite = (matchId: string) => {
    if (favoriteIds.includes(matchId)) {
      setFavorites(favorites.filter(match => match.id !== matchId));
    } else {
      const matchToAdd = matches.find(match => match.id === matchId);
      if (matchToAdd) {
        setFavorites([...favorites, matchToAdd]);
      }
    }
  };
  
  const handleSelectMatch = (match: Match) => {
    setSelectedMatch(match);
    setIsModalOpen(true);
    // Scroll to top for mobile
    window.scrollTo(0, 0);
  };
  
  const closeModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedMatch(null), 300); // Délai pour l'animation
  };
  
  // Effet de parallaxe sur le scroll
  const [scrollY, setScrollY] = useState(0);
  
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main>
        {/* Hero section avec effet parallaxe */}
        <div className="pt-16"> {/* Espace pour le header fixe */}
          <motion.div
            style={{ y: scrollY * 0.2 }}
            transition={{ type: 'spring', stiffness: 100 }}
          >
            <Hero />
          </motion.div>
        </div>
        
        <div className="container mx-auto px-4 py-8">
          {/* Matchs favoris */}
          <motion.section 
            className="mb-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center mb-6">
              <FaStar className="text-yellow-500 mr-2 text-xl" />
              <h2 className="text-2xl font-bold">Vos Favoris</h2>
            </div>
            
            <FavoriteMatches 
              favorites={favorites} 
              onToggleFavorite={handleToggleFavorite} 
              onSelectMatch={handleSelectMatch}
            />
          </motion.section>
          
          {/* Sélecteur de ligues */}
          <motion.section 
            className="mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <LeagueSelector 
              activeLeagueId={activeLeagueId}
              onLeagueChange={setActiveLeagueId}
            />
          </motion.section>
          
          {/* Liste des matchs */}
          <motion.section 
            className="mb-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <MatchList 
              title={activeLeagueId === 'all' ? "Tous les Matchs" : filteredMatches[0]?.league || "Matchs"} 
              matches={filteredMatches}
              favorites={favoriteIds}
              onToggleFavorite={handleToggleFavorite}
              onSelectMatch={handleSelectMatch}
            />
          </motion.section>
          
          {/* Section Statistiques / Tendances */}
          <motion.section 
            className="mb-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <h2 className="text-2xl font-bold mb-6">Tendances du Jour</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Carte statistique 1 */}
              <motion.div 
                className="bg-white rounded-lg shadow-md overflow-hidden"
                whileHover={{ y: -5 }}
              >
                <div className="bg-gradient-to-r from-blue-600 to-blue-800 px-4 py-3 text-white">
                  <h3 className="font-bold">Le Plus de Buts</h3>
                </div>
                <div className="p-4">
                  <div className="flex items-center mb-4">
                    <img 
                      src="https://images.pexels.com/photos/274506/pexels-photo-274506.jpeg?auto=compress&cs=tinysrgb&w=150" 
                      alt="Real Madrid" 
                      className="w-12 h-12 object-contain mr-3"
                    />
                    <div>
                      <p className="font-bold">Real Madrid</p>
                      <p className="text-sm text-gray-600">3 buts aujourd'hui</p>
                    </div>
                  </div>
                  <div className="text-sm text-gray-600">
                    <p>Moyenne de buts par match: 2.5</p>
                    <p>Forme actuelle: ✓ ✓ ✓ ✗ ✓</p>
                  </div>
                </div>
              </motion.div>
              
              {/* Carte statistique 2 */}
              <motion.div 
                className="bg-white rounded-lg shadow-md overflow-hidden"
                whileHover={{ y: -5 }}
              >
                <div className="bg-gradient-to-r from-blue-600 to-blue-800 px-4 py-3 text-white">
                  <h3 className="font-bold">Meilleur Buteur</h3>
                </div>
                <div className="p-4">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center mr-3">
                      <span className="font-bold">MB</span>
                    </div>
                    <div>
                      <p className="font-bold">Mbappé</p>
                      <p className="text-sm text-gray-600">Paris Saint-Germain</p>
                    </div>
                  </div>
                  <div className="text-sm text-gray-600">
                    <p>Total de buts: 12</p>
                    <p>Matchs joués: 8</p>
                  </div>
                </div>
              </motion.div>
              
              {/* Carte statistique 3 */}
              <motion.div 
                className="bg-white rounded-lg shadow-md overflow-hidden"
                whileHover={{ y: -5 }}
              >
                <div className="bg-gradient-to-r from-blue-600 to-blue-800 px-4 py-3 text-white">
                  <h3 className="font-bold">Match le Plus Attendu</h3>
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center">
                      <img 
                        src="https://images.pexels.com/photos/47343/the-ball-stadion-football-the-pitch-47343.jpeg?auto=compress&cs=tinysrgb&w=150" 
                        alt="Bayern" 
                        className="w-10 h-10 object-contain"
                      />
                      <span className="font-bold mx-2">vs</span>
                      <img 
                        src="https://images.pexels.com/photos/274506/pexels-photo-274506.jpeg?auto=compress&cs=tinysrgb&w=150" 
                        alt="Dortmund" 
                        className="w-10 h-10 object-contain"
                      />
                    </div>
                    <div className="text-sm text-gray-600">
                      <p>07/08/2025</p>
                      <p>15:30</p>
                    </div>
                  </div>
                  <div className="text-sm text-gray-600">
                    <p>Bundesliga</p>
                    <p>30,000+ utilisateurs suivent</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.section>
          
          {/* Bannière téléchargement de l'app */}
          <motion.section
            className="bg-gradient-to-r from-[#001a4d] to-[#003399] rounded-xl overflow-hidden shadow-xl mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <div className="flex flex-col md:flex-row items-center">
              <div className="md:w-2/3 p-8">
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                  Téléchargez notre application mobile
                </h2>
                <p className="text-blue-100 mb-6">
                  Accédez à tous les scores, statistiques et notifications où que vous soyez. Notre application mobile vous permet de suivre vos équipes favorites en temps réel.
                </p>
                <div className="flex space-x-4">
                  <motion.button
                    className="bg-black text-white px-6 py-3 rounded-lg flex items-center space-x-2"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span className="text-3xl">&#8984;</span>
                    <div className="text-left">
                      <div className="text-xs">Télécharger sur</div>
                      <div className="font-semibold">App Store</div>
                    </div>
                  </motion.button>
                  <motion.button
                    className="bg-black text-white px-6 py-3 rounded-lg flex items-center space-x-2"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span className="text-3xl">&#9783;</span>
                    <div className="text-left">
                      <div className="text-xs">Télécharger sur</div>
                      <div className="font-semibold">Google Play</div>
                    </div>
                  </motion.button>
                </div>
              </div>
              <div className="md:w-1/3 p-8 hidden md:block">
                <motion.img
                  src="https://images.pexels.com/photos/1028741/pexels-photo-1028741.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Application mobile"
                  className="w-full h-auto rounded-lg shadow-lg"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 1, duration: 0.5 }}
                />
              </div>
            </div>
          </motion.section>
        </div>
      </main>
      
      <Footer />
      
      {/* Modal pour les détails du match */}
      <AnimatePresence>
        {isModalOpen && selectedMatch && (
          <motion.div
            className="fixed inset-0 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {/* Overlay */}
            <motion.div 
              className="absolute inset-0 bg-black bg-opacity-50 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal}
            />
            
            {/* Modal Content */}
            <motion.div
              className="bg-white rounded-xl shadow-2xl overflow-hidden w-full max-w-2xl z-10 max-h-[90vh] overflow-y-auto"
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              transition={{ type: "spring", duration: 0.4 }}
            >
              <div className="relative">
                <motion.button
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white bg-opacity-20 flex items-center justify-center text-white hover:bg-opacity-30 z-50"
                  onClick={closeModal}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <FaTimes />
                </motion.button>
                
                <MatchDetails match={selectedMatch} />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default HomePage;
