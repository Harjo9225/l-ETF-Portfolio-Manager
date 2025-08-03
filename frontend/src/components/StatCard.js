import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';
import AnimatedCard from './AnimatedCard';

const StatCard = ({ 
  title, 
  value, 
  change, 
  changeType = 'positive', 
  icon: Icon,
  gradient = false,
  delay = 0,
  currency = '€'
}) => {
  const formatValue = (val) => {
    if (typeof val === 'number') {
      return val.toLocaleString('it-IT', { 
        minimumFractionDigits: 2, 
        maximumFractionDigits: 2 
      });
    }
    return val;
  };

  const formatChange = (changeVal) => {
    if (typeof changeVal === 'number') {
      const sign = changeVal >= 0 ? '+' : '';
      return `${sign}${formatValue(changeVal)}`;
    }
    return changeVal;
  };

  const changeColor = changeType === 'positive' ? 'text-green-600' : 'text-red-600';
  const TrendIcon = changeType === 'positive' ? TrendingUp : TrendingDown;

  return (
    <AnimatedCard 
      delay={delay} 
      className={`${gradient ? 'bg-gradient-to-br from-blue-600 to-purple-600 text-white' : ''}`}
    >
      <div className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: delay + 0.2 }}
              className={`text-sm font-medium ${gradient ? 'text-blue-100' : 'text-slate-600 dark:text-slate-400'}`}
            >
              {title}
            </motion.p>
            
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ 
                delay: delay + 0.3,
                type: "spring",
                stiffness: 200
              }}
              className="mt-2"
            >
              <p className={`text-2xl font-bold ${gradient ? 'text-white' : 'text-slate-900 dark:text-white'}`}>
                {currency && typeof value === 'number' ? currency : ''}{formatValue(value)}
              </p>
              
              {change !== undefined && (
                <motion.div
                  initial={{ x: -10, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: delay + 0.4 }}
                  className="flex items-center gap-1 mt-1"
                >
                  <TrendIcon className={`h-4 w-4 ${gradient ? 'text-white' : changeColor}`} />
                  <span className={`text-sm font-medium ${gradient ? 'text-blue-100' : changeColor}`}>
                    {formatChange(change)}
                    {typeof change === 'number' && '%'}
                  </span>
                </motion.div>
              )}
            </motion.div>
          </div>
          
          {Icon && (
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ 
                delay: delay + 0.5,
                type: "spring",
                stiffness: 200
              }}
              className={`p-3 rounded-full ${
                gradient 
                  ? 'bg-white/20' 
                  : 'bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/30 dark:to-purple-900/30'
              }`}
            >
              <Icon className={`h-6 w-6 ${gradient ? 'text-white' : 'text-blue-600 dark:text-blue-400'}`} />
            </motion.div>
          )}
        </div>
      </div>
    </AnimatedCard>
  );
};

export default StatCard;