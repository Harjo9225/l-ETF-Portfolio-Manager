// Mock data for ETF Portfolio Manager
export const mockETFs = [
  {
    id: '1',
    symbol: 'VWCE',
    name: 'Vanguard FTSE All-World UCITS ETF',
    category: 'azionario',
    price: 108.50,
    currency: 'EUR',
    isin: 'IE00BK5BQT80',
    description: 'ETF che replica l\'indice FTSE All-World',
    ter: 0.22,
    dividendYield: 1.8
  },
  {
    id: '2', 
    symbol: 'VXUS',
    name: 'Vanguard Total International Stock ETF',
    category: 'azionario',
    price: 65.20,
    currency: 'USD',
    isin: 'US9229087690',
    description: 'ETF azionario internazionale diversificato',
    ter: 0.08,
    dividendYield: 2.1
  },
  {
    id: '3',
    symbol: 'BND',
    name: 'Vanguard Total Bond Market ETF',
    category: 'obbligazionario',
    price: 78.90,
    currency: 'USD',
    isin: 'US9229087518',
    description: 'ETF obbligazionario diversificato USA',
    ter: 0.03,
    dividendYield: 3.2
  },
  {
    id: '4',
    symbol: 'VTI',
    name: 'Vanguard Total Stock Market ETF',
    category: 'azionario',
    price: 245.80,
    currency: 'USD',
    isin: 'US9229087427',
    description: 'ETF che replica tutto il mercato azionario USA',
    ter: 0.03,
    dividendYield: 1.5
  },
  {
    id: '5',
    symbol: 'EIMI',
    name: 'iShares Core MSCI Emerging Markets IMI UCITS ETF',
    category: 'emergenti',
    price: 28.45,
    currency: 'EUR',
    isin: 'IE00BKM4GZ66',
    description: 'ETF mercati emergenti globali',
    ter: 0.18,
    dividendYield: 2.8
  }
];

export const mockPortfolioItems = [
  {
    id: '1',
    etfId: '1',
    symbol: 'VWCE',
    name: 'Vanguard FTSE All-World UCITS ETF',
    quantity: 15,
    purchasePrice: 105.20,
    purchaseDate: '2024-01-15',
    currentPrice: 108.50,
    category: 'azionario'
  },
  {
    id: '2',
    etfId: '4',
    symbol: 'VTI',
    name: 'Vanguard Total Stock Market ETF',
    quantity: 8,
    purchasePrice: 238.90,
    purchaseDate: '2024-02-10',
    currentPrice: 245.80,
    category: 'azionario'
  }
];

export const mockUsers = [
  {
    id: '1',
    username: 'user1',
    pinHash: 'hashedpin123', // In real app, this would be properly hashed
    createdAt: '2024-01-01'
  }
];

export const mockCategories = [
  { value: 'azionario', label: 'Azionario Globale' },
  { value: 'obbligazionario', label: 'Obbligazionario' },
  { value: 'settoriale', label: 'Settoriale' },
  { value: 'emergenti', label: 'Mercati Emergenti' },
  { value: 'sostenibile', label: 'Sostenibilità' }
];