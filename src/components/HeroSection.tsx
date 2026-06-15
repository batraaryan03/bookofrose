'use client'

import { useEffect, useState, Suspense } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Hero3D } from './Hero3D'
import { PetalEffect } from './PetalEffect'

export function HeroSection() {
  const [showLine, setShowLine] = useState(false)
  const [showTitle, setShowTitle] = useState(false)
  const [showSubtitle, setShowSubtitle] = useState(false)
  const [showAuthor, setShowAuthor] = useState(false)
  const [showCTA, setShowCTA] = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => setShowLine(true), 300)
    const t2 = setTimeout(() => setShowTitle(true), 800)
    const t3 = setTimeout(() => setShowSubtitle(true), 1800)
    const t4 = setTimeout(() => setShowAuthor(true), 2800)
    const t5 = setTimeout(() => setShowCTA(true), 3800)
    return () => {
      clearTimeout(t1); clearTimeout(t2); clearTimeout(t3)
      clearTimeout(t4); clearTimeout(t5)
    }
  }, [])

  return (
    <section className="relative w-full h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-[#050505]">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#0B0B0B] to-[#050505]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-[#B66A8A]/5 blur-[120px]" />

      {/* 3D ambient particles */}
      <div className="absolute inset-0 opacity-40 md:opacity-60">
        <Suspense fallback={null}>
          <Hero3D />
        </Suspense>
      </div>
      <PetalEffect />

      {/* Content */}
      <div className="relative z-20 flex flex-col items-center justify-center px-8 md:px-12 text-center">
        {showLine && (
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '2rem' }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            className="h-[1px] bg-[#B66A8A]/40 mb-6 md:mb-8"
          />
        )}

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={showTitle ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-light tracking-[0.1em] text-[#F5F5F5] drop-shadow-lg"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          <span className="block">THE BOOK</span>
          <span className="block mt-1 md:mt-2">OF ROSE</span>
        </motion.h1>

        {showTitle && (
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '4rem' }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            className="h-[1px] bg-[#B66A8A]/30 my-6 md:my-8"
          />
        )}

        <motion.p
          initial={{ opacity: 0 }}
          animate={showSubtitle ? { opacity: 1 } : {}}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="text-sm sm:text-base md:text-lg text-[#A1A1AA] tracking-[0.3em] uppercase font-light"
          style={{ fontFamily: 'var(--font-title)' }}
        >
          Whispers of Pure Heart
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={showAuthor ? { opacity: 1 } : {}}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="mt-4 md:mt-6 text-[10px] sm:text-xs tracking-[0.25em] uppercase text-[#A1A1AA]/50"
        >
          By Aryan Batra
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={showCTA ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mt-8 md:mt-12"
        >
          <Link
            href="/beginning"
            className="group relative inline-flex items-center gap-3 px-8 py-3"
          >
            <span className="absolute inset-0 border border-[#B66A8A]/20 rounded-full transition-all duration-700 group-hover:border-[#B66A8A]/50 group-hover:bg-[#B66A8A]/5" />
            <span className="relative text-xs tracking-[0.3em] uppercase text-[#A1A1AA] group-hover:text-[#F5F5F5] transition-colors duration-500">
              Enter The Book
            </span>
            <span className="relative text-[#B66A8A] group-hover:translate-x-1 transition-transform duration-500">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4.5, duration: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase text-[#A1A1AA]/30">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-[1px] h-8 bg-gradient-to-b from-[#B66A8A]/40 to-transparent"
        />
      </motion.div>
    </section>
  )
}
