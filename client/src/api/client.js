const TOKEN_KEY = "trackanywhere_token";

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
}

async function request(path, options = {}) {
  const token = getToken();
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {})
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(path, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export const api = {
  health: () => request("/api/health"),
  register: (payload) => request("/api/auth/register", { method: "POST", body: JSON.stringify(payload) }),
  login: (payload) => request("/api/auth/login", { method: "POST", body: JSON.stringify(payload) }),
  me: () => request("/api/auth/me"),
  getVehicles: () => request("/api/vehicles"),
  createVehicle: (payload) => request("/api/vehicles", { method: "POST", body: JSON.stringify(payload) }),
  updateVehicle: (id, payload) => request(`/api/vehicles/${id}`, { method: "PATCH", body: JSON.stringify(payload) }),
  deleteVehicle: (id) => request(`/api/vehicles/${id}`, { method: "DELETE" }),
  submitDemo: (payload) => request("/api/demos", { method: "POST", body: JSON.stringify(payload) }),
  getProducts: () => request("/api/catalog/products"),
  getProductById: (id) => request(`/api/catalog/products/${id}`)
};
