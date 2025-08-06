import React from 'react';
import { motion } from 'framer-motion';
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube, FaFutbol, FaEnvelope } from 'react-icons/fa';

const Footer: React.FC = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  const staggerChildren = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <footer className="bg-[#00204e] text-white pt-12 pb-6">
      <div className="container mx-auto px-4">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerChildren}
        >
          <motion.div variants={fadeInUp}>
            <div className="flex items-center mb-4 space-x-2">
              <FaFutbol className="text-3xl" />
              <h3 className="text-xl font-bold">FootScore</h3>
            </div>
            <p className="text-gray-300 mb-4">
              Le meilleur site pour suivre tous les résultats de football en temps réel. 
              Scores, statistiques et cotes des bookmakers.
            </p>
            <motion.div 
              className="flex space-x-4"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerChildren}
            >
              {[FaFacebook, FaTwitter, FaInstagram, FaYoutube].map((Icon, index) => (
                <motion.a 
                  key={index}
                  href="#" 
                  className="text-gray-400 hover:text-white transition-colors"
                  whileHover={{ scale: 1.2, color: '#fff' }}
                  variants={fadeInUp}
                >
                  <Icon size={24} />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
          
          <motion.div variants={fadeInUp}>
            <h3 className="text-lg font-bold mb-4">Liens Rapides</h3>
            <ul className="space-y-2">
              {['Accueil', 'En Direct', 'Calendrier', 'Équipes', 'Favoris'].map((item, index) => (
                <motion.li key={index}
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <a href="#" className="text-gray-300 hover:text-white transition-colors">{item}</a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div variants={fadeInUp}>
            <h3 className="text-lg font-bold mb-4">Championnats Populaires</h3>
            <ul className="space-y-2">
              {['Ligue 1', 'Premier League', 'La Liga', 'Serie A', 'Bundesliga'].map((item, index) => (
                <motion.li key={index}
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <a href="#" className="text-gray-300 hover:text-white transition-colors">{item}</a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div variants={fadeInUp}>
            <h3 className="text-lg font-bold mb-4">Contactez-nous</h3>
            <form className="space-y-3">
              <div>
                <input 
                  type="email" 
                  placeholder="Votre email" 
                  className="w-full p-2 rounded bg-[#003366] border border-[#004080] text-white outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <textarea 
                  placeholder="Votre message" 
                  rows={3}
                  className="w-full p-2 rounded bg-[#003366] border border-[#004080] text-white outline-none focus:ring-2 focus:ring-blue-500"
                ></textarea>
              </div>
              <motion.button 
                type="button"
                className="bg-blue-600 hover:bg-blue-700 transition-colors px-4 py-2 rounded flex items-center space-x-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <FaEnvelope />
                <span>Envoyer</span>
              </motion.button>
            </form>
          </motion.div>
        </motion.div>
        
        <motion.div 
          className="border-t border-gray-800 pt-6 flex flex-col md:flex-row justify-between items-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
        >
          <p className="text-sm text-gray-400 mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} FootScore. Tous droits réservés.
          </p>
          <div className="flex flex-wrap gap-4 text-sm text-gray-400">
            <a href="#" className="hover:text-white transition-colors">Confidentialité</a>
            <a href="#" className="hover:text-white transition-colors">CGU</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
            <a href="#" className="hover:text-white transition-colors">À propos</a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
