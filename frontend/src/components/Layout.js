import React from 'react';
import { Outlet } from 'react-router-dom';
import BottomNavigation from './BottomNavigation';
import Header from './Header';
import Toast from './Toast';
import OfflineIndicator from './OfflineIndicator';

const Layout = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/30 dark:from-slate-900 dark:via-blue-900/20 dark:to-purple-900/20 transition-all duration-300">
      {/* Subtle background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/10 to-purple-400/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-purple-400/10 to-blue-400/10 rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-1/4 w-60 h-60 bg-gradient-to-br from-green-400/5 to-teal-400/5 rounded-full blur-2xl" />
      </div>

      <OfflineIndicator />
      <Header />
      
      <main className="pb-20 px-4 pt-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <Outlet />
        </div>
      </main>
      
      <BottomNavigation />
      <Toast />
    </div>
  );
};

export default Layout;