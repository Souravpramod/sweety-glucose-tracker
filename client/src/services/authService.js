
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

async function authRequest(endpoint, options = {}) {
  const response = await fetch(`${API_URL}/auth${endpoint}`, {
    ...options,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    const error = new Error(data.message || 'Something went wrong.');
    error.status = response.status;
    throw error;
  }

  return data;
}

export function signupUser(userData) {
  return authRequest('/signup', {
    method: 'POST',
    body: JSON.stringify(userData),
  });
}

export function loginUser(credentials) {
  return authRequest('/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  });
}

export function logoutUser() {
  return authRequest('/logout', {
    method: 'POST',
  });
}

export function getCurrentUser() {
  return authRequest('/me', {
    method: 'GET',
  });
}
