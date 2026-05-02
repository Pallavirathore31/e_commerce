/**
 * Secure Storage Utilities
 * Provides encrypted local storage for sensitive data like authentication tokens
 */

// Simple encryption/decryption using Web Crypto API
class SecureStorage {
  constructor() {
    this.keyPrefix = 'lanamai_secure_';
    this.algorithm = 'AES-GCM';
    this.keyLength = 256;
  }

  /**
   * Generate a key from a password using PBKDF2
   */
  async deriveKey(password, salt) {
    const encoder = new TextEncoder();
    const keyMaterial = await crypto.subtle.importKey(
      'raw',
      encoder.encode(password),
      { name: 'PBKDF2' },
      false,
      ['deriveBits', 'deriveKey']
    );

    return crypto.subtle.deriveKey(
      {
        name: 'PBKDF2',
        salt: salt,
        iterations: 100000,
        hash: 'SHA-256',
      },
      keyMaterial,
      { name: this.algorithm, length: this.keyLength },
      false,
      ['encrypt', 'decrypt']
    );
  }

  /**
   * Generate a random salt
   */
  generateSalt() {
    return crypto.getRandomValues(new Uint8Array(16));
  }

  /**
   * Generate a random IV
   */
  generateIV() {
    return crypto.getRandomValues(new Uint8Array(12));
  }

  /**
   * Encrypt data
   */
  async encrypt(data, password) {
    try {
      const encoder = new TextEncoder();
      const salt = this.generateSalt();
      const iv = this.generateIV();
      
      const key = await this.deriveKey(password, salt);
      const encrypted = await crypto.subtle.encrypt(
        {
          name: this.algorithm,
          iv: iv,
        },
        key,
        encoder.encode(data)
      );

      // Combine salt + iv + encrypted data
      const combined = new Uint8Array(salt.length + iv.length + encrypted.byteLength);
      combined.set(salt, 0);
      combined.set(iv, salt.length);
      combined.set(new Uint8Array(encrypted), salt.length + iv.length);

      return btoa(String.fromCharCode(...combined));
    } catch (error) {
      console.error('Encryption failed:', error);
      throw new Error('Failed to encrypt data');
    }
  }

  /**
   * Decrypt data
   */
  async decrypt(encryptedData, password) {
    try {
      const decoder = new TextDecoder();
      const combined = new Uint8Array(
        atob(encryptedData)
          .split('')
          .map(char => char.charCodeAt(0))
      );

      const salt = combined.slice(0, 16);
      const iv = combined.slice(16, 28);
      const encrypted = combined.slice(28);

      const key = await this.deriveKey(password, salt);
      const decrypted = await crypto.subtle.decrypt(
        {
          name: this.algorithm,
          iv: iv,
        },
        key,
        encrypted
      );

      return decoder.decode(decrypted);
    } catch (error) {
      console.error('Decryption failed:', error);
      throw new Error('Failed to decrypt data');
    }
  }

  /**
   * Get device fingerprint for additional security
   */
  getDeviceFingerprint() {
    if (typeof window === 'undefined') return 'server';
    
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    ctx.textBaseline = 'top';
    ctx.font = '14px Arial';
    ctx.fillText('Device fingerprint', 2, 2);
    
    const fingerprint = [
      navigator.userAgent,
      navigator.language,
      screen.width + 'x' + screen.height,
      new Date().getTimezoneOffset(),
      canvas.toDataURL()
    ].join('|');
    
    return btoa(fingerprint).slice(0, 32);
  }

  /**
   * Store encrypted data
   */
  async setSecureItem(key, value) {
    if (typeof window === 'undefined') return false;
    
    try {
      const deviceFingerprint = this.getDeviceFingerprint();
      const encrypted = await this.encrypt(JSON.stringify(value), deviceFingerprint);
      localStorage.setItem(this.keyPrefix + key, encrypted);
      return true;
    } catch (error) {
      console.error('Failed to store secure item:', error);
      return false;
    }
  }

  /**
   * Retrieve and decrypt data
   */
  async getSecureItem(key) {
    if (typeof window === 'undefined') return null;
    
    try {
      const encrypted = localStorage.getItem(this.keyPrefix + key);
      if (!encrypted) return null;
      
      const deviceFingerprint = this.getDeviceFingerprint();
      const decrypted = await this.decrypt(encrypted, deviceFingerprint);
      return JSON.parse(decrypted);
    } catch (error) {
      console.error('Failed to retrieve secure item:', error);
      // Clear corrupted data
      this.removeSecureItem(key);
      return null;
    }
  }

  /**
   * Remove secure item
   */
  removeSecureItem(key) {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(this.keyPrefix + key);
  }

  /**
   * Clear all secure items
   */
  clearSecureItems() {
    if (typeof window === 'undefined') return;
    
    const keys = Object.keys(localStorage);
    keys.forEach(key => {
      if (key.startsWith(this.keyPrefix)) {
        localStorage.removeItem(key);
      }
    });
  }

  /**
   * Check if secure storage is available
   */
  isSecureStorageAvailable() {
    return typeof window !== 'undefined' && 
           typeof crypto !== 'undefined' && 
           crypto.subtle && 
           typeof localStorage !== 'undefined';
  }
}

// Create singleton instance
const secureStorage = new SecureStorage();

export default secureStorage;

// Convenience functions
export const setSecureItem = (key, value) => secureStorage.setSecureItem(key, value);
export const getSecureItem = (key) => secureStorage.getSecureItem(key);
export const removeSecureItem = (key) => secureStorage.removeSecureItem(key);
export const clearSecureItems = () => secureStorage.clearSecureItems();
export const isSecureStorageAvailable = () => secureStorage.isSecureStorageAvailable();
