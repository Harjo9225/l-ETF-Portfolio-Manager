import React, { useState, useEffect, createContext, useContext } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if user is already authenticated
    const savedUser = localStorage.getItem('etf-current-user');
    const authToken = localStorage.getItem('etf-auth-token');
    
    if (savedUser && authToken) {
      setUser(JSON.parse(savedUser));
      setIsAuthenticated(true);
    }
    setIsLoading(false);
  }, []);

  const login = async (username, pin) => {
    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem('etf-users') || '[]');
    const user = users.find(u => u.username === username);
    
    if (!user) {
      throw new Error('User not found');
    }

    // In a real app, we would hash the PIN and compare
    // For demo purposes, we're storing it plainly (NOT SECURE)
    if (user.pin !== pin) {
      throw new Error('Invalid PIN');
    }

    // Set authentication
    const authToken = btoa(`${username}:${Date.now()}`);
    localStorage.setItem('etf-current-user', JSON.stringify(user));
    localStorage.setItem('etf-auth-token', authToken);
    
    setUser(user);
    setIsAuthenticated(true);
    
    return user;
  };

  const register = async (username, pin) => {
    // Get existing users
    const users = JSON.parse(localStorage.getItem('etf-users') || '[]');
    
    // Check if username already exists
    if (users.find(u => u.username === username)) {
      throw new Error('Username already exists');
    }

    // Create new user
    const newUser = {
      id: Date.now().toString(),
      username,
      pin, // In real app, this should be hashed
      createdAt: new Date().toISOString(),
      biometricEnabled: false
    };

    // Save user
    users.push(newUser);
    localStorage.setItem('etf-users', JSON.stringify(users));
    
    return newUser;
  };

  const logout = () => {
    localStorage.removeItem('etf-current-user');
    localStorage.removeItem('etf-auth-token');
    setUser(null);
    setIsAuthenticated(false);
  };

  const changePin = (currentPin, newPin) => {
    if (!user || user.pin !== currentPin) {
      throw new Error('Current PIN is incorrect');
    }

    // Update user PIN
    const users = JSON.parse(localStorage.getItem('etf-users') || '[]');
    const userIndex = users.findIndex(u => u.id === user.id);
    
    if (userIndex !== -1) {
      users[userIndex].pin = newPin;
      localStorage.setItem('etf-users', JSON.stringify(users));
      
      // Update current user
      const updatedUser = { ...user, pin: newPin };
      setUser(updatedUser);
      localStorage.setItem('etf-current-user', JSON.stringify(updatedUser));
    }
  };

  const enableBiometric = async () => {
    if (!('credentials' in navigator) || !('create' in navigator.credentials)) {
      throw new Error('Biometric authentication not supported');
    }

    try {
      // Create biometric credential
      const credential = await navigator.credentials.create({
        publicKey: {
          challenge: new Uint8Array(32),
          rp: {
            name: "ETF Portfolio Manager",
            id: window.location.hostname,
          },
          user: {
            id: new TextEncoder().encode(user.id),
            name: user.username,
            displayName: user.username,
          },
          pubKeyCredParams: [{alg: -7, type: "public-key"}],
          authenticatorSelection: {
            authenticatorAttachment: "platform",
            userVerification: "required"
          },
          timeout: 60000,
          attestation: "direct"
        }
      });

      // Save biometric credential info
      const users = JSON.parse(localStorage.getItem('etf-users') || '[]');
      const userIndex = users.findIndex(u => u.id === user.id);
      
      if (userIndex !== -1) {
        users[userIndex].biometricEnabled = true;
        users[userIndex].credentialId = credential.id;
        localStorage.setItem('etf-users', JSON.stringify(users));
        
        const updatedUser = { ...user, biometricEnabled: true };
        setUser(updatedUser);
        localStorage.setItem('etf-current-user', JSON.stringify(updatedUser));
      }

      return credential;
    } catch (error) {
      throw new Error('Failed to enable biometric authentication');
    }
  };

  const disableBiometric = () => {
    const users = JSON.parse(localStorage.getItem('etf-users') || '[]');
    const userIndex = users.findIndex(u => u.id === user.id);
    
    if (userIndex !== -1) {
      users[userIndex].biometricEnabled = false;
      delete users[userIndex].credentialId;
      localStorage.setItem('etf-users', JSON.stringify(users));
      
      const updatedUser = { ...user, biometricEnabled: false };
      setUser(updatedUser);
      localStorage.setItem('etf-current-user', JSON.stringify(updatedUser));
    }
  };

  const loginWithBiometric = async () => {
    if (!('credentials' in navigator) || !('get' in navigator.credentials)) {
      throw new Error('Biometric authentication not supported');
    }

    try {
      const credential = await navigator.credentials.get({
        publicKey: {
          challenge: new Uint8Array(32),
          allowCredentials: [],
          userVerification: "required",
          timeout: 60000
        }
      });

      // Find user with matching credential
      const users = JSON.parse(localStorage.getItem('etf-users') || '[]');
      const user = users.find(u => u.credentialId === credential.id);
      
      if (!user) {
        throw new Error('Credential not found');
      }

      // Authenticate user
      const authToken = btoa(`${user.username}:${Date.now()}`);
      localStorage.setItem('etf-current-user', JSON.stringify(user));
      localStorage.setItem('etf-auth-token', authToken);
      
      setUser(user);
      setIsAuthenticated(true);
      
      return user;
    } catch (error) {
      throw new Error('Biometric authentication failed');
    }
  };

  const value = {
    user,
    isAuthenticated,
    isLoading,
    login,
    register,
    logout,
    changePin,
    enableBiometric,
    disableBiometric,
    loginWithBiometric
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};