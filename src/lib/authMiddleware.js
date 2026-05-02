/**
 * Authentication Middleware
 * Provides authentication and authorization for API routes
 */

import { NextResponse } from "next/server";
import { verifyJwt } from "@/lib/auth";
import { getPool } from "@/lib/db";

/**
 * Extract token from Authorization header
 */
function extractToken(request) {
  const authHeader = request.headers.get('authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  return authHeader.substring(7);
}

/**
 * Verify JWT token and get user info
 */
async function verifyToken(token) {
  try {
    const decoded = verifyJwt(token);
    
    // Verify admin still exists and is active
    const pool = getPool();
    const [rows] = await pool.execute(
      "SELECT id, email, is_active FROM admins WHERE id = ? AND is_active = 1 LIMIT 1",
      [decoded.sub]
    );

    if (!rows || rows.length === 0) {
      return null;
    }

    const admin = rows[0];
    return {
      id: admin.id,
      email: admin.email,
      role: decoded.role || 'admin'
    };
  } catch (error) {
    console.error('Token verification failed:', error);
    return null;
  }
}

/**
 * Authentication middleware factory
 */
export function withAuth(handler, options = {}) {
  return async function(request, context) {
    try {
      // Extract token
      const token = extractToken(request);
      if (!token) {
        return NextResponse.json(
          { error: "Authentication required" }, 
          { status: 401 }
        );
      }

      // Verify token and get user
      const user = await verifyToken(token);
      if (!user) {
        return NextResponse.json(
          { error: "Invalid or expired token" }, 
          { status: 401 }
        );
      }

      // Check role if specified
      if (options.role && user.role !== options.role) {
        return NextResponse.json(
          { error: "Insufficient permissions" }, 
          { status: 403 }
        );
      }

      // Add user to request context
      request.user = user;
      
      // Call the original handler
      return handler(request, context);
    } catch (error) {
      console.error('Auth middleware error:', error);
      return NextResponse.json(
        { error: "Authentication error" }, 
        { status: 500 }
      );
    }
  };
}

/**
 * Optional authentication middleware (doesn't fail if no token)
 */
export function withOptionalAuth(handler) {
  return async function(request, context) {
    try {
      const token = extractToken(request);
      if (token) {
        const user = await verifyToken(token);
        if (user) {
          request.user = user;
        }
      }
      
      return handler(request, context);
    } catch (error) {
      console.error('Optional auth middleware error:', error);
      // Continue without authentication
      return handler(request, context);
    }
  };
}

/**
 * Admin-only middleware
 */
export function withAdminAuth(handler) {
  return withAuth(handler, { role: 'admin' });
}

/**
 * Rate limiting middleware
 */
export function withRateLimit(handler, options = {}) {
  const {
    windowMs = 15 * 60 * 1000, // 15 minutes
    max = 100, // limit each IP to 100 requests per windowMs
    keyGenerator = (request) => request.ip || 'unknown'
  } = options;

  const requests = new Map();

  return async function(request, context) {
    const key = keyGenerator(request);
    const now = Date.now();
    const windowStart = now - windowMs;

    // Clean old entries
    for (const [k, v] of requests.entries()) {
      if (v.timestamp < windowStart) {
        requests.delete(k);
      }
    }

    // Check current request
    const current = requests.get(key);
    if (current) {
      if (current.count >= max) {
        return NextResponse.json(
          { error: "Too many requests" },
          { status: 429 }
        );
      }
      current.count++;
    } else {
      requests.set(key, { count: 1, timestamp: now });
    }

    return handler(request, context);
  };
}

/**
 * CORS middleware
 */
export function withCORS(handler, options = {}) {
  const {
    origin = '*',
    methods = ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    headers = ['Content-Type', 'Authorization'],
    credentials = false
  } = options;

  return async function(request, context) {
    // Handle preflight requests
    if (request.method === 'OPTIONS') {
      return new NextResponse(null, {
        status: 200,
        headers: {
          'Access-Control-Allow-Origin': origin,
          'Access-Control-Allow-Methods': methods.join(', '),
          'Access-Control-Allow-Headers': headers.join(', '),
          'Access-Control-Allow-Credentials': credentials.toString(),
        },
      });
    }

    const response = await handler(request, context);
    
    // Add CORS headers to response
    response.headers.set('Access-Control-Allow-Origin', origin);
    response.headers.set('Access-Control-Allow-Methods', methods.join(', '));
    response.headers.set('Access-Control-Allow-Headers', headers.join(', '));
    response.headers.set('Access-Control-Allow-Credentials', credentials.toString());

    return response;
  };
}

/**
 * Request logging middleware
 */
export function withLogging(handler, options = {}) {
  const { logBody = false, logHeaders = false } = options;

  return async function(request, context) {
    const start = Date.now();
    const { method, url } = request;
    
    let logData = {
      method,
      url,
      timestamp: new Date().toISOString(),
    };

    if (logHeaders) {
      logData.headers = Object.fromEntries(request.headers.entries());
    }

    if (logBody && ['POST', 'PUT', 'PATCH'].includes(method)) {
      try {
        const body = await request.clone().json();
        logData.body = body;
      } catch (error) {
        logData.bodyError = 'Failed to parse body';
      }
    }

    console.log('API Request:', logData);

    const response = await handler(request, context);
    
    const duration = Date.now() - start;
    console.log('API Response:', {
      method,
      url,
      status: response.status,
      duration: `${duration}ms`,
    });

    return response;
  };
}

/**
 * Combine multiple middleware functions
 */
export function compose(...middlewares) {
  return middlewares.reduce((acc, middleware) => {
    return (handler) => middleware(acc(handler));
  }, (handler) => handler);
}

// Common middleware combinations
export const authMiddleware = compose(withLogging, withCORS, withAdminAuth);
export const publicMiddleware = compose(withLogging, withCORS);
export const rateLimitedAuth = compose(withLogging, withCORS, withRateLimit, withAdminAuth);
