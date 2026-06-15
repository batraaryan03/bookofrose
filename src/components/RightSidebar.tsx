'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { getSection } from '@/content/book'

const sectionSlugs = ['beginning', 'insights', 'stories', 'poems', 'sparrow', 'diary']

export function RightSidebar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  // Parse the pathname to get section and chapter
  const segments = pathname.split('/').filter(Boolean)
  const sectionSlug = segments[0]
  const chapterSlug = segments[1]

  const isChapterPage = sectionSlugs.includes(sectionSlug) && chapterSlug
  const section = isChapterPage ? getSection(sectionSlug) : null

  // Close mobile drawer on route change
  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  // Auto-scroll to active chapter
  useEffect(() => {
    if (!section) return
    const activeEl = document.getElementById(`sidebar-chapter-${chapterSlug}`)
    if (activeEl) {
      activeEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }
  }, [chapterSlug, section])

  if (!isChapterPage || !section) return null

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex fixed right-0 top-0 bottom-0 z-50 flex-col bg-[#050505]/60 backdrop-blur-xl border-l border-[#B66A8A]/8 w-[200px] xl:w-[240px]">
        {/* Section header */}
        <div className="flex items-center justify-center h-20 w-full border-b border-[#B66A8A]/8 px-4">
          <span className="text-[10px] tracking-[0.2em] uppercase text-[#B66A8A]/65 leading-tight text-center">
            {section.title}
          </span>
        </div>

        {/* Chapter list */}
        <nav className="flex-1 overflow-y-auto py-4 px-3">
          <div className="space-y-0.5">
            {section.chapters.map((chapter, i) => {
              const isActive = chapter.slug === chapterSlug
              return (
                <Link
                  key={chapter.slug}
                  href={`/${section.slug}/${chapter.slug}`}
                  id={`sidebar-chapter-${chapter.slug}`}
                  className={`block py-2 px-3 rounded-lg text-left transition-all duration-300 ${
                    isActive
                      ? 'bg-[#B66A8A]/10 text-[#B66A8A]'
                      : 'text-[#A1A1AA]/50 hover:text-[#A1A1AA]/75 hover:bg-[#B66A8A]/[0.03]'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className={`text-[9px] tracking-wider transition-colors duration-300 ${
                      isActive ? 'text-[#B66A8A]/60' : 'text-[#A1A1AA]/35'
                    }`}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className={`text-[11px] tracking-wide leading-tight transition-colors duration-300 ${
                      isActive
                        ? 'text-[#F5F5F5]/90 font-normal'
                        : 'text-[#A1A1AA]/55 font-light'
                    }`}>
                      {chapter.title}
                    </span>
                  </div>
                  {isActive && (
                    <motion.div
                      layoutId="activeChapter"
                      className="mt-1.5 ml-[22px] w-4 h-[1px] bg-[#B66A8A]/40"
                      transition={{ duration: 0.3 }}
                    />
                  )}
                </Link>
              )
            })}
          </div>
        </nav>

        {/* Chapter count */}
        <div className="h-14 flex items-center justify-center border-t border-[#B66A8A]/8 w-full px-4">
          <span className="text-[9px] tracking-[0.15em] uppercase text-[#A1A1AA]/40">
            {section.chapters.length} {section.chapters.length === 1 ? 'chapter' : 'chapters'}
          </span>
        </div>
      </aside>

      {/* Mobile Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed bottom-6 right-4 z-50 w-10 h-10 rounded-full bg-[#050505]/80 backdrop-blur-xl border border-[#B66A8A]/20 flex items-center justify-center transition-all duration-300 hover:border-[#B66A8A]/40"
        aria-label="Toggle chapter navigation"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          className={`transition-transform duration-300 ${isOpen ? 'rotate-90' : ''}`}
        >
          <path
            d="M2 4h12M2 8h8M2 12h10"
            stroke="#B66A8A"
            strokeWidth="1"
            strokeLinecap="round"
          />
        </svg>
      </button>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden fixed inset-0 z-40"
          >
            <div
              className="absolute inset-0 bg-[#050505]/95 backdrop-blur-2xl"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 bottom-0 w-[280px] bg-[#050505]/98 border-l border-[#B66A8A]/10 flex flex-col"
            >
              {/* Drawer header */}
              <div className="flex items-center justify-between h-14 px-6 border-b border-[#B66A8A]/10">
                <span className="text-[10px] tracking-[0.2em] uppercase text-[#B66A8A]/65">
                  {section.title}
                </span>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-[#A1A1AA]/55 hover:text-[#A1A1AA]/75 transition-colors"
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
                  </svg>
                </button>
              </div>

              {/* Drawer chapter list */}
              <nav className="flex-1 overflow-y-auto py-4 px-4">
                <div className="space-y-1">                  {section.chapters.map((chapter, i) => {
                    const isActive = chapter.slug === chapterSlug
                    return (
                      <Link
                        key={chapter.slug}
                        href={`/${section.slug}/${chapter.slug}`}
                        onClick={() => setIsOpen(false)}
                        className={`block py-2.5 px-3 rounded-lg text-left transition-all duration-300 ${
                          isActive
                            ? 'bg-[#B66A8A]/10 text-[#B66A8A]'
                            : 'text-[#A1A1AA]/50 hover:text-[#A1A1AA]/75 hover:bg-[#B66A8A]/[0.03]'
                        }`}>
                        <div className="flex items-center gap-3">
                          <span className={`text-[10px] tracking-wider ${
                            isActive ? 'text-[#B66A8A]/60' : 'text-[#A1A1AA]/35'
                          }`}>
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <span className={`text-xs tracking-wide ${
                            isActive ? 'text-[#F5F5F5]/90 font-normal' : 'text-[#A1A1AA]/55 font-light'
                          }`}>
                            {chapter.title}
                          </span>
                        </div>
                      </Link>
                    )
                  })}
                </div>
              </nav>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
