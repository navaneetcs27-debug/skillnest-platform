const API_BASE = (import.meta.env.VITE_API_URL || '/api').replace(/\/$/, '');
const TOKEN_KEY = 'skillnest_token';

export function getStoredToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setStoredToken(token) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
}

async function apiRequest(path, { method = 'GET', body, headers = {} } = {}) {
  const token = getStoredToken();
  const requestHeaders = {
    ...(body ? { 'Content-Type': 'application/json' } : {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...headers,
  };

  const response = await fetch(`${API_BASE}${path}`, {
    method,
    headers: requestHeaders,
    body: body ? JSON.stringify(body) : undefined,
  });

  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    if (!API_BASE.startsWith('http') && import.meta.env.PROD) {
      throw new Error(
        'Backend API URL is not configured. Set VITE_API_URL in Vercel Environment Variables to your deployed Express server URL.'
      );
    }
    throw new Error(`Unexpected response from API (${response.status}).`);
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.message || `Request failed (${response.status})`);
    error.status = response.status;
    throw error;
  }

  return data;
}

export const authApi = {
  register: (payload) => apiRequest('/auth/register', { method: 'POST', body: payload }),
  login: (payload) => apiRequest('/auth/login', { method: 'POST', body: payload }),
  me: () => apiRequest('/auth/me'),
};

export const coursesApi = {
  list: (params = {}) => {
    const query = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== '' && value !== 'All') {
        query.set(key, String(value));
      }
    });
    const suffix = query.toString() ? `?${query.toString()}` : '';
    return apiRequest(`/courses${suffix}`);
  },
  getById: (id) => apiRequest(`/courses/${id}`),
  create: (payload) => apiRequest('/courses', { method: 'POST', body: payload }),
  update: (id, payload) => apiRequest(`/courses/${id}`, { method: 'PUT', body: payload }),
  remove: (id) => apiRequest(`/courses/${id}`, { method: 'DELETE' }),
};

export const enrollmentsApi = {
  mine: () => apiRequest('/enrollments/me'),
  enroll: (courseId) => apiRequest(`/enrollments/${courseId}`, { method: 'POST' }),
  updateProgress: (courseId, payload) =>
    apiRequest(`/enrollments/${courseId}`, { method: 'PATCH', body: payload }),
  unenroll: (courseId) => apiRequest(`/enrollments/${courseId}`, { method: 'DELETE' }),
  adminStats: () => apiRequest('/enrollments/stats'),
};
