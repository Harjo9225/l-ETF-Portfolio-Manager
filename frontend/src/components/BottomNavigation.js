import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Search, Wallet, Info, Settings } from 'lucide-react';

const BottomNavigation = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { path: '/search', icon: Search, label: 'Cerca', id: 'search' },
    { path: '/portfolio', icon: Wallet, label: 'Portafoglio', id: 'portfolio' },
    { path: '/settings', icon: Settings, label: 'Impostazioni', id: 'settings' },
    { path: '/info', icon: Info, label: 'Info', id: 'info' }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border-t border-slate-200 dark:border-slate-700 z-50">
      <div className="flex justify-around py-2">
        {navItems.map(({ path, icon: Icon, label, id }) => {
          const isActive = location.pathname === path;
          
          return (
            <button
              key={id}
              onClick={() => navigate(path)}
              className={`flex flex-col items-center py-2 px-4 rounded-2xl transition-all duration-200 ${
                isActive 
                  ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20' 
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <Icon className="h-6 w-6 mb-1" />
              <span className="text-xs font-medium">{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNavigation;