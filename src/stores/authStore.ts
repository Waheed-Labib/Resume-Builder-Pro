import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import bcrypt from 'bcryptjs';
import type { User, UserSession } from '@/types/resume';

interface AuthState {
  users: User[];
  currentSession: UserSession | null;
  isAuthenticated: boolean;
  
  // Actions
  register: (username: string, password: string, passwordHint?: string) => Promise<{ success: boolean; error?: string }>;
  login: (username: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  getPasswordHint: (username: string) => string | null;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      users: [],
      currentSession: null,
      isAuthenticated: false,

      register: async (username: string, password: string, passwordHint?: string) => {
        const { users } = get();
        
        if (users.some(u => u.username.toLowerCase() === username.toLowerCase())) {
          return { success: false, error: 'Username already exists' };
        }

        if (username.length < 3) {
          return { success: false, error: 'Username must be at least 3 characters' };
        }

        if (password.length < 6) {
          return { success: false, error: 'Password must be at least 6 characters' };
        }

        const salt = bcrypt.genSaltSync(10);
        const passwordHash = bcrypt.hashSync(password, salt);

        const newUser: User = {
          id: crypto.randomUUID(),
          username,
          passwordHash,
          passwordHint,
          createdAt: new Date().toISOString(),
          lastLogin: new Date().toISOString(),
        };

        set({ users: [...users, newUser] });

        // Auto-login after registration
        const session: UserSession = {
          userId: newUser.id,
          username: newUser.username,
          loginTime: new Date().toISOString(),
        };

        set({ currentSession: session, isAuthenticated: true });

        return { success: true };
      },

      login: async (username: string, password: string) => {
        const { users } = get();
        
        const user = users.find(u => u.username.toLowerCase() === username.toLowerCase());
        
        if (!user) {
          return { success: false, error: 'User not found' };
        }

        const isValid = bcrypt.compareSync(password, user.passwordHash);
        
        if (!isValid) {
          return { success: false, error: 'Invalid password' };
        }

        // Update last login
        const updatedUsers = users.map(u => 
          u.id === user.id 
            ? { ...u, lastLogin: new Date().toISOString() }
            : u
        );

        const session: UserSession = {
          userId: user.id,
          username: user.username,
          loginTime: new Date().toISOString(),
        };

        set({ 
          users: updatedUsers,
          currentSession: session, 
          isAuthenticated: true 
        });

        return { success: true };
      },

      logout: () => {
        set({ currentSession: null, isAuthenticated: false });
      },

      getPasswordHint: (username: string) => {
        const { users } = get();
        const user = users.find(u => u.username.toLowerCase() === username.toLowerCase());
        return user?.passwordHint || null;
      },
    }),
    {
      name: 'resume-builder-auth',
    }
  )
);
