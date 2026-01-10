import { create } from 'zustand';

/**
 * Represents the shape of the authenticated user.
 */
interface User {
  name: string;
}

/**
 * Represents the state and actions for the authentication store.
 */
interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  /**
   * Logs the user in.
   * @param user - The user object to store.
   */
  login: (user: User) => void;
  /**
   * Logs the user out.
   */
  logout: () => void;
}

/**
 * A Zustand store for managing authentication state.
 */
const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  user: null,
  login: (user) => set({ isAuthenticated: true, user }),
  logout: () => set({ isAuthenticated: false, user: null }),
}));

export default useAuthStore;
