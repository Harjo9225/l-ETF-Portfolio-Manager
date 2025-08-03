import React, { useState, useEffect } from 'react';
import { Search, Plus, TrendingUp, TrendingDown, Star, Filter, SortAsc } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { mockETFs } from '../components/mock';
import { usePortfolio } from '../hooks/usePortfolio';
import { useToast } from '../hooks/use-toast';
import AnimatedCard, { AnimatedCardHeader, AnimatedCardContent } from '../components/AnimatedCard';
import LoadingSpinner, { SkeletonLoader } from '../components/LoadingSpinner';

const SearchPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredETFs, setFilteredETFs] = useState(mockETFs);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  const [isLoading, setIsLoading] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const { addToPortfolio } = usePortfolio();
  const { toast } = useToast();

  useEffect(() => {
    performSearch();
  }, [searchTerm, selectedCategory, sortBy]);

  const performSearch = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 300)); // Simulate API delay
    
    let filtered = mockETFs;

    // Filter by search term
    if (searchTerm.trim() !== '') {
      filtered = filtered.filter(etf =>
        etf.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
        etf.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        etf.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(etf => etf.category === selectedCategory);
    }

    // Sort results
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'symbol':
          return a.symbol.localeCompare(b.symbol);
        case 'price':
          return b.price - a.price;
        case 'ter':
          return a.ter - b.ter;
        case 'dividend':
          return b.dividendYield - a.dividendYield;
        default:
          return 0;
      }
    });

    setFilteredETFs(filtered);
    setIsLoading(false);
  };

  const handleAddToPortfolio = async (etf) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API call
    
    addToPortfolio({
      etfId: etf.id,
      symbol: etf.symbol,
      name: etf.name,
      quantity: 1,
      purchasePrice: etf.price,
      purchaseDate: new Date().toISOString().split('T')[0],
      currentPrice: etf.price,
      category: etf.category
    });
    
    toast({
      title: "ETF aggiunto al portafoglio",
      description: `${etf.symbol} - ${etf.name}`,
    });
    setIsLoading(false);
  };

  const toggleFavorite = (etfId) => {
    setFavorites(prev => 
      prev.includes(etfId) 
        ? prev.filter(id => id !== etfId)
        : [...prev, etfId]
    );
  };

  const getCategoryColor = (category) => {
    const colors = {
      'azionario': 'bg-blue-500',
      'obbligazionario': 'bg-green-500',
      'settoriale': 'bg-purple-500',
      'emergenti': 'bg-orange-500',
      'sostenibile': 'bg-teal-500'
    };
    return colors[category] || 'bg-gray-500';
  };

  const getCategoryBadgeColor = (category) => {
    const colors = {
      'azionario': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      'obbligazionario': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      'settoriale': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
      'emergenti': 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
      'sostenibile': 'bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-200'
    };
    return colors[category] || 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
  };

  const categories = [
    { value: 'all', label: 'Tutte le categorie' },
    { value: 'azionario', label: 'Azionario Globale' },
    { value: 'obbligazionario', label: 'Obbligazionario' },
    { value: 'settoriale', label: 'Settoriale' },
    { value: 'emergenti', label: 'Mercati Emergenti' },
    { value: 'sostenibile', label: 'Sostenibilità' }
  ];

  return (
    <div className="space-y-6">
      {/* Search Header */}
      <AnimatedCard delay={0}>
        <AnimatedCardHeader icon={<Search />} gradient={true}>
          <CardTitle className="text-white">Cerca ETF</CardTitle>
        </AnimatedCardHeader>
        <AnimatedCardContent>
          <div className="space-y-4">
            {/* Search Input */}
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
              <Input
                type="text"
                placeholder="Cerca per nome, simbolo o categoria..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 h-12 text-lg"
              />
            </div>
            
            {/* Filters */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="h-10">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map(category => (
                      <SelectItem key={category.value} value={category.value}>
                        {category.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="h-10">
                    <SortAsc className="h-4 w-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="name">Ordina per Nome</SelectItem>
                    <SelectItem value="symbol">Ordina per Simbolo</SelectItem>
                    <SelectItem value="price">Ordina per Prezzo</SelectItem>
                    <SelectItem value="ter">Ordina per TER</SelectItem>
                    <SelectItem value="dividend">Ordina per Dividendo</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </AnimatedCardContent>
      </AnimatedCard>

      {/* Results */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="wait">
          {isLoading ? (
            // Loading skeletons
            Array.from({ length: 6 }).map((_, index) => (
              <motion.div
                key={`skeleton-${index}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-64">
                  <CardContent className="p-6 space-y-4">
                    <div className="flex justify-between items-start">
                      <SkeletonLoader className="h-6 w-20" />
                      <SkeletonLoader className="h-6 w-6 rounded-full" />
                    </div>
                    <SkeletonLoader className="h-4 w-full" />
                    <SkeletonLoader className="h-4 w-3/4" />
                    <div className="grid grid-cols-2 gap-4">
                      <SkeletonLoader className="h-4 w-full" />
                      <SkeletonLoader className="h-4 w-full" />
                    </div>
                    <SkeletonLoader className="h-8 w-full" />
                  </CardContent>
                </Card>
              </motion.div>
            ))
          ) : filteredETFs.length === 0 ? (
            <motion.div
              key="no-results"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="col-span-full"
            >
              <Card>
                <CardContent className="text-center py-12">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-800 flex items-center justify-center">
                    <Search className="h-10 w-10 text-slate-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                    Nessun ETF trovato
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400">
                    Prova a modificare i termini di ricerca o i filtri
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ) : (
            filteredETFs.map((etf, index) => (
              <motion.div
                key={etf.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className="group"
              >
                <Card className="h-full transition-all duration-300 hover:shadow-xl border-0 shadow-lg bg-gradient-to-br from-white to-slate-50 dark:from-slate-800 dark:to-slate-900 overflow-hidden">
                  <div className={`h-2 ${getCategoryColor(etf.category)}`} />
                  
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <motion.div
                          whileHover={{ scale: 1.05 }}
                          className="flex items-center gap-2 mb-2"
                        >
                          <CardTitle className="text-xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                            {etf.symbol}
                          </CardTitle>
                          <motion.button
                            whileHover={{ scale: 1.2 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => toggleFavorite(etf.id)}
                            className={`p-1 rounded-full transition-colors ${
                              favorites.includes(etf.id)
                                ? 'text-yellow-500'
                                : 'text-slate-400 hover:text-yellow-500'
                            }`}
                          >
                            <Star className="h-4 w-4" fill={favorites.includes(etf.id) ? 'currentColor' : 'none'} />
                          </motion.button>
                        </motion.div>
                        <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2">
                          {etf.name}
                        </p>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <div className="flex justify-between items-center">
                      <motion.span 
                        className="text-2xl font-bold text-slate-900 dark:text-white"
                        whileHover={{ scale: 1.05 }}
                      >
                        {etf.price.toFixed(2)} {etf.currency}
                      </motion.span>
                      <Badge className={getCategoryBadgeColor(etf.category)}>
                        {etf.category}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-slate-600 dark:text-slate-400">TER:</span>
                          <span className="font-medium">{etf.ter}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-600 dark:text-slate-400">Dividend:</span>
                          <span className="font-medium text-green-600">{etf.dividendYield}%</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-slate-500 dark:text-slate-500 mb-1">ISIN</div>
                        <div className="text-xs font-mono text-slate-600 dark:text-slate-400">
                          {etf.isin}
                        </div>
                      </div>
                    </div>
                    
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button 
                        onClick={() => handleAddToPortfolio(etf)}
                        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0 shadow-lg"
                        disabled={isLoading}
                      >
                        {isLoading ? (
                          <LoadingSpinner size="sm" color="white" />
                        ) : (
                          <>
                            <Plus className="h-4 w-4 mr-2" />
                            Aggiungi al Portafoglio
                          </>
                        )}
                      </Button>
                    </motion.div>
                  </CardContent>
                </Card>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default SearchPage;