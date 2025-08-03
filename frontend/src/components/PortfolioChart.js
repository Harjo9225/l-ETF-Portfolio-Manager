import React from 'react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { motion } from 'framer-motion';

const COLORS = ['#3B82F6', '#10B981', '#8B5CF6', '#F59E0B', '#EF4444', '#06B6D4', '#84CC16', '#F97316'];

const PortfolioChart = ({ portfolio, type = 'allocation' }) => {
  // Prepare data for different chart types
  const prepareAllocationData = () => {
    const categoryTotals = {};
    portfolio.forEach(item => {
      const value = item.quantity * item.currentPrice;
      categoryTotals[item.category] = (categoryTotals[item.category] || 0) + value;
    });
    
    return Object.entries(categoryTotals).map(([category, value], index) => ({
      name: category.charAt(0).toUpperCase() + category.slice(1),
      value: parseFloat(value.toFixed(2)),
      color: COLORS[index % COLORS.length]
    }));
  };

  const preparePerformanceData = () => {
    return portfolio.map(item => {
      const gainLoss = (item.currentPrice - item.purchasePrice) * item.quantity;
      const gainLossPercentage = ((item.currentPrice - item.purchasePrice) / item.purchasePrice) * 100;
      
      return {
        name: item.symbol,
        gainLoss: parseFloat(gainLoss.toFixed(2)),
        percentage: parseFloat(gainLossPercentage.toFixed(2)),
        value: item.quantity * item.currentPrice
      };
    });
  };

  const prepareTimeSeriesData = () => {
    // Mock time series data for demonstration
    const months = ['Gen', 'Feb', 'Mar', 'Apr', 'Mag', 'Giu'];
    return months.map((month, index) => {
      const totalValue = portfolio.reduce((sum, item) => sum + (item.quantity * item.currentPrice), 0);
      const variance = Math.random() * 0.1 - 0.05; // ±5% random variance
      
      return {
        month,
        value: parseFloat((totalValue * (1 + variance * index * 0.1)).toFixed(2))
      };
    });
  };

  const renderAllocationChart = () => {
    const data = prepareAllocationData();
    
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, type: "spring" }}
        className="h-80"
      >
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={120}
              paddingAngle={2}
              dataKey="value"
              animationBegin={0}
              animationDuration={1000}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip 
              formatter={(value) => [`€${value}`, 'Valore']}
              contentStyle={{
                backgroundColor: 'var(--card-bg)',
                border: '1px solid var(--border)',
                borderRadius: '12px',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
              }}
            />
          </PieChart>
        </ResponsiveContainer>
        
        {/* Legend */}
        <div className="flex flex-wrap justify-center gap-4 mt-4">
          {data.map((entry, index) => (
            <motion.div 
              key={entry.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-2"
            >
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: entry.color }}
              ></div>
              <span className="text-sm text-slate-600 dark:text-slate-400">
                {entry.name}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    );
  };

  const renderPerformanceChart = () => {
    const data = preparePerformanceData();
    
    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="h-80"
      >
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
            <XAxis 
              dataKey="name" 
              tick={{ fontSize: 12 }}
              axisLine={false}
            />
            <YAxis 
              tick={{ fontSize: 12 }}
              axisLine={false}
            />
            <Tooltip 
              formatter={(value, name) => [
                name === 'percentage' ? `${value}%` : `€${value}`,
                name === 'percentage' ? 'Rendimento' : 'Guadagno/Perdita'
              ]}
              contentStyle={{
                backgroundColor: 'var(--card-bg)',
                border: '1px solid var(--border)',
                borderRadius: '12px',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
              }}
            />
            <Bar 
              dataKey="gainLoss" 
              fill="#3B82F6"
              radius={[4, 4, 0, 0]}
              animationDuration={1000}
            >
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.gainLoss >= 0 ? '#10B981' : '#EF4444'}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </motion.div>
    );
  };

  const renderTimeSeriesChart = () => {
    const data = prepareTimeSeriesData();
    
    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="h-80"
      >
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
            <XAxis 
              dataKey="month" 
              tick={{ fontSize: 12 }}
              axisLine={false}
            />
            <YAxis 
              tick={{ fontSize: 12 }}
              axisLine={false}
              domain={['auto', 'auto']}
            />
            <Tooltip 
              formatter={(value) => [`€${value}`, 'Valore Portafoglio']}
              contentStyle={{
                backgroundColor: 'var(--card-bg)',
                border: '1px solid var(--border)',
                borderRadius: '12px',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
              }}
            />
            <Line 
              type="monotone" 
              dataKey="value" 
              stroke="#3B82F6" 
              strokeWidth={3}
              dot={{ fill: '#3B82F6', strokeWidth: 2, r: 6 }}
              activeDot={{ r: 8, stroke: '#3B82F6', strokeWidth: 2 }}
              animationDuration={1500}
            />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>
    );
  };

  if (portfolio.length === 0) {
    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="h-80 flex items-center justify-center text-slate-500 dark:text-slate-400"
      >
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
            </svg>
          </div>
          <p>Nessun dato disponibile per il grafico</p>
          <p className="text-sm mt-1">Aggiungi degli ETF al tuo portafoglio</p>
        </div>
      </motion.div>
    );
  }

  switch (type) {
    case 'allocation':
      return renderAllocationChart();
    case 'performance':
      return renderPerformanceChart();  
    case 'timeline':
      return renderTimeSeriesChart();
    default:
      return renderAllocationChart();
  }
};

export default PortfolioChart;