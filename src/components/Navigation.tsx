'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'

const navItems = [
  { label: 'Beginning', href: '/beginning' },
  { label: 'Insights', href: '/insights/o-man' },
  { label: 'Stories', href: '/stories/saint' },
  { label: 'Poems', href: '/poems/worlds-sorrow' },
  { label: 'Sparrow', href: '/sparrow/besides' },
  { label: 'Diary', href: '/diary/diary-of-rose' },
  { label: 'Wander', href: '/wander' },
]

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  const isHome = pathname === '/'

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          scrolled || !isHome
            ? 'bg-[#050505]/80 backdrop-blur-xl border-b border-[#B66A8A]/10'
            : 'bg-transparent'
        }`}
      >
        <div className="w-full h-16 flex items-center justify-between px-8 md:px-12 lg:px-16">
          {/* Left brand - with proper margin */}
          <Link
            href="/"
            className="text-xs md:text-sm tracking-[0.2em] uppercase font-light text-[#F5F5F5]/70 hover:text-[#B66A8A] transition-colors duration-500 shrink-0"
          >
            <span className="hidden sm:inline">The Book of Rose</span>
            <span className="sm:hidden">Rose</span>
          </Link>

          {/* Right side: nav items + mobile trigger */}
          <div className="flex items-center gap-4 md:gap-8">
            {/* Desktop nav items - properly spaced */}
            <div className="hidden md:flex items-center gap-2 lg:gap-4">
              {navItems.map((item) => {
                const isActive = pathname.startsWith(item.href.split('/').slice(0, 2).join('/'))
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`px-3 lg:px-4 py-1.5 text-xs tracking-[0.15em] uppercase transition-all duration-500 whitespace-nowrap ${
                      isActive
                        ? 'text-[#B66A8A]'
                        : 'text-[#A1A1AA]/60 hover:text-[#F5F5F5]/80'
                    }`}
                  >
                    {item.label}
                  </Link>
                )
              })}
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden relative w-6 h-6 flex items-center justify-center"
              aria-label="Toggle menu"
            >
              <div className="flex flex-col gap-1.5">
                <motion.span
                  animate={isOpen ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
                  className="block w-5 h-[1px] bg-[#F5F5F5]/70"
                />
                <motion.span
                  animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
                  className="block w-5 h-[1px] bg-[#F5F5F5]/70"
                />
                <motion.span
                  animate={isOpen ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }}
                  className="block w-5 h-[1px] bg-[#F5F5F5]/70"
                />
              </div>
            </button>
          </div>
        </div>
      </nav>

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
              className="absolute inset-0 bg-[#050505]/95 backdrop-blur-2xl"
              onClick={() => setIsOpen(false)}
            />
            <div className="relative z-10 flex flex-col items-center justify-center h-full gap-8">
              {navItems.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                >
                  <Link
                    href={item.href}
                    className="text-lg tracking-[0.25em] uppercase font-light text-[#F5F5F5]/80 hover:text-[#B66A8A] transition-colors duration-500"
                  >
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
