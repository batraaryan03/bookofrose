'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { getRandomLine } from '@/content/book'

export default function WanderPage() {
  const [passage, setPassage] = useState(getRandomLine())
  const [isRevealed, setIsRevealed] = useState(true)

  const wander = () => {
    setIsRevealed(false)
    setTimeout(() => {
      setPassage(getRandomLine())
      setIsRevealed(true)
    }, 500)
  }

  return (
    <div className="min-h-screen bg-[#050505] px-8 md:px-12 py-28 md:py-36 flex flex-col items-center justify-center">
      <div className="max-w-[720px] mx-auto w-full text-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="mb-12"
        >
          <span className="text-xs tracking-[0.3em] uppercase text-[#A1A1AA]/60">
            Wander
          </span>
          <div className="mt-4 w-12 h-[1px] bg-[#B66A8A]/30 mx-auto" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="text-3xl md:text-5xl lg:text-6xl font-light mb-6 text-[#F5F5F5]"
        >
          Wander
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-base md:text-lg text-[#A1A1AA]/70 mb-20"
        >
          Open the book at a random page.<br />
          Let the words find you when you need them.
        </motion.p>

        <AnimatePresence mode="wait">
          {isRevealed && (
            <motion.div
              key={passage.chapter.slug + Math.random()}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8 }}
              className="mb-16"
            >
              <p className="text-sm tracking-[0.2em] uppercase text-[#B66A8A]/60 mb-8">
                From &ldquo;{passage.chapter.title}&rdquo; — {passage.chapter.section}
              </p>

              <blockquote className="max-w-xl mx-auto">
                <p className="text-xl md:text-2xl lg:text-3xl leading-[1.8] text-[#F5F5F5]/90 italic">
                  &ldquo;{passage.line}&rdquo;
                </p>
              </blockquote>

              <div className="mt-8">
                <Link
                  href={`/${passage.chapter.sectionSlug}/${passage.chapter.slug}`}
                  className="text-sm tracking-[0.2em] uppercase text-[#B66A8A]/55 hover:text-[#B66A8A]/75 transition-colors duration-500"
                >
                  Read full chapter →
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
          onClick={wander}
          className="group text-base tracking-[0.3em] uppercase text-[#A1A1AA]/80 hover:text-[#F5F5F5] transition-colors duration-500 mt-8"
        >
          Wander Again
        </motion.button>

        <div className="my-20 flex items-center justify-center gap-4">
          <div className="w-12 h-[1px] bg-[#B66A8A]/20" />
          <div className="w-1.5 h-1.5 rounded-full bg-[#B66A8A]/30" />
          <div className="w-12 h-[1px] bg-[#B66A8A]/20" />
        </div>

        <Link
          href="/"
          className="text-sm tracking-[0.25em] uppercase text-[#A1A1AA]/50 hover:text-[#B66A8A]/65 transition-colors duration-500"
        >
          ← Return Home
        </Link>
      </div>
    </div>
  )
}
