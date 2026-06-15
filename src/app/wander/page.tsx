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
    <div className="min-h-screen bg-[#050505] px-6 py-24 md:py-32 flex flex-col items-center justify-center">
      <div className="max-w-[680px] mx-auto w-full text-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="mb-12"
        >
          <span className="text-[10px] tracking-[0.3em] uppercase text-[#A1A1AA]/40">
            Wander
          </span>
          <div className="mt-3 w-8 h-[1px] bg-[#B66A8A]/30 mx-auto" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="text-3xl md:text-4xl font-light mb-6 text-[#F5F5F5]"
          style={{ fontFamily: 'var(--font-title)' }}
        >
          Wander
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-sm text-[#A1A1AA]/60 mb-16"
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
              className="mb-12"
            >
              <p
                className="text-xs tracking-[0.2em] uppercase text-[#B66A8A]/50 mb-6"
                style={{ fontFamily: 'var(--font-title)' }}
              >
                From &ldquo;{passage.chapter.title}&rdquo; — {passage.chapter.section}
              </p>

              <blockquote className="border-l-2 border-[#B66A8A]/30 pl-6 text-left">
                <p
                  className="text-base md:text-lg leading-[1.9] text-[#F5F5F5]/80 italic"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  &ldquo;{passage.line}&rdquo;
                </p>
              </blockquote>

              <div className="mt-6">
                <Link
                  href={`/${passage.chapter.sectionSlug}/${passage.chapter.slug}`}
                  className="text-xs tracking-[0.2em] uppercase text-[#B66A8A]/40 hover:text-[#B66A8A]/70 transition-colors duration-500"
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
          className="group relative inline-flex items-center gap-3 px-8 py-3"
        >
          <span className="absolute inset-0 border border-[#B66A8A]/20 rounded-full transition-all duration-700 group-hover:border-[#B66A8A]/50 group-hover:bg-[#B66A8A]/5" />
          <span className="relative text-xs tracking-[0.3em] uppercase text-[#A1A1AA]/70 group-hover:text-[#F5F5F5] transition-colors duration-500">
            Wander Again
          </span>
          <span className="relative text-[#B66A8A]">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="0.8" />
            </svg>
          </span>
        </motion.button>

        <div className="my-16 flex items-center justify-center gap-3">
          <div className="w-8 h-[1px] bg-[#B66A8A]/20" />
          <div className="w-1 h-1 rounded-full bg-[#B66A8A]/30" />
          <div className="w-8 h-[1px] bg-[#B66A8A]/20" />
        </div>

        <Link
          href="/"
          className="text-xs tracking-[0.25em] uppercase text-[#A1A1AA]/30 hover:text-[#B66A8A]/50 transition-colors duration-500"
        >
          ← Return Home
        </Link>
      </div>
    </div>
  )
}
