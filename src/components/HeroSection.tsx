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
    <section className="relative w-full h-screen min-h-[700px] flex items-center justify-center overflow-hidden bg-[#050505]">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#0B0B0B] to-[#050505]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-[#B66A8A]/5 blur-[120px]" />

      {/* 3D ambient particles */}
      <div className="absolute inset-0 opacity-30 md:opacity-50">
        <Suspense fallback={null}>
          <Hero3D />
        </Suspense>
      </div>
      <PetalEffect />

      {/* Content - FULLY CENTERED */}
      <div className="relative z-20 flex flex-col items-center justify-center px-8 md:px-12 text-center">
        {showLine && (
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '3rem' }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            className="h-[1px] bg-[#B66A8A]/40 mb-8 md:mb-10"
          />
        )}

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={showTitle ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-light tracking-[0.05em] text-[#F5F5F5] drop-shadow-lg"
        >
          <span className="block">THE BOOK</span>
          <span className="block mt-1 md:mt-2">OF ROSE</span>
        </motion.h1>

        {showTitle && (
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '5rem' }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            className="h-[1px] bg-[#B66A8A]/30 my-8 md:my-10"
          />
        )}

        <motion.p
          initial={{ opacity: 0 }}
          animate={showSubtitle ? { opacity: 1 } : {}}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="text-sm sm:text-base md:text-lg text-[#A1A1AA] tracking-[0.25em] uppercase font-light"
        >
          Whispers of Pure Heart
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={showAuthor ? { opacity: 1 } : {}}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="mt-6 md:mt-8 text-xs sm:text-sm tracking-[0.2em] uppercase text-[#A1A1AA]/50"
        >
          By Aryan Batra
        </motion.p>

        {/* MASSIVE ENTER THE BOOK BUTTON */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={showCTA ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mt-12 md:mt-16"
        >
          <Link
            href="/beginning"
            className="group relative inline-flex items-center gap-6 px-12 md:px-16 py-5 md:py-6"
          >
            {/* Large circle border */}
            <span className="absolute inset-0 border-2 border-[#B66A8A]/25 rounded-full transition-all duration-700 group-hover:border-[#B66A8A]/60 group-hover:bg-[#B66A8A]/8 group-hover:scale-105" />
            {/* Text */}
            <span className="relative text-base md:text-lg tracking-[0.3em] uppercase text-[#A1A1AA]/80 group-hover:text-[#F5F5F5] transition-colors duration-500 font-light">
              Enter The Book
            </span>
            {/* Arrow */}
            <span className="relative text-[#B66A8A] group-hover:translate-x-2 transition-transform duration-500">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M4 10H16M16 10L11 5M16 10L11 15" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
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
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-3"
      >
        <span className="text-xs tracking-[0.3em] uppercase text-[#A1A1AA]/30">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-[1px] h-10 bg-gradient-to-b from-[#B66A8A]/40 to-transparent"
        />
      </motion.div>
    </section>
  )
}
