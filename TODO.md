# TODO - Pet Attendant Settings Fix

## Step 1: Plan approval
- [ ] Confirm edits plan.

## Step 2: Persist logged-in email
- [ ] Update `frontend/src/App.jsx` to store `account.email` to `localStorage` (e.g., `currentUserEmail`) in `handleLoginSuccess`.

## Step 3: Add standalone pet attendant settings page (no billing)
- [ ] Create `frontend/src/pet_attendant_view/PetAttendantSettingsPage.jsx`.
- [ ] Include tabs: Account (email + profile fields), Notifications, Change password.
- [ ] Remove Billing tab entirely.
- [ ] Show email from `localStorage.currentUserEmail`.

## Step 4: Wire navigation from pet attendant profile click
- [ ] Add a new view key in `frontend/src/App.jsx`: `grommer_attendant_settings`.
- [ ] Update `GrommerAttendantView` settings handler (via `App.jsx`) to route to this new view.

## Step 5: Back-to-dashboard behavior after profile changes
- [ ] Ensure Back button returns to `grommer_attendant` dashboard (unless user logs out).

## Step 6: Regression
- [ ] Ensure `RoleSettingsPage` is still used for manager/frontdesk/bussowner.
- [ ] Ensure customer `SettingsPage` keeps billing.

## Step 7: Test
- [ ] Manually test: login as pet_attendant -> click profile/settings -> verify standalone settings (no billing) and correct email; save changes -> back to groomer_attendant dashboard.
