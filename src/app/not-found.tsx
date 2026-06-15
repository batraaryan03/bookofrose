'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function NotFound() {
  const [showLine, setShowLine] = useState(false)
  const [showBody, setShowBody] = useState(false)
  const [showCTA, setShowCTA] = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => setShowLine(true), 400)
    const t2 = setTimeout(() => setShowBody(true), 1200)
    const t3 = setTimeout(() => setShowCTA(true), 2400)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
    }
  }, [])

  return (
    <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center px-8">
      <div className="max-w-lg mx-auto text-center">
        {/* Sacred line */}
        {showLine && (
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '3rem' }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            className="h-[1px] bg-[#B66A8A]/30 mx-auto mb-10"
          />
        )}

        {/* The void */}
        {showBody && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2, ease: 'easeOut' }}
          >
            <p className="text-7xl md:text-8xl font-light text-[#A1A1AA]/20 mb-8">
              —
            </p>

            <h1 className="text-xl md:text-2xl font-light text-[#A1A1AA]/60 mb-6 leading-relaxed">
              This page does not exist.
            </h1>

            <div className="w-12 h-[1px] bg-[#B66A8A]/20 mx-auto my-8" />

            <p className="text-base md:text-lg text-[#A1A1AA]/40 leading-relaxed italic">
              &ldquo;Neither a path nor a secret.<br />
              Beyond theories. Nought a prescription.<br />
              Nothing to teach. And nothing to know.&rdquo;
            </p>

            <p className="text-sm text-[#A1A1AA]/20 mt-8 leading-relaxed handwriting">
              Perhaps you were meant to wander elsewhere.
            </p>
          </motion.div>
        )}

        {/* CTA */}
        {showCTA && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="mt-12"
          >
            <Link
              href="/"
              className="group relative inline-flex items-center gap-3 px-8 py-3.5"
            >
              <span className="absolute inset-0 border-2 border-[#B66A8A]/20 rounded-full transition-all duration-700 group-hover:border-[#B66A8A]/50 group-hover:bg-[#B66A8A]/5" />
              <span className="relative text-sm tracking-[0.25em] uppercase text-[#A1A1AA]/70 group-hover:text-[#F5F5F5] transition-colors duration-500">
                Return to the Beginning
              </span>
              <span className="relative text-[#B66A8A] group-hover:translate-x-1 transition-transform duration-500">→</span>
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  )
}
