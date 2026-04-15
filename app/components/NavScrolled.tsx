'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function NavScrolled({ links }: { links: { label: string; href: string }[] }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const container = document.querySelector('[data-scroll-container]')
    if (!container) return
    const onScroll = () => setScrolled(container.scrollTop > 20)
    container.addEventListener('scroll', onScroll, { passive: true })
    return () => container.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`sticky top-0 z-50 bg-white border-b border-black flex items-center justify-between px-8 md:px-16 h-16 transition-shadow duration-300 ${
        scrolled ? 'shadow-[0_2px_12px_rgba(0,0,0,0.06)]' : ''
      }`}
    >
      <Link href="/" className="text-sm font-bold leading-[1.1] tracking-tight uppercase">
        Haewon<br />Park
      </Link>
      <ul className="flex gap-8">
        {links.map(({ label, href }) => (
          <li key={label}>
            <a href={href} className="text-xs uppercase tracking-widest">
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
