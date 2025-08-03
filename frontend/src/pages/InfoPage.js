import React from 'react';
import { Info, TrendingUp, Shield, Smartphone, Wifi, Download } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';

const InfoPage = () => {
  const features = [
    {
      icon: Wifi,
      title: 'Funziona completamente offline',
      description: 'Tutti i dati sono salvati localmente sul tuo dispositivo'
    },
    {
      icon: Smartphone,
      title: 'Design ottimizzato per mobile',
      description: 'Interfaccia responsive perfetta per smartphone e tablet'
    },
    {
      icon: Download,
      title: 'Installabile come app nativa',
      description: 'Aggiungi alla home screen per un accesso rapido'
    },
    {
      icon: Shield,
      title: 'Sicurezza e privacy',
      description: 'I tuoi dati rimangono sempre sul tuo dispositivo'
    },
    {
      icon: TrendingUp,
      title: 'Gestione portafoglio avanzata',
      description: 'Traccia le performance dei tuoi investimenti ETF'
    }
  ];

  const handleInstallApp = () => {
    // Check if the app can be installed
    if ('serviceWorker' in navigator && 'PushManager' in window) {
      // Trigger installation prompt
      window.dispatchEvent(new Event('beforeinstallprompt'));
    } else {
      alert('Per installare l\'app, utilizza il menu del browser e seleziona "Aggiungi alla schermata home"');
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Info className="h-5 w-5" />
            Informazioni
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center space-y-4">
            <div className="p-4 bg-blue-600 rounded-full w-20 h-20 mx-auto flex items-center justify-center">
              <TrendingUp className="h-10 w-10 text-white" />
            </div>
            <h2 className="text-2xl font-bold">ETF Portfolio Manager</h2>
            <p className="text-slate-600 dark:text-slate-400">
              Gestisci il tuo portafoglio ETF in modo semplice e sicuro, completamente offline.
            </p>
            <Badge variant="secondary" className="text-sm">
              Versione 1.0.0
            </Badge>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Caratteristiche principali</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {features.map((feature, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                  <feature.icon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">{feature.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Installa l'App</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Installa ETF Portfolio Manager come app nativa per un accesso più rapido e 
            un'esperienza migliore.
          </p>
          <Button onClick={handleInstallApp} className="w-full">
            <Download className="h-4 w-4 mr-2" />
            Installa App
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Come funziona</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
              <h3 className="font-semibold mb-2">1. Cerca ETF</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Utilizza la funzione di ricerca per trovare i tuoi ETF preferiti tra oltre 
                1000 fondi disponibili.
              </p>
            </div>
            <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
              <h3 className="font-semibold mb-2">2. Aggiungi al portafoglio</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Aggiungi i tuoi investimenti specificando quantità, prezzo di acquisto e 
                data dell'operazione.
              </p>
            </div>
            <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
              <h3 className="font-semibold mb-2">3. Monitora le performance</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Tieni traccia del valore del tuo portafoglio e dei guadagni/perdite 
                di ogni singolo investimento.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Sicurezza e Privacy</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-green-600" />
              <span className="text-sm">Dati salvati localmente</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-green-600" />
              <span className="text-sm">Nessun tracciamento</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-green-600" />
              <span className="text-sm">Autenticazione con PIN</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-green-600" />
              <span className="text-sm">Supporto biometrico</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Supporto</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
            Per assistenza tecnica o segnalazione di problemi, contattaci:
          </p>
          <div className="space-y-2 text-sm">
            <p><strong>Email:</strong> support@etfportfolio.app</p>
            <p><strong>Versione:</strong> 1.0.0</p>
            <p><strong>Ultimo aggiornamento:</strong> {new Date().toLocaleDateString('it-IT')}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default InfoPage;