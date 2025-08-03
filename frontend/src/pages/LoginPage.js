import React, { useState } from 'react';
import { Lock, User, Fingerprint, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/use-toast';

const LoginPage = () => {
  const { login, register, loginWithBiometric } = useAuth();
  const { toast } = useToast();
  const [loginForm, setLoginForm] = useState({
    username: '',
    pin: ''
  });
  const [registerForm, setRegisterForm] = useState({
    username: '',
    pin: '',
    confirmPin: ''
  });
  const [activeTab, setActiveTab] = useState('login');

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await login(loginForm.username, loginForm.pin);
      toast({
        title: "Accesso effettuato",
        description: `Benvenuto, ${loginForm.username}!`
      });
    } catch (error) {
      toast({
        title: "Errore di accesso",
        description: "Username o PIN non validi",
        variant: "destructive"
      });
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    
    if (registerForm.pin !== registerForm.confirmPin) {
      toast({
        title: "Errore",
        description: "I PIN non corrispondono",
        variant: "destructive"
      });
      return;
    }

    if (registerForm.pin.length < 4) {
      toast({
        title: "Errore",
        description: "Il PIN deve essere di almeno 4 cifre",
        variant: "destructive"
      });
      return;
    }

    if (registerForm.username.length < 3) {
      toast({
        title: "Errore",
        description: "L'username deve essere di almeno 3 caratteri",
        variant: "destructive"
      });
      return;
    }

    try {
      await register(registerForm.username, registerForm.pin);
      toast({
        title: "Registrazione completata",
        description: `Account creato per ${registerForm.username}`
      });
      setActiveTab('login');
      setLoginForm({ username: registerForm.username, pin: '' });
    } catch (error) {
      toast({
        title: "Errore di registrazione",
        description: "Username già esistente",
        variant: "destructive"
      });
    }
  };

  const handleBiometricLogin = async () => {
    if ('credentials' in navigator && 'get' in navigator.credentials) {
      try {
        await loginWithBiometric();
        toast({
          title: "Accesso biometrico",
          description: "Accesso effettuato con successo"
        });
      } catch (error) {
        toast({
          title: "Errore",
          description: "Autenticazione biometrica fallita",
          variant: "destructive"
        });
      }
    } else {
      toast({
        title: "Non supportato",
        description: "L'autenticazione biometrica non è supportata",
        variant: "destructive"
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Logo and Header */}
        <div className="text-center space-y-4">
          <div className="p-4 bg-blue-600 rounded-full w-20 h-20 mx-auto flex items-center justify-center">
            <TrendingUp className="h-10 w-10 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
              ETF Portfolio
            </h1>
            <p className="text-slate-600 dark:text-slate-400 mt-2">
              Gestisci i tuoi investimenti in sicurezza
            </p>
          </div>
        </div>

        {/* Authentication Card */}
        <Card className="shadow-xl">
          <CardHeader>
            <CardTitle className="text-center">Accedi al tuo account</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="login">Accedi</TabsTrigger>
                <TabsTrigger value="register">Registrati</TabsTrigger>
              </TabsList>
              
              {/* Login Tab */}
              <TabsContent value="login" className="space-y-4">
                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <Label htmlFor="login-username">Username</Label>
                    <Input
                      id="login-username"
                      type="text"
                      value={loginForm.username}
                      onChange={(e) => setLoginForm({...loginForm, username: e.target.value})}
                      placeholder="Inserisci il tuo username"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="login-pin">PIN</Label>
                    <Input
                      id="login-pin"
                      type="password"
                      value={loginForm.pin}
                      onChange={(e) => setLoginForm({...loginForm, pin: e.target.value})}
                      placeholder="Inserisci il tuo PIN"
                      maxLength={6}
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full">
                    <Lock className="h-4 w-4 mr-2" />
                    Accedi
                  </Button>
                </form>
                
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-slate-300 dark:border-slate-600" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-white dark:bg-slate-800 px-2 text-slate-500">
                      Oppure
                    </span>
                  </div>
                </div>
                
                <Button 
                  type="button" 
                  variant="outline" 
                  className="w-full"
                  onClick={handleBiometricLogin}
                >
                  <Fingerprint className="h-4 w-4 mr-2" />
                  Accesso biometrico
                </Button>
              </TabsContent>
              
              {/* Register Tab */}
              <TabsContent value="register" className="space-y-4">
                <form onSubmit={handleRegister} className="space-y-4">
                  <div>
                    <Label htmlFor="register-username">Username</Label>
                    <Input
                      id="register-username"
                      type="text"
                      value={registerForm.username}
                      onChange={(e) => setRegisterForm({...registerForm, username: e.target.value})}
                      placeholder="Scegli un username"
                      minLength={3}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="register-pin">PIN</Label>
                    <Input
                      id="register-pin"
                      type="password"
                      value={registerForm.pin}
                      onChange={(e) => setRegisterForm({...registerForm, pin: e.target.value})}
                      placeholder="Crea un PIN (min 4 cifre)"
                      maxLength={6}
                      minLength={4}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="confirm-pin">Conferma PIN</Label>
                    <Input
                      id="confirm-pin"
                      type="password"
                      value={registerForm.confirmPin}
                      onChange={(e) => setRegisterForm({...registerForm, confirmPin: e.target.value})}
                      placeholder="Conferma il tuo PIN"
                      maxLength={6}
                      minLength={4}
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full">
                    <User className="h-4 w-4 mr-2" />
                    Crea Account
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Info Footer */}
        <div className="text-center text-sm text-slate-600 dark:text-slate-400">
          <p>I tuoi dati sono salvati localmente sul dispositivo</p>
          <p className="mt-1">Nessuna informazione viene inviata online</p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;