# Secure Authentication System

This project implements a comprehensive secure authentication system with encrypted local storage and JWT token management.

## Features

- 🔐 **Encrypted Local Storage**: Sensitive data is encrypted using Web Crypto API
- 🔄 **Automatic Token Refresh**: Tokens are automatically refreshed before expiration
- 🛡️ **Authentication Middleware**: Easy-to-use middleware for protecting API routes
- 🔒 **Secure Token Management**: Comprehensive token lifecycle management
- 📱 **Device Fingerprinting**: Additional security layer using device characteristics
- ⚡ **Performance Optimized**: Efficient token validation and storage

## Components

### 1. Secure Storage (`src/lib/secureStorage.js`)

Encrypts sensitive data using AES-GCM encryption with PBKDF2 key derivation.

```javascript
import secureStorage from '@/lib/secureStorage';

// Store encrypted data
await secureStorage.setSecureItem('key', { sensitive: 'data' });

// Retrieve decrypted data
const data = await secureStorage.getSecureItem('key');

// Remove encrypted data
secureStorage.removeSecureItem('key');
```

### 2. Token Manager (`src/lib/tokenManager.js`)

Handles JWT token lifecycle including storage, validation, and refresh.

```javascript
import tokenManager from '@/lib/tokenManager';

// Store authentication tokens
await tokenManager.storeTokens({
  token: 'jwt-token',
  refreshToken: 'refresh-token',
  user: { id: 1, email: 'admin@example.com' },
  expiresIn: 28800 // 8 hours
});

// Get valid token (auto-refreshes if needed)
const token = await tokenManager.getValidToken();

// Make authenticated requests
const response = await tokenManager.authenticatedRequest('/api/protected', {
  method: 'POST',
  body: JSON.stringify({ data: 'example' })
});
```

### 3. Authentication Middleware (`src/lib/authMiddleware.js`)

Provides middleware for protecting API routes with various options.

```javascript
import { withAdminAuth, withAuth, compose } from '@/lib/authMiddleware';

// Admin-only route
export const GET = withAdminAuth(async (request) => {
  const { user } = request; // Access authenticated user
  return NextResponse.json({ user });
});

// Custom authentication with role checking
export const POST = withAuth(async (request) => {
  // Handler logic
}, { role: 'admin' });

// Combined middleware
const protectedHandler = compose(
  withLogging,
  withCORS,
  withRateLimit,
  withAdminAuth
)(handler);
```

### 4. Authentication Store (`src/store/authStore.js`)

Zustand store for managing authentication state with secure token handling.

```javascript
import { useAuthStore } from '@/store/authStore';

const { login, logout, isAuthed, user, loading } = useAuthStore();

// Login
await login({ email: 'admin@example.com', password: 'password' });

// Logout
logout();

// Check authentication status
if (isAuthed) {
  console.log('User is authenticated:', user);
}
```

### 5. Authentication Hook (`src/hooks/useAuth.js`)

React hook providing authentication utilities and automatic session management.

```javascript
import { useAuth } from '@/hooks/useAuth';

function MyComponent() {
  const {
    isAuthed,
    user,
    login,
    logout,
    authenticatedRequest,
    getCurrentToken
  } = useAuth();

  // Make authenticated API calls
  const fetchData = async () => {
    try {
      const response = await authenticatedRequest('/api/protected-data');
      const data = await response.json();
      console.log(data);
    } catch (error) {
      console.error('Request failed:', error);
    }
  };

  return (
    <div>
      {isAuthed ? (
        <div>
          <p>Welcome, {user?.email}!</p>
          <button onClick={logout}>Logout</button>
        </div>
      ) : (
        <LoginForm onSubmit={login} />
      )}
    </div>
  );
}
```

## API Endpoints

### Authentication Endpoints

- `POST /api/admin/login` - Admin login
- `POST /api/auth/refresh` - Token refresh

### Protected Endpoints

All protected endpoints require a valid JWT token in the Authorization header:

```
Authorization: Bearer <jwt-token>
```

## Security Features

### 1. Encrypted Storage
- Uses AES-GCM encryption with 256-bit keys
- PBKDF2 key derivation with 100,000 iterations
- Device fingerprinting for additional security
- Automatic fallback to regular localStorage if encryption fails

### 2. Token Security
- JWT tokens with configurable expiration
- Separate refresh tokens for extended sessions
- Automatic token refresh before expiration
- Secure token storage and retrieval

### 3. Request Security
- Automatic token injection in authenticated requests
- Token refresh on 401 responses
- Request retry with new tokens
- Comprehensive error handling

### 4. Middleware Security
- Role-based access control
- Rate limiting capabilities
- Request logging and monitoring
- CORS configuration

## Environment Variables

```env
JWT_SECRET=your-secret-key-here
JWT_EXPIRES_IN=28800  # 8 hours in seconds
```

## Usage Examples

### Protecting an API Route

```javascript
// src/app/api/admin/dashboard/route.js
import { withAdminAuth } from '@/lib/authMiddleware';

async function handler(request) {
  const { user } = request;
  
  return NextResponse.json({
    message: 'Admin dashboard data',
    user: user.email,
    timestamp: new Date().toISOString()
  });
}

export const GET = withAdminAuth(handler);
```

### Using Authentication in Components

```javascript
// src/components/AdminPanel.jsx
import { useAuth } from '@/hooks/useAuth';

export default function AdminPanel() {
  const { isAuthed, user, authenticatedRequest, loading } = useAuth();

  const fetchAdminData = async () => {
    try {
      const response = await authenticatedRequest('/api/admin/dashboard');
      const data = await response.json();
      console.log('Admin data:', data);
    } catch (error) {
      console.error('Failed to fetch admin data:', error);
    }
  };

  if (loading) return <div>Loading...</div>;
  
  if (!isAuthed) {
    return <div>Please log in to access admin panel</div>;
  }

  return (
    <div>
      <h1>Admin Panel</h1>
      <p>Welcome, {user?.email}</p>
      <button onClick={fetchAdminData}>Load Dashboard</button>
    </div>
  );
}
```

### Custom Authentication Logic

```javascript
// Custom authentication with additional checks
import { withAuth } from '@/lib/authMiddleware';

async function customHandler(request) {
  const { user } = request;
  
  // Additional business logic
  if (user.email.endsWith('@admin.com')) {
    return NextResponse.json({ message: 'Super admin access' });
  }
  
  return NextResponse.json({ message: 'Regular admin access' });
}

export const GET = withAuth(customHandler, { role: 'admin' });
```

## Best Practices

1. **Always use HTTPS** in production for secure token transmission
2. **Set appropriate token expiration times** based on your security requirements
3. **Implement proper error handling** for authentication failures
4. **Use the authentication middleware** for all protected routes
5. **Monitor authentication logs** for suspicious activity
6. **Regularly rotate JWT secrets** in production
7. **Implement proper logout** to clear all stored tokens

## Troubleshooting

### Common Issues

1. **"Secure storage not available"**: Browser doesn't support Web Crypto API
   - Solution: System automatically falls back to regular localStorage

2. **Token refresh failures**: Network issues or invalid refresh token
   - Solution: User will be logged out and redirected to login

3. **Authentication middleware errors**: Missing or invalid tokens
   - Solution: Check token format and ensure proper Authorization header

### Debug Mode

Enable debug logging by setting:

```javascript
// In your app
localStorage.setItem('debug_auth', 'true');
```

This will log detailed authentication information to the console.
