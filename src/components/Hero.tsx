'use client'

import { useEffect, useState, useRef, Suspense } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Link from 'next/link'
import { Hero3D } from './Hero3D'
import { PetalEffect } from './PetalEffect'

export function Hero() {
  const [showContent, setShowContent] = useState(false)
  const [showTitle, setShowTitle] = useState(false)
  const [showSubtitle, setShowSubtitle] = useState(false)
  const [showAuthor, setShowAuthor] = useState(false)
  const [showCTA, setShowCTA] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.8], [1, 0.9])

  useEffect(() => {
    const t1 = setTimeout(() => setShowContent(true), 500)
    const t2 = setTimeout(() => setShowTitle(true), 1500)
    const t3 = setTimeout(() => setShowSubtitle(true), 3000)
    const t4 = setTimeout(() => setShowAuthor(true), 4500)
    const t5 = setTimeout(() => setShowCTA(true), 6000)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
      clearTimeout(t4)
      clearTimeout(t5)
    }
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative w-full h-screen overflow-hidden bg-[#050505]"
    >
      {/* Background ambient gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#0B0B0B] to-[#050505]" />

      {/* Rose glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#B66A8A]/5 blur-[100px]" />

      {/* 3D Rose Component */}
      <div className="absolute inset-0 z-10">
        <Suspense fallback={null}>
          <Hero3D />
        </Suspense>
      </div>

      {/* Petal effect overlay */}
      <PetalEffect />

      {/* Content overlay */}
      <motion.div
        style={{ opacity, scale }}
        className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6"
      >
        {/* Sacred geometry line */}
        {showContent && (
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '2rem' }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            className="h-[1px] bg-[#B66A8A]/40 mb-8"
          />
        )}

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={showTitle ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 2, ease: 'easeOut' }}
          className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-light tracking-[0.1em] text-center text-[#F5F5F5]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          <span className="block">THE BOOK</span>
          <span className="block mt-2">OF ROSE</span>
        </motion.h1>

        {/* Sacred geometry line */}
        {showTitle && (
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '4rem' }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            className="h-[1px] bg-[#B66A8A]/30 my-8"
          />
        )}

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={showSubtitle ? { opacity: 1 } : {}}
          transition={{ duration: 2, ease: 'easeOut', delay: 0.3 }}
          className="text-base sm:text-lg md:text-xl text-[#A1A1AA] tracking-[0.3em] uppercase font-light mt-2"
          style={{ fontFamily: 'var(--font-title)' }}
        >
          Whispers of Pure Heart
        </motion.p>

        {/* Author */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={showAuthor ? { opacity: 1 } : {}}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="mt-6 text-xs tracking-[0.25em] uppercase text-[#A1A1AA]/50"
        >
          By Aryan Batra
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={showCTA ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="mt-12"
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
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 7, duration: 1.5 }}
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
