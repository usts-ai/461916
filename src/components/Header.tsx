import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBell, FaSearch, FaUserCircle, FaBars, FaTimes, FaStar, FaFutbol } from 'react-icons/fa';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleNotification = () => {
    setIsNotificationOpen(!isNotificationOpen);
  };

  return (
    <motion.header 
      className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-[#002366] shadow-lg' : 'bg-[#003399]'}`}
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          <motion.div 
            className="flex items-center space-x-2"
            whileHover={{ scale: 1.05 }}
          >
            <FaFutbol className="text-3xl text-white" />
            <span className="text-white font-bold text-xl md:text-2xl">FootScore</span>
          </motion.div>

          {/* Menu de navigation - visible sur desktop */}
          <div className="hidden md:flex space-x-6">
            <NavItem title="Accueil" isActive={true} />
            <NavItem title="En Direct" isActive={false} />
            <NavItem title="Calendrier" isActive={false} />
            <NavItem title="Équipes" isActive={false} />
            <NavItem title="Favoris" isActive={false} />
          </div>

          {/* Icônes droite */}
          <div className="flex items-center space-x-4">
            <motion.div 
              className="relative cursor-pointer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleNotification}
            >
              <FaBell className="text-white text-xl" />
              <span className="absolute -top-1 -right-1 bg-red-500 rounded-full w-4 h-4 flex items-center justify-center text-xs text-white">2</span>
              
              <AnimatePresence>
                {isNotificationOpen && (
                  <motion.div 
                    className="absolute top-10 right-0 bg-white rounded-lg shadow-xl w-72 p-3"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.2 }}
                  >
                    <h3 className="font-bold text-gray-800 border-b pb-2 mb-2">Notifications</h3>
                    <div className="space-y-2">
                      <div className="flex items-start space-x-2 p-2 bg-blue-50 rounded hover:bg-blue-100 transition-all">
                        <FaStar className="text-yellow-500 mt-1 flex-shrink-0" />
                        <div>
                          <p className="text-sm font-medium">But! PSG 2-1 OM</p>
                          <p className="text-xs text-gray-500">Il y a 7 minutes</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-2 p-2 hover:bg-blue-50 rounded transition-all">
                        <FaStar className="text-yellow-500 mt-1 flex-shrink-0" />
                        <div>
                          <p className="text-sm font-medium">Match terminé: Real Madrid 3-2 Barcelone</p>
                          <p className="text-xs text-gray-500">Il y a 30 minutes</p>
                        </div>
                      </div>
                    </div>
                    <div className="mt-2 text-center">
                      <button className="text-sm text-blue-600 hover:text-blue-800">
                        Voir toutes les notifications
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
            
            <motion.div 
              className="cursor-pointer hidden md:block"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaSearch className="text-white text-xl" />
            </motion.div>
            
            <motion.div 
              className="cursor-pointer hidden md:block"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaUserCircle className="text-white text-xl" />
            </motion.div>
            
            <motion.div 
              className="md:hidden cursor-pointer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleMenu}
            >
              {isMenuOpen ? (
                <FaTimes className="text-white text-2xl" />
              ) : (
                <FaBars className="text-white text-2xl" />
              )}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Menu mobile */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="md:hidden bg-[#00204e] shadow-lg"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="container mx-auto px-4 py-3 space-y-3">
              <MobileNavItem title="Accueil" isActive={true} />
              <MobileNavItem title="En Direct" isActive={false} />
              <MobileNavItem title="Calendrier" isActive={false} />
              <MobileNavItem title="Équipes" isActive={false} />
              <MobileNavItem title="Favoris" isActive={false} />
              
              <div className="flex items-center justify-between py-2 border-t border-blue-800">
                <div className="flex items-center space-x-2">
                  <FaSearch className="text-gray-400" />
                  <span className="text-gray-400 text-sm">Rechercher</span>
                </div>
                <div className="flex items-center space-x-2">
                  <FaUserCircle className="text-gray-400" />
                  <span className="text-gray-400 text-sm">Mon Compte</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

const NavItem: React.FC<{ title: string; isActive: boolean }> = ({ title, isActive }) => (
  <motion.a
    href="#"
    className={`text-white font-medium ${isActive ? 'border-b-2 border-white' : ''}`}
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
  >
    {title}
  </motion.a>
);

const MobileNavItem: React.FC<{ title: string; isActive: boolean }> = ({ title, isActive }) => (
  <motion.a
    href="#"
    className={`block py-2 px-2 text-white font-medium ${isActive ? 'bg-blue-800 rounded' : ''}`}
    whileHover={{ scale: 1.02, backgroundColor: '#00307a' }}
    whileTap={{ scale: 0.98 }}
  >
    {title}
  </motion.a>
);

export default Header;
