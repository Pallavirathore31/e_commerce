/**
 * Token Manager
 * Handles JWT token lifecycle including storage, validation, and refresh
 */

import secureStorage from './secureStorage';

class TokenManager {
  constructor() {
    this.tokenKey = 'auth_token';
    this.refreshTokenKey = 'refresh_token';
    this.userKey = 'user_data';
    this.tokenExpiryKey = 'token_expiry';
  }

  /**
   * Store authentication tokens securely
   */
  async storeTokens(tokenData) {
    const { token, refreshToken, user, expiresIn } = tokenData;
    
    if (!secureStorage.isSecureStorageAvailable()) {
      console.warn('Secure storage not available, falling back to localStorage');
      return this.storeTokensFallback(tokenData);
    }

    try {
      const expiryTime = Date.now() + (expiresIn * 1000);
      
      await Promise.all([
        secureStorage.setSecureItem(this.tokenKey, token),
        secureStorage.setSecureItem(this.refreshTokenKey, refreshToken),
        secureStorage.setSecureItem(this.userKey, user),
        secureStorage.setSecureItem(this.tokenExpiryKey, expiryTime)
      ]);

      return true;
    } catch (error) {
      console.error('Failed to store tokens securely:', error);
      return this.storeTokensFallback(tokenData);
    }
  }

  /**
   * Fallback to regular localStorage if secure storage fails
   */
  storeTokensFallback(tokenData) {
    if (typeof window === 'undefined') return false;
    
    try {
      const { token, refreshToken, user, expiresIn } = tokenData;
      const expiryTime = Date.now() + (expiresIn * 1000);
      
      localStorage.setItem(this.tokenKey, token);
      localStorage.setItem(this.refreshTokenKey, refreshToken);
      localStorage.setItem(this.userKey, JSON.stringify(user));
      localStorage.setItem(this.tokenExpiryKey, expiryTime.toString());
      
      return true;
    } catch (error) {
      console.error('Failed to store tokens:', error);
      return false;
    }
  }

  /**
   * Retrieve stored tokens
   */
  async getTokens() {
    if (!secureStorage.isSecureStorageAvailable()) {
      return this.getTokensFallback();
    }

    try {
      const [token, refreshToken, user, expiryTime] = await Promise.all([
        secureStorage.getSecureItem(this.tokenKey),
        secureStorage.getSecureItem(this.refreshTokenKey),
        secureStorage.getSecureItem(this.userKey),
        secureStorage.getSecureItem(this.tokenExpiryKey)
      ]);

      if (!token || !refreshToken || !user || !expiryTime) {
        return null;
      }

      return {
        token,
        refreshToken,
        user,
        expiryTime
      };
    } catch (error) {
      console.error('Failed to retrieve tokens:', error);
      return this.getTokensFallback();
    }
  }

  /**
   * Fallback token retrieval
   */
  getTokensFallback() {
    if (typeof window === 'undefined') return null;
    
    try {
      const token = localStorage.getItem(this.tokenKey);
      const refreshToken = localStorage.getItem(this.refreshTokenKey);
      const userStr = localStorage.getItem(this.userKey);
      const expiryTimeStr = localStorage.getItem(this.tokenExpiryKey);

      if (!token || !refreshToken || !userStr || !expiryTimeStr) {
        return null;
      }

      return {
        token,
        refreshToken,
        user: JSON.parse(userStr),
        expiryTime: parseInt(expiryTimeStr)
      };
    } catch (error) {
      console.error('Failed to retrieve tokens from fallback:', error);
      return null;
    }
  }

  /**
   * Check if token is expired
   */
  isTokenExpired(expiryTime) {
    const now = Date.now();
    const bufferTime = 5 * 60 * 1000; // 5 minutes buffer
    return now >= (expiryTime - bufferTime);
  }

  /**
   * Get valid token (refresh if needed)
   */
  async getValidToken() {
    const tokens = await this.getTokens();
    
    if (!tokens) {
      return null;
    }

    const { token, refreshToken, expiryTime } = tokens;

    // If token is not expired, return it
    if (!this.isTokenExpired(expiryTime)) {
      return token;
    }

    // Token is expired, try to refresh
    try {
      const newTokenData = await this.refreshToken(refreshToken);
      if (newTokenData) {
        await this.storeTokens(newTokenData);
        return newTokenData.token;
      }
    } catch (error) {
      console.error('Token refresh failed:', error);
    }

    // Refresh failed, clear tokens
    await this.clearTokens();
    return null;
  }

  /**
   * Refresh token using refresh token
   */
  async refreshToken(refreshToken) {
    try {
      const response = await fetch('/api/auth/refresh', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ refreshToken }),
      });

      if (!response.ok) {
        throw new Error('Token refresh failed');
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Token refresh error:', error);
      throw error;
    }
  }

  /**
   * Clear all stored tokens
   */
  async clearTokens() {
    if (!secureStorage.isSecureStorageAvailable()) {
      return this.clearTokensFallback();
    }

    try {
      await Promise.all([
        secureStorage.removeSecureItem(this.tokenKey),
        secureStorage.removeSecureItem(this.refreshTokenKey),
        secureStorage.removeSecureItem(this.userKey),
        secureStorage.removeSecureItem(this.tokenExpiryKey)
      ]);
    } catch (error) {
      console.error('Failed to clear secure tokens:', error);
      this.clearTokensFallback();
    }
  }

  /**
   * Fallback token clearing
   */
  clearTokensFallback() {
    if (typeof window === 'undefined') return;
    
    try {
      localStorage.removeItem(this.tokenKey);
      localStorage.removeItem(this.refreshTokenKey);
      localStorage.removeItem(this.userKey);
      localStorage.removeItem(this.tokenExpiryKey);
    } catch (error) {
      console.error('Failed to clear tokens:', error);
    }
  }

  /**
   * Get current user data
   */
  async getCurrentUser() {
    const tokens = await this.getTokens();
    return tokens?.user || null;
  }

  /**
   * Check if user is authenticated
   */
  async isAuthenticated() {
    const token = await this.getValidToken();
    return !!token;
  }

  /**
   * Make authenticated API request
   */
  async authenticatedRequest(url, options = {}) {
    const token = await this.getValidToken();
    
    if (!token) {
      throw new Error('No valid authentication token');
    }

    const headers = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
      ...options.headers,
    };

    const response = await fetch(url, {
      ...options,
      headers,
    });

    // If token is invalid, try to refresh once
    if (response.status === 401) {
      const tokens = await this.getTokens();
      if (tokens?.refreshToken) {
        try {
          const newTokenData = await this.refreshToken(tokens.refreshToken);
          await this.storeTokens(newTokenData);
          
          // Retry the request with new token
          const retryHeaders = {
            ...headers,
            'Authorization': `Bearer ${newTokenData.token}`,
          };
          
          return fetch(url, {
            ...options,
            headers: retryHeaders,
          });
        } catch (error) {
          console.error('Token refresh failed during request:', error);
          await this.clearTokens();
        }
      }
    }

    return response;
  }
}

// Create singleton instance
const tokenManager = new TokenManager();

export default tokenManager;

// Convenience functions
export const storeTokens = (tokenData) => tokenManager.storeTokens(tokenData);
export const getValidToken = () => tokenManager.getValidToken();
export const clearTokens = () => tokenManager.clearTokens();
export const getCurrentUser = () => tokenManager.getCurrentUser();
export const isAuthenticated = () => tokenManager.isAuthenticated();
export const authenticatedRequest = (url, options) => tokenManager.authenticatedRequest(url, options);
