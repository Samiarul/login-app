import axios from "axios";

const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:8080/api/auth";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

// Attach the JWT token to every outgoing request, if we have one
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export async function login(username, password) {
  const response = await api.post("/login", { username, password });
  const { token, username: returnedUsername, email } = response.data;
  localStorage.setItem("token", token);
  localStorage.setItem("username", returnedUsername);
  localStorage.setItem("email", email);
  return response.data;
}

export async function register(username, email, password) {
  const response = await api.post("/register", { username, email, password });
  const { token, username: returnedUsername, email: returnedEmail } = response.data;
  localStorage.setItem("token", token);
  localStorage.setItem("username", returnedUsername);
  localStorage.setItem("email", returnedEmail);
  return response.data;
}

export async function forgotPassword(email) {
  const response = await api.post("/forgot-password", { email });
  return response.data;
}

export async function resetPassword(token, newPassword) {
  const response = await api.post("/reset-password", { token, newPassword });
  return response.data;
}

export function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("username");
  localStorage.removeItem("email");
}

export function isAuthenticated() {
  return Boolean(localStorage.getItem("token"));
}

export function getErrorMessage(error) {
  return error?.response?.data?.message || "Something went wrong. Please try again.";
}
