import { useEffect, useState } from 'react'

const storageKey = 'applied-jobs'

function load(): Set<string> {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(storageKey) ?? '[]')
    return new Set(Array.isArray(saved) ? saved.filter((id) => typeof id === 'string') : [])
  } catch {
    return new Set()
  }
}

export function useApplied() {
  const [applied, setApplied] = useState(load)

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify([...applied]))
    } catch {
      // Private browsing can block storage. The page still works for this visit.
    }
  }, [applied])

  const toggle = (id: string) =>
    setApplied((current) => {
      const next = new Set(current)
      if (!next.delete(id)) next.add(id)
      return next
    })

  return { applied, toggle }
}
