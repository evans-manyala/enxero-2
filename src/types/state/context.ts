// ============================================================================
// CONTEXT TYPES
// ============================================================================

import { User } from '../auth/unifiedUser';

export interface AuthContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  isLoading: boolean;
  isAuthenticated: boolean;
  refreshUser: () => Promise<void>;
}

// VMS Context Types
export type VMSView = 'dashboard' | 'visitors' | 'passes' | 'settings' | 'analytics';

export interface VMSContextType {
  currentView: VMSView;
  setCurrentView: (view: VMSView) => void;
}
