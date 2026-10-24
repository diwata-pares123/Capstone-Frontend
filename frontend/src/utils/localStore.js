import { useState, useEffect } from 'react'

// Small localStorage-backed store for demo data that has no backend
// endpoint yet. `defaults` is used until something is saved. Every write
// notifies subscribers in this tab and (via the storage event) other tabs.
export const createLocalStore = (key, defaults) => {
  const eventName = `pawsitive:${key}-updated`

  const get = () => {
    try {
      const raw = localStorage.getItem(key)
      if (raw === null) return typeof defaults === 'function' ? defaults() : defaults
      return JSON.parse(raw)
    } catch {
      return typeof defaults === 'function' ? defaults() : defaults
    }
  }

  // Returns false when the browser refused to save (e.g. storage full)
  const set = (value) => {
    let saved = true
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      saved = false
    }
    window.dispatchEvent(new Event(eventName))
    return saved
  }

  const update = (fn) => set(fn(get()))


  const subscribe = (callback) => {
    const onStorage = (e) => { if (e.key === key) callback() }
    window.addEventListener(eventName, callback)
    window.addEventListener('storage', onStorage)
    return () => {
      window.removeEventListener(eventName, callback)
      window.removeEventListener('storage', onStorage)
    }
  }

  return { get, set, update, subscribe }
}

// Current value of a store, kept in sync with every write
export const useLocalStore = (store) => {
  const [value, setValue] = useState(store.get)
  useEffect(() => store.subscribe(() => setValue(store.get())), [store])
  return value
}

export const isoDay = (offsetDays = 0) => {
  const date = new Date()
  date.setDate(date.getDate() + offsetDays)
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}
