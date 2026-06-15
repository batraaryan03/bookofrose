'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import dynamic from 'next/dynamic'

const EffectsCanvas = dynamic(() => import('./EffectsCanvas').then(mod => ({ default: mod.EffectsCanvas })), {
  ssr: false,
  loading: () => null,
})

export function HeroSection() {
  const [showTitle, setShowTitle] = useState(false)
  const [showSubtitle, setShowSubtitle] = useState(false)
  const [showAuthor, setShowAuthor] = useState(false)
  const [showQuote, setShowQuote] = useState(false)
  const [showCTA, setShowCTA] = useState(false)
  const [quote, setQuote] = useState<{ line: string } | null>(null)

  useEffect(() => {
    import('@/content/book').then(({ getRandomLine }) => {
      setQuote(getRandomLine())
    })
  }, [])

  useEffect(() => {
    const t1 = setTimeout(() => setShowTitle(true), 800)
    const t2 = setTimeout(() => setShowSubtitle(true), 1800)
    const t3 = setTimeout(() => setShowAuthor(true), 2800)
    const t4 = setTimeout(() => setShowQuote(true), 3500)
    const t5 = setTimeout(() => setShowCTA(true), 4500)
    return () => {
      clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); clearTimeout(t5)
    }
  }, [])

  return (
    <section className="relative w-full h-screen min-h-[700px] flex items-center justify-center overflow-hidden bg-[#050505]">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#0B0B0B] to-[#050505]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-[#B66A8A]/5 blur-[120px]" />

      <div className="absolute inset-0 opacity-40 md:opacity-60">
        <EffectsCanvas effects={['rose', 'petals']} />
      </div>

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

        <motion.div
          initial={{ opacity: 0 }}
          animate={showQuote ? { opacity: 1 } : {}}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="mt-10 md:mt-14 max-w-lg mx-auto"
        >
          {quote && (
            <blockquote className="text-sm md:text-base leading-[2] text-[#A1A1AA]/60 italic text-center">
              &ldquo;{quote.line}&rdquo;
            </blockquote>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={showCTA ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mt-10 md:mt-14"
        >
          <Link
            href="/beginning"
            className="text-base md:text-lg tracking-[0.3em] uppercase text-[#A1A1AA]/70 hover:text-[#F5F5F5] transition-colors duration-500 font-light"
          >
            Enter The Book
          </Link>
        </motion.div>
      </div>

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
