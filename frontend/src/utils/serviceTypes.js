// Official service names + brand colors, keyed by a booking's `type`/`service_type`.
// Shared across dashboards so a service always reads the same name and color
// wherever it's shown (Frontdesk's charts/table, Manager's schedule, etc).
export const SERVICE_COLORS = {
  grooming:   { color: '#5FD3C4', label: 'Pet Grooming' },      // Soft Aqua
  hotel:      { color: '#6A1B9A', label: 'Pet Hotel' },         // Deep Purple
  daycare:    { color: '#F4C430', label: 'Pet Daycare' },       // Sunny Yellow
  training:   { color: '#43A047', label: 'Pet Training' },      // Vibrant Green
  vet:        { color: '#1565C0', label: 'Vet Consultation' },  // Medical Blue
  essentials: { color: '#FF6F59', label: 'Pet Essentials' },    // Warm Coral
}

export const OTHERS_COLOR = '#6A1B9A'

export const getServiceInfo = (type, fallbackLabel) =>
  SERVICE_COLORS[type] || { color: OTHERS_COLOR, label: fallbackLabel || 'Others' }
