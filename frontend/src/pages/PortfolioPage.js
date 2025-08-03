import React, { useState } from 'react';
import { Wallet, Plus, Edit3, Trash2, Download, Upload, TrendingUp, TrendingDown, PieChart, BarChart3, LineChart, Target, DollarSign } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { usePortfolio } from '../hooks/usePortfolio';
import { useToast } from '../hooks/use-toast';
import { mockCategories } from '../components/mock';
import PortfolioChart from '../components/PortfolioChart';
import AnimatedCard, { AnimatedCardHeader, AnimatedCardContent } from '../components/AnimatedCard';
import StatCard from '../components/StatCard';
import FloatingActionButton from '../components/FloatingActionButton';
import LoadingSpinner from '../components/LoadingSpinner';

const PortfolioPage = () => {
  const { portfolio, addToPortfolio, updatePortfolioItem, removeFromPortfolio, exportPortfolio, importPortfolio } = usePortfolio();
  const { toast } = useToast();
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [activeChartType, setActiveChartType] = useState('allocation');
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    symbol: '',
    name: '',
    category: '',
    quantity: '',
    purchasePrice: '',
    purchaseDate: ''
  });

  const resetForm = () => {
    setFormData({
      symbol: '',
      name: '',
      category: '',
      quantity: '',
      purchasePrice: '',
      purchaseDate: ''
    });
    setEditingItem(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 800)); // Simulate API call
    
    const portfolioItem = {
      ...formData,
      quantity: parseFloat(formData.quantity),
      purchasePrice: parseFloat(formData.purchasePrice),
      currentPrice: parseFloat(formData.purchasePrice), // Mock current price
      etfId: Date.now().toString()
    };

    if (editingItem) {
      updatePortfolioItem(editingItem.id, portfolioItem);
      toast({
        title: "ETF aggiornato",
        description: `${formData.symbol} è stato aggiornato nel portafoglio`,
      });
    } else {
      addToPortfolio(portfolioItem);
      toast({
        title: "ETF aggiunto",
        description: `${formData.symbol} è stato aggiunto al portafoglio`,
      });
    }

    resetForm();
    setIsAddDialogOpen(false);
    setIsLoading(false);
  };

  const handleEdit = (item) => {
    setFormData({
      symbol: item.symbol,
      name: item.name,
      category: item.category,
      quantity: item.quantity.toString(),
      purchasePrice: item.purchasePrice.toString(),
      purchaseDate: item.purchaseDate
    });
    setEditingItem(item);
    setIsAddDialogOpen(true);
  };

  const handleDelete = async (id, symbol) => {
    removeFromPortfolio(id);
    toast({
      title: "ETF rimosso",
      description: `${symbol} è stato rimosso dal portafoglio`,
    });
  };

  const handleExport = () => {
    exportPortfolio();
    toast({
      title: "Portfolio esportato",
      description: "I dati del portafoglio sono stati esportati con successo",
    });
  };

  const handleImport = (event) => {
    const file = event.target.files[0];
    if (file) {
      importPortfolio(file);
      toast({
        title: "Portfolio importato",
        description: "I dati del portafoglio sono stati importati con successo",
      });
    }
  };

  const getTotalValue = () => {
    return portfolio.reduce((total, item) => {
      return total + (item.quantity * item.currentPrice);
    }, 0);
  };

  const getTotalGainLoss = () => {
    return portfolio.reduce((total, item) => {
      const gainLoss = (item.currentPrice - item.purchasePrice) * item.quantity;
      return total + gainLoss;
    }, 0);
  };

  const getTotalGainLossPercentage = () => {
    const totalCost = portfolio.reduce((total, item) => total + (item.quantity * item.purchasePrice), 0);
    if (totalCost === 0) return 0;
    return (getTotalGainLoss() / totalCost) * 100;
  };

  const getCategoryColor = (category) => {
    const colors = {
      'azionario': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      'obbligazionario': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      'settoriale': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
      'emergenti': 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
      'sostenibile': 'bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-200'
    };
    return colors[category] || 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
  };

  const fabActions = [
    {
      id: 'add-etf',
      label: 'Aggiungi ETF',
      icon: <Plus className="h-5 w-5" />,
      onClick: () => {
        resetForm();
        setIsAddDialogOpen(true);
      },
      color: 'bg-blue-600 hover:bg-blue-700'
    },
    {
      id: 'export',
      label: 'Esporta',
      icon: <Download className="h-5 w-5" />,
      onClick: handleExport,
      color: 'bg-green-600 hover:bg-green-700'
    }
  ];

  return (
    <div className="space-y-6 pb-6">
      {/* Portfolio Stats */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-4"
      >
        <StatCard
          title="Valore Totale"
          value={getTotalValue()}
          icon={DollarSign}
          gradient={true}
          delay={0}
        />
        <StatCard
          title="Guadagno/Perdita"
          value={getTotalGainLoss()}
          change={getTotalGainLossPercentage()}
          changeType={getTotalGainLoss() >= 0 ? 'positive' : 'negative'}
          icon={getTotalGainLoss() >= 0 ? TrendingUp : TrendingDown}
          delay={0.1}
        />
        <StatCard
          title="Numero ETF"
          value={portfolio.length}
          icon={Target}
          currency=""
          delay={0.2}
        />
      </motion.div>

      {/* Chart Section */}
      <AnimatedCard delay={0.3}>
        <AnimatedCardHeader icon={<PieChart />}>
          <CardTitle>Analisi Portafoglio</CardTitle>
        </AnimatedCardHeader>
        <AnimatedCardContent>
          <Tabs value={activeChartType} onValueChange={setActiveChartType}>
            <TabsList className="grid w-full grid-cols-3 mb-6">
              <TabsTrigger value="allocation" className="flex items-center gap-2">
                <PieChart className="h-4 w-4" />
                Allocazione
              </TabsTrigger>
              <TabsTrigger value="performance" className="flex items-center gap-2">
                <BarChart3 className="h-4 w-4" />
                Performance
              </TabsTrigger>
              <TabsTrigger value="timeline" className="flex items-center gap-2">
                <LineChart className="h-4 w-4" />
                Andamento
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="allocation">
              <PortfolioChart portfolio={portfolio} type="allocation" />
            </TabsContent>
            <TabsContent value="performance">
              <PortfolioChart portfolio={portfolio} type="performance" />
            </TabsContent>
            <TabsContent value="timeline">
              <PortfolioChart portfolio={portfolio} type="timeline" />
            </TabsContent>
          </Tabs>
        </AnimatedCardContent>
      </AnimatedCard>

      {/* Portfolio Items */}
      <AnimatedCard delay={0.4}>
        <AnimatedCardHeader icon={<Wallet />}>
          <div className="flex items-center justify-between w-full">
            <CardTitle>Il tuo Portafoglio</CardTitle>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={handleExport}>
                <Download className="h-4 w-4 mr-2" />
                Esporta
              </Button>
              <Button variant="outline" size="sm" asChild>
                <label htmlFor="import-file" className="cursor-pointer">
                  <Upload className="h-4 w-4 mr-2" />
                  Importa
                </label>
              </Button>
              <input
                id="import-file"
                type="file"
                accept=".json"
                onChange={handleImport}
                className="hidden"
              />
            </div>
          </div>
        </AnimatedCardHeader>
        <AnimatedCardContent>
          <AnimatePresence mode="wait">
            {portfolio.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="text-center py-12"
              >
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 flex items-center justify-center">
                  <Wallet className="h-10 w-10 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                  Il tuo portafoglio è vuoto
                </h3>
                <p className="text-slate-600 dark:text-slate-400 mb-6">
                  Inizia aggiungendo il tuo primo ETF per tracciare i tuoi investimenti
                </p>
                <Button onClick={() => setIsAddDialogOpen(true)} size="lg">
                  <Plus className="h-5 w-5 mr-2" />
                  Aggiungi il primo ETF
                </Button>
              </motion.div>
            ) : (
              <div className="space-y-4">
                {portfolio.map((item, index) => {
                  const gainLoss = (item.currentPrice - item.purchasePrice) * item.quantity;
                  const gainLossPercentage = ((item.currentPrice - item.purchasePrice) / item.purchasePrice) * 100;
                  
                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ y: -2 }}
                      className="group"
                    >
                      <Card className="transition-all duration-300 hover:shadow-lg border-0 shadow-md bg-gradient-to-r from-white to-slate-50 dark:from-slate-800 dark:to-slate-900">
                        <CardContent className="p-6">
                          <div className="flex justify-between items-start mb-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <motion.h3 
                                  className="font-bold text-xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
                                  whileHover={{ scale: 1.05 }}
                                >
                                  {item.symbol}
                                </motion.h3>
                                <Badge className={getCategoryColor(item.category)}>
                                  {item.category}
                                </Badge>
                              </div>
                              <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">
                                {item.name}
                              </p>
                              <p className="text-xs text-slate-500 dark:text-slate-500">
                                Acquistato il {new Date(item.purchaseDate).toLocaleDateString('it-IT')}
                              </p>
                            </div>
                            <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                                <Button
                                  size="icon"
                                  variant="ghost"
                                  onClick={() => handleEdit(item)}
                                  className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                                >
                                  <Edit3 className="h-4 w-4" />
                                </Button>
                              </motion.div>
                              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                                <Button
                                  size="icon"
                                  variant="ghost"
                                  onClick={() => handleDelete(item.id, item.symbol)}
                                  className="text-red-600 hover:text-red-700 hover:bg-red-50"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </motion.div>
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-6 text-sm mb-4">
                            <div className="space-y-2">
                              <div className="flex justify-between">
                                <span className="text-slate-600 dark:text-slate-400">Quantità:</span>
                                <span className="font-medium">{item.quantity}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-slate-600 dark:text-slate-400">Prezzo acquisto:</span>
                                <span className="font-medium">€{item.purchasePrice.toFixed(2)}</span>
                              </div>
                            </div>
                            <div className="space-y-2">
                              <div className="flex justify-between">
                                <span className="text-slate-600 dark:text-slate-400">Prezzo attuale:</span>
                                <span className="font-medium">€{item.currentPrice.toFixed(2)}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-slate-600 dark:text-slate-400">Valore totale:</span>
                                <span className="font-semibold">€{(item.quantity * item.currentPrice).toFixed(2)}</span>
                              </div>
                            </div>
                          </div>
                          
                          <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-slate-600 dark:text-slate-400">
                                Guadagno/Perdita:
                              </span>
                              <motion.div 
                                className="flex items-center gap-2"
                                whileHover={{ scale: 1.05 }}
                              >
                                {gainLoss >= 0 ? (
                                  <TrendingUp className="h-4 w-4 text-green-600" />
                                ) : (
                                  <TrendingDown className="h-4 w-4 text-red-600" />
                                )}
                                <div className="text-right">
                                  <div className={`font-bold ${gainLoss >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                    {gainLoss >= 0 ? '+' : ''}€{gainLoss.toFixed(2)}
                                  </div>
                                  <div className={`text-xs ${gainLoss >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                    ({gainLoss >= 0 ? '+' : ''}{gainLossPercentage.toFixed(2)}%)
                                  </div>
                                </div>
                              </motion.div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </AnimatePresence>
        </AnimatedCardContent>
      </AnimatedCard>

      {/* Floating Action Button */}
      <FloatingActionButton actions={fabActions} />

      {/* Add/Edit ETF Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Plus className="h-5 w-5" />
              {editingItem ? 'Modifica ETF' : 'Aggiungi ETF'}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="symbol">Simbolo</Label>
                <Input
                  id="symbol"
                  value={formData.symbol}
                  onChange={(e) => setFormData({...formData, symbol: e.target.value.toUpperCase()})}
                  placeholder="Es: VWCE"
                  required
                />
              </div>
              <div>
                <Label htmlFor="category">Categoria</Label>
                <Select 
                  value={formData.category} 
                  onValueChange={(value) => setFormData({...formData, category: value})}
                  required
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Categoria" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockCategories.map(category => (
                      <SelectItem key={category.value} value={category.value}>
                        {category.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div>
              <Label htmlFor="name">Nome ETF</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                placeholder="Es: Vanguard FTSE All-World"
                required
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="quantity">Quantità</Label>
                <Input
                  id="quantity"
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.quantity}
                  onChange={(e) => setFormData({...formData, quantity: e.target.value})}
                  placeholder="10"
                  required
                />
              </div>
              <div>
                <Label htmlFor="purchasePrice">Prezzo (€)</Label>
                <Input
                  id="purchasePrice"
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.purchasePrice}
                  onChange={(e) => setFormData({...formData, purchasePrice: e.target.value})}
                  placeholder="85.50"
                  required
                />
              </div>
            </div>
            
            <div>
              <Label htmlFor="purchaseDate">Data acquisto</Label>
              <Input
                id="purchaseDate"
                type="date"
                value={formData.purchaseDate}
                onChange={(e) => setFormData({...formData, purchaseDate: e.target.value})}
                max={new Date().toISOString().split('T')[0]}
                required
              />
            </div>
            
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? (
                <LoadingSpinner size="sm" text="Salvando..." />
              ) : (
                <>
                  <Plus className="h-4 w-4 mr-2" />
                  {editingItem ? 'Aggiorna ETF' : 'Aggiungi ETF'}
                </>
              )}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default PortfolioPage;