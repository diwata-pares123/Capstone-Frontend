// Update-type labels for the Live Updates composer. The updates themselves
// used to live entirely in localStorage here (no backend media field
// existed yet) -- real POST/GET /tracking/live-updates now exist (see
// trackingService.js's sendLiveUpdate/listLiveUpdates), used directly by
// LiveUpdatesView.jsx, PetTrackingPage.jsx, and useLiveUpdateReminders.js.
export const UPDATE_TYPES = ['Arrival', 'Meal Time', 'Playtime', 'Walk', 'Grooming — Before', 'Grooming — After', 'Rest / Nap', 'Health Check', 'Ready for Pick-up', 'Other']
