const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export async function getDashboardStats() {
  const response = await fetch(`${API_URL}/dashboard`);
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || "Could not load dashboard");
  return data;
}
