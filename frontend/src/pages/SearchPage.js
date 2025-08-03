import React, { useState, useEffect } from 'react';
import { Search, Plus, TrendingUp, TrendingDown } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { mockETFs } from '../components/mock';
import { usePortfolio } from '../hooks/usePortfolio';
import { useToast } from '../hooks/use-toast';

const SearchPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredETFs, setFilteredETFs] = useState(mockETFs);
  const { addToPortfolio } = usePortfolio();
  const { toast } = useToast();

  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredETFs(mockETFs);
    } else {
      const filtered = mockETFs.filter(etf =>
        etf.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
        etf.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        etf.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredETFs(filtered);
    }
  }, [searchTerm]);

  const handleAddToPortfolio = (etf) => {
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

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5" />
            Cerca ETF
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
            <Input
              type="text"
              placeholder="Cerca per nome, simbolo o categoria..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredETFs.map((etf) => (
          <Card key={etf.id} className="hover:shadow-lg transition-shadow duration-200">
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-lg text-blue-600 dark:text-blue-400">
                    {etf.symbol}
                  </CardTitle>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                    {etf.name}
                  </p>
                </div>
                <Button
                  size="icon"
                  onClick={() => handleAddToPortfolio(etf)}
                  className="shrink-0"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-lg">
                  {etf.price.toFixed(2)} {etf.currency}
                </span>
                <Badge className={getCategoryColor(etf.category)}>
                  {etf.category}
                </Badge>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-slate-600 dark:text-slate-400">TER:</span>
                  <span className="ml-1 font-medium">{etf.ter}%</span>
                </div>
                <div>
                  <span className="text-slate-600 dark:text-slate-400">Dividend:</span>
                  <span className="ml-1 font-medium">{etf.dividendYield}%</span>
                </div>
              </div>
              
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {etf.description}
              </p>
              
              <div className="text-xs text-slate-500 dark:text-slate-500">
                ISIN: {etf.isin}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      
      {filteredETFs.length === 0 && (
        <Card>
          <CardContent className="text-center py-8">
            <Search className="h-12 w-12 text-slate-400 mx-auto mb-4" />
            <p className="text-slate-600 dark:text-slate-400">
              Nessun ETF trovato per "{searchTerm}"
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default SearchPage;