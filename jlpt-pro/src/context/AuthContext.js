import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  getSession, saveSession, clearSession,
  loginUser, registerUser, saveAccount,
} from '../utils/storage';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getSession().then((session) => {
      setUser(session);
      setLoading(false);
    });
  }, []);

  async function login(email, password) {
    await loginUser(email, password);
    const session = { email, name: email.split('@')[0] };
    await saveSession(session);
    setUser(session);
  }

  async function register(email, password) {
    await registerUser(email, password);
    const name = email.split('@')[0];
    const session = { email, name };
    await saveSession(session);
    await saveAccount({ name, email, targetLevel: 'N3' });
    setUser(session);
  }

  async function logout() {
    await clearSession();
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
