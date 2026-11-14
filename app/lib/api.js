// Emperor Smart Solutions Unified API Client

export const API_BASE_URL = typeof window !== 'undefined'
  ? (process.env.NEXT_PUBLIC_API_URL || '/api/v1')
  : (process.env.INTERNAL_API_URL || 'http://localhost:4000/api/v1');

export function getStoredTokens() {
  if (typeof window === 'undefined') return { accessToken: null, refreshToken: null };
  try {
    const access = localStorage.getItem('emperor_admin_access_token');
    const refresh = localStorage.getItem('emperor_admin_refresh_token');
    return { accessToken: access, refreshToken: refresh };
  } catch {
    return { accessToken: null, refreshToken: null };
  }
}

export function getStoredUser() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem('emperor_admin_user');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function setStoredAuth(data) {
  if (typeof window === 'undefined') return;
  try {
    if (data.accessToken) {
      localStorage.setItem('emperor_admin_access_token', data.accessToken);
      document.cookie = `emperor_admin_session=1; path=/; max-age=86400; SameSite=Lax`;
    }
    if (data.refreshToken) {
      localStorage.setItem('emperor_admin_refresh_token', data.refreshToken);
    }
    if (data.user) {
      localStorage.setItem('emperor_admin_user', JSON.stringify(data.user));
    }
  } catch (err) {
    console.warn('Failed to save auth to storage:', err);
  }
}

export function clearStoredAuth() {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem('emperor_admin_access_token');
    localStorage.removeItem('emperor_admin_refresh_token');
    localStorage.removeItem('emperor_admin_user');
    document.cookie = 'emperor_admin_session=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
  } catch (err) {
    console.warn('Failed to clear storage:', err);
  }
}

export async function apiRequest(endpoint, options = {}) {
  const url = endpoint.startsWith('http') ? endpoint : `${API_BASE_URL}${endpoint.startsWith('/') ? '' : '/'}${endpoint}`;
  
  const headers = { ...options.headers };
  const { accessToken } = getStoredTokens();
  
  if (accessToken && !headers['Authorization']) {
    headers['Authorization'] = `Bearer ${accessToken}`;
  }

  // Do not set Content-Type if sending FormData (browser automatically sets boundary)
  if (!(options.body instanceof FormData) && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }

  let response = await fetch(url, {
    ...options,
    headers,
  });

  // Token refresh logic if 401 Unauthorized
  if (response.status === 401 && !endpoint.includes('/auth/login') && !endpoint.includes('/auth/refresh')) {
    const { refreshToken } = getStoredTokens();
    if (refreshToken) {
      try {
        const refreshRes = await fetch(`${API_BASE_URL}/auth/refresh`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ refreshToken }),
        });

        if (refreshRes.ok) {
          const newTokens = await refreshRes.json();
          setStoredAuth(newTokens);
          headers['Authorization'] = `Bearer ${newTokens.accessToken}`;
          response = await fetch(url, { ...options, headers });
        } else {
          clearStoredAuth();
          if (typeof window !== 'undefined' && window.location.pathname.startsWith('/admin') && window.location.pathname !== '/admin/login') {
            window.location.href = '/admin/login';
          }
        }
      } catch {
        clearStoredAuth();
      }
    }
  }

  // Check content type for CSV export or JSON
  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('text/csv')) {
    return response.text();
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const errorMessage = data?.message || response.statusText || 'An error occurred during request';
    const error = new Error(Array.isArray(errorMessage) ? errorMessage.join(', ') : errorMessage);
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data;
}
