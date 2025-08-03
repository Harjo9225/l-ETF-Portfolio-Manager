import React, { useState } from 'react';
import { Settings, Lock, User, Shield, Download, Upload, Trash2, LogOut } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Switch } from '../components/ui/switch';
import { useAuth } from '../hooks/useAuth';
import { useTheme } from '../hooks/useTheme';
import { useToast } from '../hooks/use-toast';

const SettingsPage = () => {
  const { user, logout, changePin, enableBiometric, disableBiometric } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { toast } = useToast();
  const [isPinDialogOpen, setIsPinDialogOpen] = useState(false);
  const [pinForm, setPinForm] = useState({
    currentPin: '',
    newPin: '',
    confirmPin: ''
  });
  const [biometricEnabled, setBiometricEnabled] = useState(false);

  const handlePinChange = (e) => {
    e.preventDefault();
    if (pinForm.newPin !== pinForm.confirmPin) {
      toast({
        title: "Errore",
        description: "I PIN non corrispondono",
        variant: "destructive"
      });
      return;
    }

    if (pinForm.newPin.length < 4) {
      toast({
        title: "Errore", 
        description: "Il PIN deve essere di almeno 4 cifre",
        variant: "destructive"
      });
      return;
    }

    changePin(pinForm.currentPin, pinForm.newPin);
    toast({
      title: "PIN aggiornato",
      description: "Il tuo PIN è stato cambiato con successo"
    });
    
    setPinForm({ currentPin: '', newPin: '', confirmPin: '' });
    setIsPinDialogOpen(false);
  };

  const handleBiometricToggle = async (enabled) => {
    if (enabled) {
      if ('credentials' in navigator && 'create' in navigator.credentials) {
        try {
          await enableBiometric();
          setBiometricEnabled(true);
          toast({
            title: "Autenticazione biometrica attivata",
            description: "Ora puoi accedere con l'impronta digitale"
          });
        } catch (error) {
          toast({
            title: "Errore",
            description: "Impossibile attivare l'autenticazione biometrica",
            variant: "destructive"
          });
        }
      } else {
        toast({
          title: "Non supportato",
          description: "L'autenticazione biometrica non è supportata su questo dispositivo",
          variant: "destructive"
        });
      }
    } else {
      disableBiometric();
      setBiometricEnabled(false);
      toast({
        title: "Autenticazione biometrica disattivata",
        description: "L'accesso con impronta digitale è stato disabilitato"
      });
    }
  };

  const handleLogout = () => {
    logout();
    toast({
      title: "Logout effettuato",
      description: "Sei stato disconnesso con successo"
    });
  };

  const handleExportData = () => {
    // Mock export functionality
    const data = {
      portfolio: JSON.parse(localStorage.getItem('etf-portfolio') || '[]'),
      settings: {
        theme,
        biometricEnabled
      },
      exportDate: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `etf-portfolio-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast({
      title: "Dati esportati",
      description: "Il backup è stato scaricato con successo"
    });
  };

  const handleImportData = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target.result);
          if (data.portfolio) {
            localStorage.setItem('etf-portfolio', JSON.stringify(data.portfolio));
          }
          toast({
            title: "Dati importati",
            description: "Il backup è stato ripristinato con successo"
          });
        } catch (error) {
          toast({
            title: "Errore",
            description: "File di backup non valido",
            variant: "destructive"
          });
        }
      };
      reader.readAsText(file);
    }
  };

  const handleClearData = () => {
    if (window.confirm('Sei sicuro di voler cancellare tutti i dati? Questa operazione non può essere annullata.')) {
      localStorage.removeItem('etf-portfolio');
      localStorage.removeItem('etf-users');
      toast({
        title: "Dati cancellati",
        description: "Tutti i dati sono stati rimossi"
      });
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            Impostazioni
          </CardTitle>
        </CardHeader>
      </Card>

      {/* User Info */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5" />
            Profilo Utente
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <Label>Username</Label>
              <p className="text-lg font-medium">{user?.username || 'Utente'}</p>
            </div>
            <div>
              <Label>Data registrazione</Label>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {user?.createdAt ? new Date(user.createdAt).toLocaleDateString('it-IT') : 'N/A'}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Security Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Sicurezza
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-base">Modalità scura</Label>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Attiva il tema scuro per una migliore esperienza notturna
              </p>
            </div>
            <Switch
              checked={theme === 'dark'}
              onCheckedChange={toggleTheme}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label className="text-base">Autenticazione biometrica</Label>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Accedi con l'impronta digitale o Face ID
              </p>
            </div>
            <Switch
              checked={biometricEnabled}
              onCheckedChange={handleBiometricToggle}
            />
          </div>

          <Dialog open={isPinDialogOpen} onOpenChange={setIsPinDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" className="w-full">
                <Lock className="h-4 w-4 mr-2" />
                Cambia PIN
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Cambia PIN</DialogTitle>
              </DialogHeader>
              <form onSubmit={handlePinChange} className="space-y-4">
                <div>
                  <Label htmlFor="currentPin">PIN attuale</Label>
                  <Input
                    id="currentPin"
                    type="password"
                    value={pinForm.currentPin}
                    onChange={(e) => setPinForm({...pinForm, currentPin: e.target.value})}
                    maxLength={6}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="newPin">Nuovo PIN</Label>
                  <Input
                    id="newPin"
                    type="password"
                    value={pinForm.newPin}
                    onChange={(e) => setPinForm({...pinForm, newPin: e.target.value})}
                    maxLength={6}
                    minLength={4}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="confirmPin">Conferma nuovo PIN</Label>
                  <Input
                    id="confirmPin"
                    type="password"
                    value={pinForm.confirmPin}
                    onChange={(e) => setPinForm({...pinForm, confirmPin: e.target.value})}
                    maxLength={6}
                    minLength={4}
                    required
                  />
                </div>
                <Button type="submit" className="w-full">
                  Aggiorna PIN
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </CardContent>
      </Card>

      {/* Data Management */}
      <Card>
        <CardHeader>
          <CardTitle>Gestione Dati</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button onClick={handleExportData} variant="outline" className="w-full">
            <Download className="h-4 w-4 mr-2" />
            Esporta backup
          </Button>
          
          <Button variant="outline" asChild className="w-full">
            <label htmlFor="import-backup" className="cursor-pointer">
              <Upload className="h-4 w-4 mr-2" />
              Importa backup
            </label>
          </Button>
          <input
            id="import-backup"
            type="file"
            accept=".json"
            onChange={handleImportData}
            className="hidden"
          />
          
          <Button 
            onClick={handleClearData} 
            variant="destructive" 
            className="w-full"
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Cancella tutti i dati
          </Button>
        </CardContent>
      </Card>

      {/* Logout */}
      <Card>
        <CardContent className="pt-6">
          <Button onClick={handleLogout} variant="outline" className="w-full">
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default SettingsPage;