import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Search, Wallet, Info, Settings } from 'lucide-react';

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
    <nav className="fixed bottom-0 left-0 right-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border-t border-slate-200 dark:border-slate-700 z-50">
      <div className="flex justify-around py-2 px-4">
        {navItems.map(({ path, icon: Icon, label, id, color }) => {
          const isActive = location.pathname === path;
          
          return (
            <button
              key={id}
              onClick={() => navigate(path)}
              className={`relative flex flex-col items-center py-2 px-4 rounded-2xl transition-all duration-300 min-w-[60px] ${
                isActive 
                  ? `bg-gradient-to-r ${color} bg-opacity-20 text-slate-900 dark:text-white` 
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <div className={`relative mb-1 p-2 rounded-xl transition-all duration-300 ${
                isActive 
                  ? `bg-gradient-to-r ${color} shadow-lg` 
                  : 'bg-transparent'
              }`}>
                <Icon className={`h-6 w-6 transition-colors duration-300 ${
                  isActive 
                    ? 'text-white' 
                    : 'text-slate-600 dark:text-slate-400'
                }`} />
                
                {isActive && (
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full shadow-sm">
                    <div className={`w-full h-full bg-gradient-to-r ${color} rounded-full`} />
                  </div>
                )}
              </div>

              <span className={`text-xs font-medium transition-all duration-300 ${
                isActive 
                  ? 'text-slate-900 dark:text-white font-semibold' 
                  : 'text-slate-600 dark:text-slate-400'
              }`}>
                {label}
              </span>

              {isActive && (
                <div className={`absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-8 h-1 bg-gradient-to-r ${color} rounded-full`} />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNavigation;