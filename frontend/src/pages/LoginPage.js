import React, { useState } from 'react';
import { Lock, User, Fingerprint, TrendingUp, Eye, EyeOff, Shield, Smartphone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/use-toast';
import LoadingSpinner from '../components/LoadingSpinner';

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
  const [showPin, setShowPin] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [biometricLoading, setBiometricLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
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
    } finally {
      setIsLoading(false);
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

    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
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
    } finally {
      setIsLoading(false);
    }
  };

  const handleBiometricLogin = async () => {
    setBiometricLoading(true);
    try {
      if ('credentials' in navigator && 'get' in navigator.credentials) {
        await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate biometric check
        await loginWithBiometric();
        toast({
          title: "Accesso biometrico",
          description: "Accesso effettuato con successo"
        });
      } else {
        throw new Error('Not supported');
      }
    } catch (error) {
      toast({
        title: "Errore",
        description: "Autenticazione biometrica fallita o non supportata",
        variant: "destructive"
      });
    } finally {
      setBiometricLoading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-slate-100 dark:from-slate-900 dark:via-blue-900 dark:to-slate-800 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            rotate: 360,
            scale: [1, 1.1, 1]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            rotate: -360,
            scale: [1, 1.2, 1]
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-purple-400/20 to-blue-400/20 rounded-full blur-3xl"
        />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-md space-y-6 relative z-10"
      >
        {/* Logo and Header */}
        <motion.div variants={itemVariants} className="text-center space-y-4">
          <motion.div
            whileHover={{ scale: 1.05, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
            className="relative inline-block"
          >
            <div className="p-6 bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl shadow-2xl">
              <TrendingUp className="h-12 w-12 text-white" />
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full"
              />
            </div>
          </motion.div>
          <div>
            <motion.h1
              variants={itemVariants}
              className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
            >
              ETF Portfolio
            </motion.h1>
            <motion.p
              variants={itemVariants}
              className="text-slate-600 dark:text-slate-400 mt-2 text-lg"
            >
              Gestisci i tuoi investimenti in sicurezza
            </motion.p>
          </div>
        </motion.div>

        {/* Authentication Card */}
        <motion.div variants={itemVariants}>
          <Card className="shadow-2xl border-0 bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-center text-xl">Accedi al tuo account</CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="grid w-full grid-cols-2 mb-6">
                  <TabsTrigger value="login" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-purple-600 data-[state=active]:text-white">
                    Accedi
                  </TabsTrigger>
                  <TabsTrigger value="register" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-purple-600 data-[state=active]:text-white">
                    Registrati
                  </TabsTrigger>
                </TabsList>
                
                {/* Login Tab */}
                <TabsContent value="login" className="space-y-4">
                  <form onSubmit={handleLogin} className="space-y-4">
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      <Label htmlFor="login-username" className="flex items-center gap-2">
                        <User className="h-4 w-4" />
                        Username
                      </Label>
                      <Input
                        id="login-username"
                        type="text"
                        value={loginForm.username}
                        onChange={(e) => setLoginForm({...loginForm, username: e.target.value})}
                        placeholder="Inserisci il tuo username"
                        className="h-12 mt-2 bg-white/50 dark:bg-slate-900/50"
                        required
                      />
                    </motion.div>
                    
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 }}
                    >
                      <Label htmlFor="login-pin" className="flex items-center gap-2">
                        <Lock className="h-4 w-4" />
                        PIN
                      </Label>
                      <div className="relative mt-2">
                        <Input
                          id="login-pin"
                          type={showPin ? "text" : "password"}
                          value={loginForm.pin}
                          onChange={(e) => setLoginForm({...loginForm, pin: e.target.value})}
                          placeholder="Inserisci il tuo PIN"
                          className="h-12 pr-12 bg-white/50 dark:bg-slate-900/50"
                          maxLength={6}
                          required
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => setShowPin(!showPin)}
                          className="absolute right-2 top-1/2 transform -translate-y-1/2"
                        >
                          {showPin ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </Button>
                      </div>
                    </motion.div>
                    
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                    >
                      <Button 
                        type="submit" 
                        className="w-full h-12 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold shadow-lg"
                        disabled={isLoading}
                      >
                        {isLoading ? (
                          <LoadingSpinner size="sm" color="white" text="Accedendo..." />
                        ) : (
                          <>
                            <Lock className="h-4 w-4 mr-2" />
                            Accedi
                          </>
                        )}
                      </Button>
                    </motion.div>
                  </form>
                  
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="relative"
                  >
                    <div className="absolute inset-0 flex items-center">
                      <span className="w-full border-t border-slate-300 dark:border-slate-600" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                      <span className="bg-white dark:bg-slate-800 px-2 text-slate-500">
                        Oppure
                      </span>
                    </div>
                  </motion.div>
                  
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                  >
                    <Button 
                      type="button" 
                      variant="outline" 
                      className="w-full h-12 border-2 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20"
                      onClick={handleBiometricLogin}
                      disabled={biometricLoading}
                    >
                      {biometricLoading ? (
                        <LoadingSpinner size="sm" text="Autenticando..." />
                      ) : (
                        <>
                          <Fingerprint className="h-4 w-4 mr-2" />
                          Accesso biometrico
                        </>
                      )}
                    </Button>
                  </motion.div>
                </TabsContent>
                
                {/* Register Tab */}
                <TabsContent value="register" className="space-y-4">
                  <form onSubmit={handleRegister} className="space-y-4">
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      <Label htmlFor="register-username" className="flex items-center gap-2">
                        <User className="h-4 w-4" />
                        Username
                      </Label>
                      <Input
                        id="register-username"
                        type="text"
                        value={registerForm.username}
                        onChange={(e) => setRegisterForm({...registerForm, username: e.target.value})}
                        placeholder="Scegli un username"
                        className="h-12 mt-2 bg-white/50 dark:bg-slate-900/50"
                        minLength={3}
                        required
                      />
                    </motion.div>
                    
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 }}
                    >
                      <Label htmlFor="register-pin" className="flex items-center gap-2">
                        <Lock className="h-4 w-4" />
                        PIN
                      </Label>
                      <Input
                        id="register-pin"
                        type="password"
                        value={registerForm.pin}
                        onChange={(e) => setRegisterForm({...registerForm, pin: e.target.value})}
                        placeholder="Crea un PIN (min 4 cifre)"
                        className="h-12 mt-2 bg-white/50 dark:bg-slate-900/50"
                        maxLength={6}
                        minLength={4}
                        required
                      />
                    </motion.div>
                    
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 }}
                    >
                      <Label htmlFor="confirm-pin" className="flex items-center gap-2">
                        <Shield className="h-4 w-4" />
                        Conferma PIN
                      </Label>
                      <Input
                        id="confirm-pin"
                        type="password"
                        value={registerForm.confirmPin}
                        onChange={(e) => setRegisterForm({...registerForm, confirmPin: e.target.value})}
                        placeholder="Conferma il tuo PIN"
                        className="h-12 mt-2 bg-white/50 dark:bg-slate-900/50"
                        maxLength={6}
                        minLength={4}
                        required
                      />
                    </motion.div>
                    
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                    >
                      <Button 
                        type="submit" 
                        className="w-full h-12 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white font-semibold shadow-lg"
                        disabled={isLoading}
                      >
                        {isLoading ? (
                          <LoadingSpinner size="sm" color="white" text="Creando account..." />
                        ) : (
                          <>
                            <User className="h-4 w-4 mr-2" />
                            Crea Account
                          </>
                        )}
                      </Button>
                    </motion.div>
                  </form>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </motion.div>

        {/* Info Footer */}
        <motion.div 
          variants={itemVariants}
          className="text-center text-sm text-slate-600 dark:text-slate-400 space-y-2"
        >
          <div className="flex items-center justify-center gap-2">
            <Shield className="h-4 w-4 text-green-600" />
            <p>I tuoi dati sono salvati localmente sul dispositivo</p>
          </div>
          <div className="flex items-center justify-center gap-2">
            <Smartphone className="h-4 w-4 text-blue-600" />
            <p>Nessuna informazione viene inviata online</p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default LoginPage;