import React from 'react';
import { motion } from 'framer-motion';
import { FaFutbol, FaBell, FaStar, FaChartBar } from 'react-icons/fa';

const Hero: React.FC = () => {
  const heroFeatures = [
    {
      icon: <FaFutbol />,
      title: 'Scores en Direct',
      description: 'Suivez tous les matchs de football en temps réel avec des mises à jour instantanées'
    },
    {
      icon: <FaBell />,
      title: 'Notifications',
      description: 'Recevez des alertes pour les buts, cartons et autres événements importants'
    },
    {
      icon: <FaStar />,
      title: 'Favoris',
      description: 'Marquez vos équipes préférées pour un accès plus rapide à leurs matchs'
    },
    {
      icon: <FaChartBar />,
      title: 'Comparaison de Cotes',
      description: 'Comparez les meilleures cotes des bookmakers pour maximiser vos chances'
    }
  ];

  return (
    <motion.div 
      className="relative bg-gradient-to-r from-[#00204e] to-[#003399] text-white overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      {/* Particules d'arrière-plan animées */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 20 }).map((_, index) => (
          <motion.div
            key={index}
            className="absolute w-2 h-2 rounded-full bg-white bg-opacity-20"
            initial={{
              x: Math.random() * 100 + '%',
              y: Math.random() * 100 + '%',
              opacity: Math.random() * 0.5 + 0.3
            }}
            animate={{
              x: [
                Math.random() * 100 + '%',
                Math.random() * 100 + '%',
                Math.random() * 100 + '%'
              ],
              y: [
                Math.random() * 100 + '%',
                Math.random() * 100 + '%',
                Math.random() * 100 + '%'
              ]
            }}
            transition={{
              duration: 10 + Math.random() * 20,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        ))}
      </div>
      
      {/* Contenu principal */}
      <div className="container mx-auto px-4 py-12 md:py-24 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <motion.div 
            className="md:w-1/2 mb-10 md:mb-0 text-center md:text-left"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Restez connecté aux <span className="text-yellow-400">matchs de football</span> en temps réel
            </h1>
            <p className="text-lg md:text-xl text-blue-100 mb-8">
              Suivez les scores en direct, recevez des notifications pour vos équipes préférées et comparez les cotes des bookmakers pour ne rien manquer du monde du football.
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              <motion.button 
                className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold py-3 px-6 rounded-full shadow-lg transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Commencer
              </motion.button>
              <motion.button 
                className="bg-transparent hover:bg-white hover:bg-opacity-10 border-2 border-white text-white font-bold py-3 px-6 rounded-full shadow-lg transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                En savoir plus
              </motion.button>
            </div>
          </motion.div>
          
          <motion.div 
            className="md:w-1/2"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <div className="relative">
              <div className="relative z-10 bg-white bg-opacity-10 backdrop-filter backdrop-blur-lg p-6 rounded-2xl shadow-2xl border border-white border-opacity-20 max-w-lg mx-auto transform rotate-3">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                    <span className="font-bold">LIVE</span>
                  </div>
                  <span className="text-sm">67'</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                      <img 
                        src="https://images.pexels.com/photos/140851/pexels-photo-140851.jpeg?auto=compress&cs=tinysrgb&w=150" 
                        alt="PSG" 
                        className="w-8 h-8 object-contain"
                      />
                    </div>
                    <span className="font-bold">PSG</span>
                  </div>
                  <div className="text-center px-4">
                    <div className="text-2xl font-bold">2 - 1</div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="font-bold">OM</span>
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                      <img 
                        src="https://images.pexels.com/photos/46798/the-ball-stadion-football-the-pitch-46798.jpeg?auto=compress&cs=tinysrgb&w=150" 
                        alt="OM" 
                        className="w-8 h-8 object-contain"
                      />
                    </div>
                  </div>
                </div>
                <div className="mt-4 space-y-2">
                  <div className="flex items-center space-x-2 text-sm">
                    <FaFutbol className="text-green-400" />
                    <span className="font-medium">23' - Mbappé (Dembélé)</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <FaFutbol className="text-green-400" />
                    <span className="font-medium">41' - Aubameyang</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <FaFutbol className="text-green-400" />
                    <span className="font-medium">60' - Ramos</span>
                  </div>
                </div>
              </div>
              
              <motion.div 
                className="absolute -bottom-4 -right-4 bg-white bg-opacity-10 backdrop-filter backdrop-blur-lg p-4 rounded-xl shadow-lg border border-white border-opacity-20 max-w-xs transform -rotate-2 hidden sm:block"
                animate={{ 
                  y: [0, -5, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
              >
                <div className="flex items-center space-x-2 mb-2">
                  <FaBell className="text-yellow-400" />
                  <span className="font-medium">Notifications</span>
                </div>
                <p className="text-sm text-blue-100">Recevez des alertes en temps réel pour tous les événements importants</p>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Caractéristiques */}
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
        >
          {heroFeatures.map((feature, index) => (
            <motion.div
              key={index}
              className="bg-white bg-opacity-10 backdrop-filter backdrop-blur-sm rounded-xl p-6 border border-white border-opacity-20"
              whileHover={{ y: -5, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.2)' }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="text-yellow-400 text-3xl mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-blue-100">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Hero;
