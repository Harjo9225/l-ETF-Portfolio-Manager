import React from 'react';
import { Outlet } from 'react-router-dom';
import BottomNavigation from './BottomNavigation';
import Header from './Header';
import Toast from './Toast';
import OfflineIndicator from './OfflineIndicator';

const Layout = () => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      <OfflineIndicator />
      <Header />
      <main className="pb-20 px-4 pt-4">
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