import { useCallback, useEffect, useState } from 'react'
import { jobs } from './jobs'

const prefix = '#job/'

function fromAddress() {
  const id = location.hash.startsWith(prefix) ? location.hash.slice(prefix.length) : ''
  return jobs.find((job) => job.id === id)?.id
}

/** The open job lives in the address, so the phone's back button closes it and a link can point to it. */
export function useOpenJob() {
  const [openId, setOpenId] = useState(fromAddress)

  useEffect(() => {
    const sync = () => setOpenId(fromAddress())
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [])

  const open = useCallback((id: string) => {
    history.pushState({ opened: true }, '', prefix + id)
    setOpenId(id)
  }, [])

  const close = useCallback(() => {
    if (!location.hash.startsWith(prefix)) return
    if (history.state?.opened) history.back()
    else history.replaceState(null, '', location.pathname + location.search)
    setOpenId(undefined)
  }, [])

  return { openId, open, close }
}
