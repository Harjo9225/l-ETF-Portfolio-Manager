import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

const AnimatedCard = ({ 
  children, 
  className = "", 
  delay = 0, 
  direction = "up",
  hover = true,
  ...props 
}) => {
  const getInitialVariant = () => {
    switch (direction) {
      case 'left': return { opacity: 0, x: -50 };
      case 'right': return { opacity: 0, x: 50 };
      case 'down': return { opacity: 0, y: 50 };
      default: return { opacity: 0, y: 20 };
    }
  };

  const cardVariants = {
    hidden: getInitialVariant(),
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration: 0.6,
        delay: delay,
        type: "spring",
        stiffness: 100
      }
    }
  };

  const hoverVariants = hover ? {
    scale: 1.02,
    y: -2,
    transition: {
      duration: 0.2,
      type: "spring",
      stiffness: 400
    }
  } : {};

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      whileHover={hoverVariants}
      variants={cardVariants}
      className={className}
    >
      <Card 
        className="h-full transition-all duration-300 hover:shadow-xl border-0 shadow-lg bg-gradient-to-br from-white to-slate-50 dark:from-slate-800 dark:to-slate-900"
        {...props}
      >
        {children}
      </Card>
    </motion.div>
  );
};

const AnimatedCardHeader = ({ children, className = "", icon, gradient = false, ...props }) => {
  return (
    <CardHeader className={`${className} ${gradient ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-t-lg' : ''}`} {...props}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="flex items-center gap-3"
      >
        {icon && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: "spring" }}
            className={`p-2 rounded-lg ${gradient ? 'bg-white/20' : 'bg-blue-100 dark:bg-blue-900'}`}
          >
            {React.cloneElement(icon, { 
              className: `h-5 w-5 ${gradient ? 'text-white' : 'text-blue-600 dark:text-blue-400'}` 
            })}
          </motion.div>
        )}
        <div>
          {children}
        </div>
      </motion.div>
    </CardHeader>
  );
};

const AnimatedCardContent = ({ children, className = "", ...props }) => {
  return (
    <CardContent className={className} {...props}>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
      >
        {children}
      </motion.div>
    </CardContent>
  );
};

export { AnimatedCard, AnimatedCardHeader, AnimatedCardContent };
export default AnimatedCard;