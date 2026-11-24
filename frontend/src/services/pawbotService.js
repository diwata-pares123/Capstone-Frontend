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

// GAP FIX: a turn can make 3+ sequential real LLM round trips (confirmed
// live via the real deployed /chat/stream, rebuilt locally and re-verified
// by hand on 2026-11-24 against the agent-layer dev's own documented
// contract) and /chat gives the caller nothing but silence for the whole
// wait. /chat/stream is purely additive -- same body shape, same auth,
// same validation, same final {status, reply, interrupt} shape as /chat --
// just delivered as `data: <json>\n\n` Server-Sent Events, zero or more
// `{type: "progress", message}` before exactly one final
// `{type: "result", ...}` or, only on a genuine mid-turn failure,
// `{type: "error", detail}` with no result following it.
//
// Deliberately NOT the browser's native EventSource -- EventSource only
// supports GET with no custom headers, and this endpoint needs POST plus a
// real Authorization header. Consumed instead via a streaming fetch body
// reader, same technique either way (one real response.body stream, SSE
// events arrive here exactly as they left the server -- no buffering
// surprises to guard against).
//
// onProgress fires once per real progress event, in order, with its raw
// message string. Resolves with the final result event's payload (minus
// the `type` field) once the stream ends; rejects if the stream ends with
// an `error` event, or closes without ever sending a result (a genuine
// connection drop, not a documented part of the contract).
export async function streamChatMessage({ token, role, thread_id, message, resume }, onProgress) {
  const res = await fetch(`${BASE_URL}/chat/stream`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      'X-Role-Id': String(roleIdFor(role) ?? ''),
    },
    body: JSON.stringify(resume !== undefined ? { thread_id, resume } : { thread_id, message }),
  });
  if (!res.ok || !res.body) {
    // Matches /chat's own error shape as closely as possible so callers can
    // treat this the same way they'd treat a rejected sendChatMessage.
    let detail = `HTTP ${res.status}`;
    try { detail = (await res.json())?.detail || detail; } catch { /* body wasn't JSON */ }
    throw new Error(detail);
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  let result = null;

  const handleEvent = (raw) => {
    const line = raw.trim();
    if (!line.startsWith('data:')) return;
    const event = JSON.parse(line.slice(5).trim());
    if (event.type === 'progress') {
      onProgress?.(event.message);
    } else if (event.type === 'result') {
      const { type, ...payload } = event;
      result = payload;
    } else if (event.type === 'error') {
      throw new Error(event.detail || 'The agent could not finish this turn.');
    }
  };

  // eslint-disable-next-line no-constant-condition
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    // SSE events are separated by a blank line ("\n\n") -- same framing
    // _sse_event (app/main.py) writes, confirmed byte-for-byte live.
    const parts = buffer.split('\n\n');
    buffer = parts.pop(); // last part may be a partial event -- keep buffering it
    for (const part of parts) handleEvent(part);
  }
  if (buffer.trim()) handleEvent(buffer);

  if (!result) throw new Error("Sorry, I'm having trouble connecting right now. Please try again in a moment.");
  return result;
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
