'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { PetalEffect } from './PetalEffect'

const Hero3D = dynamic(() => import('./Hero3D').then(mod => ({ default: mod.Hero3D })), {
  ssr: false,
  loading: () => null,
})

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
        <Hero3D />
      </div>
      <PetalEffect />

      {/* Content - FULLY CENTERED */}
      <div className="relative z-20 flex flex-col items-center justify-center px-8 md:px-12 text-center">

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={showTitle ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-light tracking-[0.05em] text-[#F5F5F5] drop-shadow-lg"
        >
          <span className="block">THE BOOK</span>
          <span className="block mt-1 md:mt-2 mb-10">OF ROSE</span>
        </motion.h1>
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
          className="mt-6 md:mt-8 text-xs sm:text-sm tracking-[0.2em] uppercase text-[#A1A1AA]/90"
        >
          By Aryan Batra
        </motion.p>

        {/* ENTER THE BOOK */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={showCTA ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mt-16 md:mt-20"
        >
          <Link
            href="/beginning"
            className="text-base md:text-lg tracking-[0.3em] uppercase text-[#A1A1AA]/70 hover:text-[#F5F5F5] transition-colors duration-500 font-light"
          >
            Enter The Book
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
        <span className="text-xs tracking-[0.3em] uppercase text-[#A1A1AA]/50">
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
