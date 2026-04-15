'use client'

import { useEffect } from 'react'

export default function ScrollToHash() {
  useEffect(() => {
    const hash = window.location.hash
    if (!hash) return

    const target = document.querySelector(hash)
    const container = document.querySelector('[data-scroll-container]')
    if (!target || !container) return

    // Small delay to let the page render before scrolling
    setTimeout(() => {
      (target as HTMLElement).scrollIntoView({ behavior: 'instant' })
    }, 50)
  }, [])

  return null
}
