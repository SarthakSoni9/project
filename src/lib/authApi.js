import { apiFetch } from "./apiBase";

const TOKEN_KEY = "career-guidance-auth-token";
const USER_KEY = "career-guidance-current-user";

function getAuthHeaders(token) {
  return token
    ? {
        Authorization: `Bearer ${token}`,
      }
    : {};
}

async function parseResponse(response) {
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(data.error ?? "Request failed.");
    error.status = response.status;
    throw error;
  }

  return data;
}

export function getStoredToken() {
  return window.localStorage.getItem(TOKEN_KEY);
}

export function persistToken(token) {
  window.localStorage.setItem(TOKEN_KEY, token);
}

export function getStoredUser() {
  const rawUser = window.localStorage.getItem(USER_KEY);

  if (!rawUser) {
    return null;
  }

  try {
    return JSON.parse(rawUser);
  } catch {
    clearStoredUser();
    return null;
  }
}

export function persistUser(user) {
  window.localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function clearStoredToken() {
  window.localStorage.removeItem(TOKEN_KEY);
}

export function clearStoredUser() {
  window.localStorage.removeItem(USER_KEY);
}

export async function registerUser(payload) {
  const response = await apiFetch("/api/auth/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  return parseResponse(response);
}

export async function loginUser(payload) {
  const response = await apiFetch("/api/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  return parseResponse(response);
}

export async function fetchCurrentUser(token) {
  const response = await apiFetch("/api/auth/me", {
    headers: {
      ...getAuthHeaders(token),
    },
  });

  return parseResponse(response);
}

export async function updateUserStream({ token, stream }) {
  const response = await apiFetch("/api/profile/stream", {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeaders(token),
    },
    body: JSON.stringify({ stream }),
  });

  return parseResponse(response);
}
