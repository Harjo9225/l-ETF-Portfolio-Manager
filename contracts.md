# ETF Portfolio Manager - Contratti e Integrazione

## 1. Dati Mock da Sostituire

### Frontend Mock Data (/frontend/src/components/mock.js):
- **mockETFs**: Lista ETF con prezzi, categorie, TER, dividend yield
- **mockPortfolioItems**: Portafoglio utente con acquisti e performance  
- **mockUsers**: Utenti con username e PIN (per autenticazione)
- **mockCategories**: Categorie ETF disponibili

## 2. API Contracts (Backend Endpoints)

### Autenticazione
- `POST /api/auth/register` - Registrazione utente
- `POST /api/auth/login` - Login con username/PIN
- `POST /api/auth/logout` - Logout
- `PUT /api/auth/change-pin` - Cambio PIN

### ETF Management
- `GET /api/etfs` - Lista tutti gli ETF disponibili
- `GET /api/etfs/search?q={query}` - Ricerca ETF per nome/simbolo
- `GET /api/etfs/{id}` - Dettagli ETF specifico

### Portfolio Management  
- `GET /api/portfolio` - Portafoglio utente corrente
- `POST /api/portfolio` - Aggiungi ETF al portafoglio
- `PUT /api/portfolio/{id}` - Modifica voce portafoglio
- `DELETE /api/portfolio/{id}` - Rimuovi dal portafoglio
- `GET /api/portfolio/stats` - Statistiche portafoglio

### Data Export/Import
- `GET /api/portfolio/export` - Esporta portafoglio (JSON)
- `POST /api/portfolio/import` - Importa portafoglio

## 3. Database Schema (MongoDB)

### Users Collection
```javascript
{
  _id: ObjectId,
  username: String,
  pinHash: String, // Hashed PIN con bcrypt
  biometricEnabled: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### ETFs Collection
```javascript  
{
  _id: ObjectId,
  symbol: String,
  name: String,
  category: String,
  price: Number,
  currency: String,
  isin: String,
  description: String,
  ter: Number,
  dividendYield: Number,
  updatedAt: Date
}
```

### Portfolio Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  etfId: ObjectId,
  symbol: String,
  name: String,
  quantity: Number,
  purchasePrice: Number,
  purchaseDate: Date,
  currentPrice: Number,
  category: String,
  addedAt: Date,
  updatedAt: Date
}
```

## 4. Frontend-Backend Integration Points

### Authentication Hook (useAuth.js)
- Sostituire localStorage con chiamate API
- Implementare hashing PIN lato server
- Gestire sessioni e JWT tokens

### Portfolio Hook (usePortfolio.js)  
- Sostituire localStorage con API calls
- Implementare sincronizzazione real-time dei prezzi
- Cache locale per funzionamento offline

### Search Functionality
- Sostituire mockETFs con API /api/etfs/search
- Implementare paginazione e filtri avanzati
- Cache dei risultati di ricerca

## 5. PWA & Offline Features

### Service Worker (/frontend/public/sw.js)
- Cache delle API responses
- Strategia cache-first per dati statici
- Network-first per dati dinamici (prezzi)

### IndexedDB Storage
- Backup locale del portafoglio
- Cache ETF data per funzionamento offline
- Sincronizzazione quando torna online

## 6. Security Implementation

### PIN Management
- Hashing lato server con bcrypt
- Rate limiting sui tentativi di login
- Session management con JWT

### Biometric Authentication
- WebAuthn API integration
- Fallback su PIN tradizionale
- Secure credential storage

## 7. Features da Implementare

### Core Features (Priorità Alta):
✅ Login/Registrazione con PIN
✅ Ricerca e visualizzazione ETF  
✅ Gestione portafoglio CRUD
✅ Export/Import dati
✅ Dark/Light theme
✅ Design responsive mobile-first

### Features Avanzate (Priorità Media):
- Aggiornamento prezzi real-time
- Grafici performance portafoglio
- Notifiche push per variazioni significative
- Analisi diversificazione portafoglio
- OCR per import da documenti

### PWA Features (Priorità Alta):
✅ Service Worker per offline
✅ Web App Manifest
✅ Installazione su dispositivi
- Background sync per aggiornamenti
- Push notifications

## 8. Testing Strategy

### Frontend Testing:
- Component testing con React Testing Library
- E2E testing con Playwright
- PWA features testing (offline, install)
- Cross-browser compatibility

### Backend Testing:
- API endpoint testing con FastAPI TestClient
- Database integration testing
- Authentication flow testing
- Data validation testing

## 9. Deployment Considerations

### Frontend:
- Build ottimizzato per PWA
- Service Worker precaching
- Compression e minification

### Backend:
- MongoDB con replica set per HA
- Rate limiting per API security
- HTTPS enforced
- CORS configuration

Questo documento guiderà l'implementazione del backend e l'integrazione completa dell'applicazione ETF Portfolio Manager.