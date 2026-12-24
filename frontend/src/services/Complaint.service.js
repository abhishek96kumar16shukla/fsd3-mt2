const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...options.headers },
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok)
    throw new Error(data.message || `Request failed (${response.status})`);
  return data;
}

export function getComplaints() {
  return request("/complaints");
}

export function getComplaint(id) {
  return request(`/complaints/${id}`);
}

export function createComplaint(complaint) {
  return request("/complaints", {
    method: "POST",
    body: JSON.stringify(complaint),
  });
}

export function updateComplaint(id, changes) {
  return request(`/complaints/${id}`, {
    method: "PUT",
    body: JSON.stringify(changes),
  });
}

export function deleteComplaint(id) {
  return request(`/complaints/${id}`, { method: "DELETE" });
}
