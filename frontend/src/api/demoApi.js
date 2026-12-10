const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '') ||
  'http://localhost:5000';

async function requestJson(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }
  return response.json();
}

export function fetchDashboardState() {
  return requestJson('/api/dashboard');
}

export function simulateStepApi() {
  return requestJson('/api/steps/simulate', { method: 'POST' });
}

export function updateControlsApi(payload) {
  return requestJson('/api/controls', {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
}

export function clearActivityApi() {
  return requestJson('/api/activity', { method: 'DELETE' });
}

export function resetDemoApi() {
  return requestJson('/api/demo/reset', { method: 'POST' });
}
