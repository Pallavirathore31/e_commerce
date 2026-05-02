import { useEffect } from 'react';
import { useAuthStore } from '@/store/authStore';
import tokenManager from '@/lib/tokenManager';

export function useAuth() {
  const {
    loading,
    error,
    isAuthed,
    token,
    user,
    login,
    logout,
    restoreSession,
    checkAuthStatus,
    getValidToken
  } = useAuthStore();

  // Restore session on mount
  useEffect(() => {
    restoreSession();
  }, [restoreSession]);

  // Check auth status periodically
  useEffect(() => {
    if (isAuthed) {
      const interval = setInterval(async () => {
        await checkAuthStatus();
      }, 5 * 60 * 1000); // Check every 5 minutes

      return () => clearInterval(interval);
    }
  }, [isAuthed, checkAuthStatus]);

  // Make authenticated API requests
  const authenticatedRequest = async (url, options = {}) => {
    try {
      return await tokenManager.authenticatedRequest(url, options);
    } catch (error) {
      console.error('Authenticated request failed:', error);
      throw error;
    }
  };

  // Get current valid token
  const getCurrentToken = async () => {
    try {
      return await getValidToken();
    } catch (error) {
      console.error('Failed to get current token:', error);
      return null;
    }
  };

  return {
    // State
    loading,
    error,
    isAuthed,
    token,
    user,
    
    // Actions
    login,
    logout,
    
    // Utilities
    authenticatedRequest,
    getCurrentToken,
    checkAuthStatus,
    
    // Token manager utilities
    isAuthenticated: () => tokenManager.isAuthenticated(),
    getCurrentUser: () => tokenManager.getCurrentUser(),
  };
}
