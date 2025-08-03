import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import { Search, Wallet, Info, Settings, TrendingUp } from 'lucide-react';

const BottomNavigation = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { path: '/search', icon: Search, label: 'Cerca', id: 'search', color: 'from-blue-500 to-purple-500' },
    { path: '/portfolio', icon: Wallet, label: 'Portafoglio', id: 'portfolio', color: 'from-green-500 to-blue-500' },
    { path: '/settings', icon: Settings, label: 'Impostazioni', id: 'settings', color: 'from-purple-500 to-pink-500' },
    { path: '/info', icon: Info, label: 'Info', id: 'info', color: 'from-orange-500 to-red-500' }
  ];

  return (
    <motion.nav 
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, type: "spring" }}
      className="fixed bottom-0 left-0 right-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border-t border-slate-200 dark:border-slate-700 z-50"
    >
      <div className="flex justify-around py-2 px-4">
        {navItems.map(({ path, icon: Icon, label, id, color }, index) => {
          const isActive = location.pathname === path;
          
          return (
            <motion.button
              key={id}
              onClick={() => navigate(path)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative flex flex-col items-center py-2 px-4 rounded-2xl transition-all duration-300 min-w-[60px]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              {/* Active background */}
              <AnimatePresence>
                {isActive && (
                  <motion.div
                    layoutId="activeBackground"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.3, type: "spring" }}
                    className={`absolute inset-0 bg-gradient-to-r ${color} opacity-20 dark:opacity-30 rounded-2xl`}
                  />
                )}
              </AnimatePresence>

              {/* Icon container */}
              <motion.div
                className={`relative mb-1 p-2 rounded-xl transition-all duration-300 ${
                  isActive 
                    ? `bg-gradient-to-r ${color} shadow-lg` 
                    : 'bg-transparent'
                }`}
                animate={{
                  rotateY: isActive ? [0, 360] : 0,
                }}
                transition={{ 
                  duration: isActive ? 0.6 : 0,
                  type: "spring"
                }}
              >
                <Icon className={`h-6 w-6 transition-colors duration-300 ${
                  isActive 
                    ? 'text-white' 
                    : 'text-slate-600 dark:text-slate-400'
                }`} />
                
                {/* Notification dot for active state */}
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full shadow-sm"
                    >
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className={`w-full h-full bg-gradient-to-r ${color} rounded-full`}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Label */}
              <motion.span 
                className={`text-xs font-medium transition-all duration-300 ${
                  isActive 
                    ? 'text-slate-900 dark:text-white font-semibold' 
                    : 'text-slate-600 dark:text-slate-400'
                }`}
                animate={{
                  scale: isActive ? 1.05 : 1,
                }}
              >
                {label}
              </motion.span>

              {/* Bottom indicator */}
              <AnimatePresence>
                {isActive && (
                  <motion.div
                    initial={{ scaleX: 0, opacity: 0 }}
                    animate={{ scaleX: 1, opacity: 1 }}
                    exit={{ scaleX: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className={`absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-8 h-1 bg-gradient-to-r ${color} rounded-full`}
                  />
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </div>
    </motion.nav>
  );
};

export default BottomNavigation;