'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'

const navItems = [
  { label: 'Home', href: '/', icon: '○' },
  { label: 'Beginning', href: '/beginning', icon: '◌' },
  { label: 'Insights', href: '/insights/o-man', icon: '◈' },
  { label: 'Stories', href: '/stories/saint', icon: '◇' },
  { label: 'Poems', href: '/poems/worlds-sorrow', icon: '♢' },
  { label: 'Sparrow', href: '/sparrow/besides', icon: '☉' },
  { label: 'Diary', href: '/diary/diary-of-rose', icon: '◌' },
  { label: 'Wander', href: '/wander', icon: '✦' },
  { label: 'About', href: '/about', icon: '·' },
  { label: 'Support', href: '/support', icon: '🕊' },
]

export function LeftSidebar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    const hrefBase = href.split('/').slice(0, 2).join('/')
    return pathname.startsWith(hrefBase)
  }

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex fixed left-0 top-0 bottom-0 z-50 flex-col items-center bg-[#050505]/60 backdrop-blur-xl border-r border-[#B66A8A]/8 w-[90px] lg:w-[120px]">
        {/* Brand */}
        <Link
          href="/"
          className="flex items-center justify-center h-20 w-full border-b border-[#B66A8A]/8 group"
        >
          <span className="text-xs tracking-[0.15em] uppercase text-[#A1A1AA]/40 group-hover:text-[#B66A8A]/70 transition-colors duration-500 leading-tight text-center px-2">
            Book<br />of Rose
          </span>
        </Link>

        {/* Nav items */}
        <nav className="flex-1 flex flex-col items-center justify-center gap-1 py-6 w-full">
          {navItems.map((item) => {
            const active = isActive(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`w-full flex flex-col items-center gap-0.5 py-2.5 lg:py-3 px-2 transition-all duration-500 group ${
                  active
                    ? 'text-[#B66A8A]'
                    : 'text-[#A1A1AA]/40 hover:text-[#A1A1AA]/70'
                }`}
              >
                <span className={`text-sm lg:text-base transition-all duration-500 ${
                  active ? 'opacity-100' : 'opacity-50 group-hover:opacity-80'
                }`}>
                  {item.icon}
                </span>
                <span className={`text-[9px] lg:text-[10px] tracking-[0.1em] uppercase font-normal transition-all duration-500 ${
                  active
                    ? 'text-[#B66A8A]'
                    : 'text-[#A1A1AA]/40 group-hover:text-[#A1A1AA]/60'
                }`}>
                  {item.label}
                </span>
              </Link>
            )
          })}
        </nav>

        {/* Bottom section */}
        <div className="h-16 flex items-center justify-center border-t border-[#B66A8A]/8 w-full">
          <Link
            href="/support"
            className="text-[10px] tracking-[0.15em] uppercase text-[#A1A1AA]/25 hover:text-[#B66A8A]/60 transition-colors duration-500"
          >
            🕊 Support
          </Link>
        </div>
      </aside>

      {/* Mobile Top Bar */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 h-14 bg-[#050505]/80 backdrop-blur-xl border-b border-[#B66A8A]/10">
        <Link
          href="/"
          className="text-xs tracking-[0.15em] uppercase text-[#A1A1AA]/60 font-normal"
        >
          Book of Rose
        </Link>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="relative w-6 h-6 flex items-center justify-center"
          aria-label="Toggle menu"
        >
          <div className="flex flex-col gap-1.5">
            <motion.span
              animate={isOpen ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
              className="block w-5 h-[1px] bg-[#F5F5F5]/60"
            />
            <motion.span
              animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
              className="block w-5 h-[1px] bg-[#F5F5F5]/60"
            />
            <motion.span
              animate={isOpen ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }}
              className="block w-5 h-[1px] bg-[#F5F5F5]/60"
            />
          </div>
        </button>
      </div>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 md:hidden"
          >
            <div
              className="absolute inset-0 bg-[#050505]/98 backdrop-blur-2xl"
              onClick={() => setIsOpen(false)}
            />
            <div className="relative z-10 flex flex-col items-center justify-center h-full gap-2">
              {navItems.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.5 }}
                >
                  <Link
                    href={item.href}
                    className={`flex items-center gap-3 text-base tracking-[0.15em] font-normal transition-colors duration-500 ${
                      isActive(item.href)
                        ? 'text-[#B66A8A]'
                        : 'text-[#F5F5F5]/70 hover:text-[#F5F5F5]'
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    <span className="text-sm opacity-60">{item.icon}</span>
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
