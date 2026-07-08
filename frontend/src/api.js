// Base URL of the backend API.
// In production set VITE_API_URL as an environment variable on your host
// (e.g. Vercel project settings) pointing at your deployed backend.
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export async function fetchProjects() {
  const res = await fetch(`${API_URL}/api/projects`);
  if (!res.ok) throw new Error("Failed to load projects");
  return res.json();
}

export async function sendContactMessage(payload) {
  const res = await fetch(`${API_URL}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to send message");
  return data;
}
