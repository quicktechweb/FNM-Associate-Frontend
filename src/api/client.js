const API_BASE = import.meta.env.VITE_API_URL || "";

export const ADMIN_TOKEN_KEY = "fnm_admin_token";

export function getAdminToken() {
  return localStorage.getItem(ADMIN_TOKEN_KEY) || "";
}

export function setAdminToken(token) {
  if (token) localStorage.setItem(ADMIN_TOKEN_KEY, token);
  else localStorage.removeItem(ADMIN_TOKEN_KEY);
}

async function request(path, options = {}, withAuth = false) {
  const headers = {
    ...(options.body instanceof FormData ? {} : { "Content-Type": "application/json" }),
    ...(options.headers || {}),
  };

  if (withAuth) {
    const token = getAdminToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    if (res.status === 401 && withAuth) {
      setAdminToken("");
    }
    throw new Error(data.message || `Request failed (${res.status})`);
  }
  return data;
}

export const publicApi = {
  getBootstrap: () => request("/api/public/bootstrap"),
  submitInquiry: (payload) =>
    request("/api/public/inquiries", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
};

export const adminApi = {
  login: (credentials) =>
    request("/api/admin/auth/login", {
      method: "POST",
      body: JSON.stringify(credentials),
    }),
  me: () => request("/api/admin/auth/me", {}, true),
  updateProfile: (payload) =>
    request("/api/admin/auth/profile", { method: "PUT", body: JSON.stringify(payload) }, true),
  changePassword: (payload) =>
    request(
      "/api/admin/auth/change-password",
      { method: "POST", body: JSON.stringify(payload) },
      true
    ),
  getDashboard: () => request("/api/admin/dashboard", {}, true),
  getSettings: () => request("/api/admin/settings", {}, true),
  updateSettings: (payload) =>
    request("/api/admin/settings", { method: "PUT", body: JSON.stringify(payload) }, true),
  uploadImage: (file) => {
    const formData = new FormData();
    formData.append("image", file);
    return request("/api/admin/upload", { method: "POST", body: formData }, true);
  },
  list: (resource) => request(`/api/admin/${resource}`, {}, true),
  create: (resource, payload) =>
    request(`/api/admin/${resource}`, { method: "POST", body: JSON.stringify(payload) }, true),
  update: (resource, id, payload) =>
    request(`/api/admin/${resource}/${id}`, { method: "PUT", body: JSON.stringify(payload) }, true),
  remove: (resource, id) =>
    request(`/api/admin/${resource}/${id}`, { method: "DELETE" }, true),
};
