import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { login as loginService } from '../services/authService';

interface AuthContextType {
  login: (email: string, password: string) => Promise<{ token: string; user: any }>;
  logout: () => void;
  user: any | null;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType>({
  login: async () => ({ token: '', user: null }),
  logout: () => {},
  user: null,
  isAuthenticated: false,
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<any | null>(() => {
    const storedUser = localStorage.getItem('user');
    return storedUser ? JSON.parse(storedUser) : null;
  });

  useEffect(() => {
    if (!user && localStorage.getItem('user')) {
      setUser(JSON.parse(localStorage.getItem('user')!));
    }
  }, [user]);

  const login = async (email: string, password: string) => {
    try {
      const data = await loginService(email, password);
      if (data && typeof data === 'object' && 'token' in data && 'user' in data) {
        setUser(data.user);
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        return data;
      } else {
        throw new Error('Invalid login response');
      }
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  const isAuthenticated = Boolean(user && localStorage.getItem('token'));

  return (
    <AuthContext.Provider value={{ login, logout, user, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
