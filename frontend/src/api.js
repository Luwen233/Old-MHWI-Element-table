// src/api.js

// Automatically switch between localhost (dev) and production URL
const API_URL =
  import.meta.env.VITE_API_URL ||
  "http://localhost:5000"; // fallback when no env variable exists

// Helper function for safe API calls
async function apiRequest(path, options = {}) {
  try {
    const res = await fetch(`${API_URL}${path}`, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });

    if (!res.ok) {
      throw new Error(`API error: ${res.status} ${res.statusText}`);
    }

    return await res.json();
  } catch (error) {
    console.error("API Request Failed:", error);
    return null;
  }
}

// =============== MONSTER ROUTES =============== //

// Fetch all monsters
export function getMonsters() {
  return apiRequest("/monsters");
}

// Fetch monster by ID
export function getMonster(id) {
  return apiRequest(`/monsters/${id}`);
}

// Add new monster (if you add an admin UI later)
export function addMonster(data) {
  return apiRequest("/monsters", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

// Update monster
export function updateMonster(id, data) {
  return apiRequest(`/monsters/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

// Delete monster
export function deleteMonster(id) {
  return apiRequest(`/monsters/${id}`, {
    method: "DELETE",
  });
}

export { API_URL };
