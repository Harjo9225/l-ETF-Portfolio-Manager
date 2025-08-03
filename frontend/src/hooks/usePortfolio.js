import React, { useState, useEffect, createContext, useContext } from 'react';
import { useAuth } from './useAuth';

const PortfolioContext = createContext();

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within PortfolioProvider');
  }
  return context;
};

export const PortfolioProvider = ({ children }) => {
  const { user } = useAuth();
  const [portfolio, setPortfolio] = useState([]);

  // Load portfolio when user changes
  useEffect(() => {
    if (user) {
      loadPortfolio();
    } else {
      setPortfolio([]);
    }
  }, [user]);

  const getStorageKey = () => `etf-portfolio-${user?.id || 'default'}`;

  const loadPortfolio = () => {
    try {
      const savedPortfolio = localStorage.getItem(getStorageKey());
      if (savedPortfolio) {
        setPortfolio(JSON.parse(savedPortfolio));
      }
    } catch (error) {
      console.error('Error loading portfolio:', error);
      setPortfolio([]);
    }
  };

  const savePortfolio = (newPortfolio) => {
    try {
      localStorage.setItem(getStorageKey(), JSON.stringify(newPortfolio));
      setPortfolio(newPortfolio);
    } catch (error) {
      console.error('Error saving portfolio:', error);
    }
  };

  const addToPortfolio = (item) => {
    const newItem = {
      ...item,
      id: Date.now().toString(),
      addedAt: new Date().toISOString()
    };
    const newPortfolio = [...portfolio, newItem];
    savePortfolio(newPortfolio);
  };

  const updatePortfolioItem = (id, updatedItem) => {
    const newPortfolio = portfolio.map(item => 
      item.id === id ? { ...item, ...updatedItem, updatedAt: new Date().toISOString() } : item
    );
    savePortfolio(newPortfolio);
  };

  const removeFromPortfolio = (id) => {
    const newPortfolio = portfolio.filter(item => item.id !== id);
    savePortfolio(newPortfolio);
  };

  const clearPortfolio = () => {
    localStorage.removeItem(getStorageKey());
    setPortfolio([]);
  };

  const exportPortfolio = () => {
    const exportData = {
      portfolio,
      user: user?.username,
      exportDate: new Date().toISOString(),
      version: '1.0.0'
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `etf-portfolio-${user?.username || 'export'}-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const importPortfolio = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        if (data.portfolio && Array.isArray(data.portfolio)) {
          // Merge with existing portfolio or replace
          if (window.confirm('Vuoi sostituire il portafoglio corrente o aggiungere i nuovi elementi?')) {
            // Replace
            savePortfolio(data.portfolio);
          } else {
            // Merge
            const mergedPortfolio = [...portfolio];
            data.portfolio.forEach(importedItem => {
              // Check if item already exists
              const existingIndex = mergedPortfolio.findIndex(item => 
                item.symbol === importedItem.symbol && 
                item.purchaseDate === importedItem.purchaseDate
              );
              
              if (existingIndex === -1) {
                // Add new item with new ID
                mergedPortfolio.push({
                  ...importedItem,
                  id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
                  importedAt: new Date().toISOString()
                });
              }
            });
            savePortfolio(mergedPortfolio);
          }
        } else {
          throw new Error('Invalid portfolio format');
        }
      } catch (error) {
        console.error('Error importing portfolio:', error);
        throw error;
      }
    };
    reader.readAsText(file);
  };

  const getPortfolioStats = () => {
    if (portfolio.length === 0) {
      return {
        totalValue: 0,
        totalCost: 0,
        totalGainLoss: 0,
        totalGainLossPercentage: 0,
        bestPerformer: null,
        worstPerformer: null
      };
    }

    const totalValue = portfolio.reduce((sum, item) => sum + (item.quantity * item.currentPrice), 0);
    const totalCost = portfolio.reduce((sum, item) => sum + (item.quantity * item.purchasePrice), 0);
    const totalGainLoss = totalValue - totalCost;
    const totalGainLossPercentage = totalCost > 0 ? (totalGainLoss / totalCost) * 100 : 0;

    // Find best and worst performers
    const performersWithGainLoss = portfolio.map(item => {
      const gainLoss = (item.currentPrice - item.purchasePrice) * item.quantity;
      const gainLossPercentage = ((item.currentPrice - item.purchasePrice) / item.purchasePrice) * 100;
      return {
        ...item,
        gainLoss,
        gainLossPercentage
      };
    });

    const bestPerformer = performersWithGainLoss.reduce((best, current) => 
      current.gainLossPercentage > best.gainLossPercentage ? current : best
    );

    const worstPerformer = performersWithGainLoss.reduce((worst, current) => 
      current.gainLossPercentage < worst.gainLossPercentage ? current : worst
    );

    return {
      totalValue,
      totalCost,
      totalGainLoss,
      totalGainLossPercentage,
      bestPerformer,
      worstPerformer
    };
  };

  const value = {
    portfolio,
    addToPortfolio,
    updatePortfolioItem,
    removeFromPortfolio,
    clearPortfolio,
    exportPortfolio,
    importPortfolio,
    getPortfolioStats,
    loadPortfolio
  };

  return (
    <PortfolioContext.Provider value={value}>
      {children}
    </PortfolioContext.Provider>
  );
};