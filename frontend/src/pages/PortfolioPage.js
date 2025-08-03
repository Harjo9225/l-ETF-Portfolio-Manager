import React, { useState } from 'react';
import { Wallet, Plus, Edit3, Trash2, Download, Upload, TrendingUp, TrendingDown } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { usePortfolio } from '../hooks/usePortfolio';
import { useToast } from '../hooks/use-toast';
import { mockCategories } from '../components/mock';

const PortfolioPage = () => {
  const { portfolio, addToPortfolio, updatePortfolioItem, removeFromPortfolio, exportPortfolio, importPortfolio } = usePortfolio();
  const { toast } = useToast();
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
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

  const handleSubmit = (e) => {
    e.preventDefault();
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

  const handleDelete = (id, symbol) => {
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
      {/* Portfolio Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wallet className="h-5 w-5" />
            Il tuo Portafoglio
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <p className="text-sm text-slate-600 dark:text-slate-400">Valore Totale</p>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">
                €{getTotalValue().toFixed(2)}
              </p>
            </div>
            <div className="text-center">
              <p className="text-sm text-slate-600 dark:text-slate-400">Guadagno/Perdita</p>
              <p className={`text-2xl font-bold ${getTotalGainLoss() >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {getTotalGainLoss() >= 0 ? '+' : ''}€{getTotalGainLoss().toFixed(2)}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex gap-3">
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="flex-1" onClick={resetForm}>
              <Plus className="h-4 w-4 mr-2" />
              Aggiungi ETF
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editingItem ? 'Modifica ETF' : 'Aggiungi ETF'}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="symbol">Simbolo</Label>
                <Input
                  id="symbol"
                  value={formData.symbol}
                  onChange={(e) => setFormData({...formData, symbol: e.target.value})}
                  placeholder="Es: VWCE"
                  required
                />
              </div>
              <div>
                <Label htmlFor="name">Nome</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="Es: Vanguard FTSE All-World"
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
                    <SelectValue placeholder="Seleziona categoria" />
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
              <div>
                <Label htmlFor="quantity">Quantità</Label>
                <Input
                  id="quantity"
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.quantity}
                  onChange={(e) => setFormData({...formData, quantity: e.target.value})}
                  required
                />
              </div>
              <div>
                <Label htmlFor="purchasePrice">Prezzo di acquisto (€)</Label>
                <Input
                  id="purchasePrice"
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.purchasePrice}
                  onChange={(e) => setFormData({...formData, purchasePrice: e.target.value})}
                  required
                />
              </div>
              <div>
                <Label htmlFor="purchaseDate">Data di acquisto</Label>
                <Input
                  id="purchaseDate"
                  type="date"
                  value={formData.purchaseDate}
                  onChange={(e) => setFormData({...formData, purchaseDate: e.target.value})}
                  required
                />
              </div>
              <Button type="submit" className="w-full">
                {editingItem ? 'Aggiorna ETF' : 'Aggiungi ETF'}
              </Button>
            </form>
          </DialogContent>
        </Dialog>

        <Button variant="outline" onClick={handleExport}>
          <Download className="h-4 w-4 mr-2" />
          Esporta
        </Button>
        
        <Button variant="outline" asChild>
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

      {/* Portfolio Items */}
      <div className="space-y-4">
        {portfolio.length === 0 ? (
          <Card>
            <CardContent className="text-center py-8">
              <Wallet className="h-12 w-12 text-slate-400 mx-auto mb-4" />
              <p className="text-slate-600 dark:text-slate-400 mb-4">
                Il tuo portafoglio è vuoto
              </p>
              <Button onClick={() => setIsAddDialogOpen(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Aggiungi il primo ETF
              </Button>
            </CardContent>
          </Card>
        ) : (
          portfolio.map((item) => {
            const gainLoss = (item.currentPrice - item.purchasePrice) * item.quantity;
            const gainLossPercentage = ((item.currentPrice - item.purchasePrice) / item.purchasePrice) * 100;
            
            return (
              <Card key={item.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-semibold text-lg text-blue-600 dark:text-blue-400">
                          {item.symbol}
                        </h3>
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
                    <div className="flex gap-2">
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => handleEdit(item)}
                      >
                        <Edit3 className="h-4 w-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => handleDelete(item.id, item.symbol)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-slate-600 dark:text-slate-400">Quantità:</span>
                      <span className="ml-1 font-medium">{item.quantity}</span>
                    </div>
                    <div>
                      <span className="text-slate-600 dark:text-slate-400">Prezzo di acquisto:</span>
                      <span className="ml-1 font-medium">€{item.purchasePrice.toFixed(2)}</span>
                    </div>
                    <div>
                      <span className="text-slate-600 dark:text-slate-400">Prezzo attuale:</span>
                      <span className="ml-1 font-medium">€{item.currentPrice.toFixed(2)}</span>
                    </div>
                    <div>
                      <span className="text-slate-600 dark:text-slate-400">Valore totale:</span>
                      <span className="ml-1 font-medium">€{(item.quantity * item.currentPrice).toFixed(2)}</span>
                    </div>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-600 dark:text-slate-400">
                        Guadagno/Perdita:
                      </span>
                      <div className="flex items-center gap-1">
                        {gainLoss >= 0 ? (
                          <TrendingUp className="h-4 w-4 text-green-600" />
                        ) : (
                          <TrendingDown className="h-4 w-4 text-red-600" />
                        )}
                        <span className={`font-medium ${gainLoss >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {gainLoss >= 0 ? '+' : ''}€{gainLoss.toFixed(2)} ({gainLoss >= 0 ? '+' : ''}{gainLossPercentage.toFixed(2)}%)
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
};

export default PortfolioPage;