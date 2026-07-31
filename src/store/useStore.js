import { create } from 'zustand'

const STORAGE_KEY = 'iceland-trip-status'

function loadStatus() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') }
  catch { return {} }
}

export const useStore = create((set, get) => ({
  status: loadStatus(),
  toggleActivity: (activityId) => {
    const current = get().status
    const next = { ...current, [activityId]: !current[activityId] }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    set({ status: next })
  },
  isCompleted: (activityId) => !!get().status[activityId],
  resetDay: (dayId) => {
    const day = dayId
    const current = get().status
    const next = Object.fromEntries(
      Object.entries(current).filter(([k]) => !k.startsWith(day.replace('day', 'a')))
    )
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    set({ status: next })
  }
}))
