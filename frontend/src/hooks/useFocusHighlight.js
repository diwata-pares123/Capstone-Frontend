import { useEffect } from 'react'

// GAP FIX: clicking a notification used to only ever switch tabs -- a true
// no-op, with no visible effect, whenever the user was already on the
// matching tab, even though the notification still got marked read right
// away ("it just looks static, but now it's read" -- confirmed live, e.g.
// clicking a restock-request notification while already on Inventory did
// nothing at all). Facebook-style fix: a notification click should always
// land on and call out the exact thing it's about, whether or not the tab
// itself changed.
//
// Deliberately NOT a per-row hook (e.g. called once per item inside a
// .map()) -- that's a real rules-of-hooks violation (a variable number of
// hook calls per render, depending on list length; exactly the kind of bug
// this repo's own new ESLint setup would flag). Instead this is called
// ONCE per page, and finds its target via a plain `data-focus-id`
// attribute any row can carry -- works the same whether that row is its
// own component or inline JSX in a .map(), no refactor required.
//
// focusTarget: { targetId, nonce } | null. `nonce` changes on every
// notification click (even a repeat click on the exact same target), so
// the effect re-fires every time -- a plain unchanged targetId wouldn't
// retrigger a useEffect on its own.
// Call from a view's onNotificationNavigate handler to build the value it
// stores in state and passes down as `focusTarget`. A fresh nonce every
// call is what lets a second click on the SAME notification retrigger the
// highlight -- React would otherwise see an unchanged targetId and skip
// the effect.
export function buildFocusTarget(targetId) {
  return targetId ? { targetId: String(targetId), nonce: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}` } : null
}

export function useFocusHighlight(focusTarget) {
  useEffect(() => {
    if (!focusTarget?.targetId) return undefined
    let selector
    try {
      selector = `[data-focus-id="${CSS.escape(String(focusTarget.targetId))}"]`
    } catch {
      return undefined // CSS.escape unavailable (very old browser) -- fail quiet, no highlight
    }
    const el = document.querySelector(selector)
    if (!el) return undefined
    el.scrollIntoView({ behavior: 'smooth', block: 'center' })
    el.classList.add('focus-highlight')
    const timer = setTimeout(() => el.classList.remove('focus-highlight'), 2200)
    return () => {
      clearTimeout(timer)
      el.classList.remove('focus-highlight')
    }
  }, [focusTarget])
}
// .focus-highlight's own CSS lives globally in styles/theme.css (loaded
// once via App.jsx), not duplicated into every page that uses this hook.
