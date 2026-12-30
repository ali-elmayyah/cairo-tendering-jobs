import { useCallback, useEffect, useState } from 'react'
import { today } from './dates'

const storageKey = 'applied-jobs'

/** Job id to the day it was ticked. The day is empty for ticks saved before days were kept. */
type Applied = Record<string, string>

function load(): Applied {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(storageKey) ?? '{}')
    // The first version of the page saved a plain list of ids.
    if (Array.isArray(saved)) return Object.fromEntries(saved.map((id) => [String(id), '']))
    return saved && typeof saved === 'object' ? (saved as Applied) : {}
  } catch {
    return {}
  }
}

export function useApplied() {
  const [applied, setAll] = useState(load)

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(applied))
    } catch {
      // Private browsing can block storage. The page still works for this visit.
    }
  }, [applied])

  const setApplied = useCallback((id: string, on: boolean) => {
    setAll((current) => {
      const { [id]: _removed, ...rest } = current
      return on ? { ...rest, [id]: today() } : rest
    })
  }, [])

  return { applied, setApplied }
}
