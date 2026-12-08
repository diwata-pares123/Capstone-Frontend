import { apiClient } from './apiClient';

// Pet Attendant/Groomer read+write (confirmed live: 403 for Frontdesk on
// writes); Frontdesk/Manager/BO read-only on food alerts + can mark an
// owner notified. Pet Owner can set feeding instructions for their own pet
// (verified server-side), confirmed 403 on someone else's.
export async function recordWeighIn({ token, pet_id, weight_kg }) {
  return apiClient(`pet-care/${pet_id}/weigh-in`, { method: 'POST', token, body: { weight_kg } });
}

export async function getLatestWeighIn({ token, pet_id }) {
  return apiClient(`pet-care/${pet_id}/weigh-in`, { method: 'GET', token });
}

export async function setFeedingInstructions({ token, pet_id, food_name, grams_per_meal, meals_per_day }) {
  return apiClient(`pet-care/${pet_id}/feeding-instructions`, {
    method: 'POST',
    token,
    body: { food_name, grams_per_meal, meals_per_day },
  });
}

export async function getFeedingInstructions({ token, pet_id }) {
  return apiClient(`pet-care/${pet_id}/feeding-instructions`, { method: 'GET', token });
}

export async function setFoodSupply({ token, pet_id, food_name, food_left_grams, grams_per_day }) {
  return apiClient(`pet-care/${pet_id}/food-supply`, {
    method: 'POST',
    token,
    body: { food_name, food_left_grams, grams_per_day },
  });
}

export async function getFoodSupply({ token, pet_id }) {
  return apiClient(`pet-care/${pet_id}/food-supply`, { method: 'GET', token });
}

export async function markFoodAlertNotified({ token, pet_id }) {
  return apiClient(`pet-care/${pet_id}/food-supply/notified`, { method: 'PATCH', token });
}

// Every pet currently at or under the low-food threshold, soonest first --
// unscoped, computed server-side (days_left included).
export async function listFoodAlerts({ token }) {
  return apiClient('pet-care/food-alerts', { method: 'GET', token });
}

// GAP FIX: GroomingNotesPanel.jsx's groomer recommendations used to live
// entirely in groomingStore.js (localStorage) -- these are the real backend
// calls behind it. Staff-only (Pet Owner gets 403 server-side).
export async function addGroomingRecommendation({ token, pet_id, text, next_visit }) {
  return apiClient(`pet-care/${pet_id}/grooming-recommendations`, {
    method: 'POST',
    token,
    body: { text, next_visit },
  });
}

export async function listGroomingRecommendations({ token, pet_id }) {
  return apiClient(`pet-care/${pet_id}/grooming-recommendations`, { method: 'GET', token });
}

// Picks the more authoritative weight: a real staff weigh-in (a deliberate,
// dedicated action) over the pet profile's own weight field, if one
// exists. Simplified from the old local-store version's "compare
// timestamps, newest wins" logic -- the real backend has no persisted
// "owner last touched weight at X" timestamp (UpdatePetDto never accepted
// one), so there's no reliable signal left to race against the weigh-in's
// own real recorded_at.
export const resolveLatestWeight = (weighIn, pet) => {
  if (weighIn?.weight_kg) {
    return { weightKg: weighIn.weight_kg, recordedAt: weighIn.recorded_at, recordedBy: weighIn.recorded_by, source: 'staff' };
  }
  const ownerKg = Number.parseFloat(pet?.weight);
  if (Number.isFinite(ownerKg) && ownerKg > 0) return { weightKg: ownerKg, source: 'owner' };
  return null;
};
