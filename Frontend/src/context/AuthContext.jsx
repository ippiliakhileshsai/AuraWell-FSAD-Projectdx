import React, { createContext, useContext, useState, useEffect } from 'react';
import { USERS_DB } from '../data/mockData';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('mindhaven_user');
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        localStorage.removeItem('mindhaven_user');
      }
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    const found = USERS_DB.find(u => u.email === email && u.password === password);
    if (found) {
      const userData = { id: found.id, email: found.email, name: found.name, role: found.role, preferences: found.preferences };
      setUser(userData);
      localStorage.setItem('mindhaven_user', JSON.stringify(userData));
      return { success: true, user: userData };
    }
    return { success: false, error: 'Invalid email or password' };
  };

  const signup = (name, email, password) => {
    const exists = USERS_DB.find(u => u.email === email);
    if (exists) return { success: false, error: 'Account already exists' };
    
    const newUser = {
      id: String(Date.now()),
      email,
      password,
      name,
      role: 'student',
      preferences: null,
    };
    USERS_DB.push(newUser);
    const userData = { id: newUser.id, email, name, role: 'student', preferences: null };
    setUser(userData);
    localStorage.setItem('mindhaven_user', JSON.stringify(userData));
    return { success: true, user: userData };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('mindhaven_user');
  };

  const updatePreferences = (prefs) => {
    const updated = { ...user, preferences: prefs };
    setUser(updated);
    localStorage.setItem('mindhaven_user', JSON.stringify(updated));
  };

  const hasSeenIntro = () => localStorage.getItem('mindhaven_intro_seen') === 'true';
  const markIntroSeen = () => localStorage.setItem('mindhaven_intro_seen', 'true');

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout, updatePreferences, hasSeenIntro, markIntroSeen }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
