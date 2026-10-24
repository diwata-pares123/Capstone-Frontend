import { useEffect, useRef } from 'react'
import { createLocalStore } from '../utils/localStore.js'
import { trackingUpdateStore } from '../utils/trackingUpdateStore.js'
import { bookingProgressStore } from '../utils/operationsStore.js'
import { notify } from '../utils/notificationStore.js'

// bookingId → when the last reminder went out (so staff aren't spammed)
const reminderStore = createLocalStore('pawsitive_live_update_reminders', {})

// Grooming sessions are short, so remind sooner than for daycare/hotel stays
const reminderEveryMs = (appt) => (appt.type === 'grooming' ? 45 : 120) * 60 * 1000
const CHECK_EVERY_MS = 60 * 1000

// While the Attendant/Groomer app is open, reminds them (via their
// notification bell) to send a live photo/clip for each checked-in pet that
// hasn't had one recently: right after check-in if none was sent, then
// again whenever the gap since the last update (or last reminder) grows
// past the interval. Tapping the reminder opens the Live Updates tab.
export const useLiveUpdateReminders = ({ liveSessions, audience }) => {
  const sessionsRef = useRef(liveSessions)
  sessionsRef.current = liveSessions

  useEffect(() => {
    if (!audience) return undefined
    const check = () => {
      const now = Date.now()
      const updates = trackingUpdateStore.get()
      const progress = bookingProgressStore.get()
      const reminders = reminderStore.get()
      const sent = {}
      sessionsRef.current.forEach((appt) => {
        const interval = reminderEveryMs(appt)
        const lastUpdate = updates
          .filter((u) => String(u.bookingId) === String(appt.id))
          .reduce((latest, u) => Math.max(latest, new Date(u.createdAt).getTime()), 0)
        const lastReminder = reminders[appt.id] ? new Date(reminders[appt.id]).getTime() : 0
        const checkedInAt = progress[appt.id]?.at ? new Date(progress[appt.id].at).getTime() : 0
        // Never sent anything for this stay → due now; otherwise due once
        // the last update is older than the interval
        const due = lastUpdate === 0 || lastUpdate < checkedInAt || now - lastUpdate >= interval
        if (!due || now - lastReminder < interval) return
        notify({
          audience,
          title: lastUpdate === 0 ? `Send a live update for ${appt.pet}` : `Time for another live update of ${appt.pet}`,
          body: lastUpdate === 0
            ? `${appt.pet} (${appt.service}) is checked in. Take a quick photo or clip so ${appt.customer} can see how they're doing.`
            : `It's been a while since ${appt.customer} got an update. Snap a photo or short clip of ${appt.pet}.`,
          link: 'Live Updates',
        })
        sent[appt.id] = new Date(now).toISOString()
      })
      if (Object.keys(sent).length) reminderStore.update((all) => ({ ...all, ...sent }))
    }
    check()
    const timer = setInterval(check, CHECK_EVERY_MS)
    return () => clearInterval(timer)
  }, [audience])
}
