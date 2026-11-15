// Capstone-AI agent layer -- a separate service from the main Gateway
// backend. Confirmed live: CORS is configured (access-control-allow-origin,
// allows Authorization + X-Role-Id), and POST /chat returns the documented
// {status, reply, interrupt} shape for a real Pet Owner token.
const BASE_URL = import.meta.env.VITE_AI_BASE_URL || 'http://localhost:8000';

// Same role string <-> role_id mapping already used by App.jsx's own
// mapGoogleRole (role_id -> role string) -- App.jsx only ever keeps the
// string, so this is the one place that needs the reverse direction.
const ROLE_ID_BY_STRING = {
  bussowner: 1,
  frontdesk: 2,
  grommer_attendant: 3,
  pet_owner: 4,
  manager: 5,
};

export const roleIdFor = (role) => ROLE_ID_BY_STRING[role] ?? null;

// Body is ONE of {message} or {resume} -- never both, never neither (the
// agent layer returns a real 422 if you do).
export async function sendChatMessage({ token, role, thread_id, message, resume }) {
  const res = await fetch(`${BASE_URL}/chat`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      'X-Role-Id': String(roleIdFor(role) ?? ''),
    },
    body: JSON.stringify(resume !== undefined ? { thread_id, resume } : { thread_id, message }),
  });
  return res.json();
}

// multipart/form-data, field name "file" -- Authorization only, no
// X-Role-Id needed here (confirmed from the agent-layer dev's own spec).
export async function extractPetProfile({ token, file }) {
  const formData = new FormData();
  formData.append('file', file);
  const res = await fetch(`${BASE_URL}/extract/pet-profile`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  });
  return res.json();
}
