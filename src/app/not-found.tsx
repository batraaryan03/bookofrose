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
    <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center px-6">
      <div className="max-w-md mx-auto text-center">
        {/* Sacred line */}
        {showLine && (
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '2rem' }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            className="h-[1px] bg-[#B66A8A]/30 mx-auto mb-8"
          />
        )}

        {/* The void */}
        {showBody && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2, ease: 'easeOut' }}
          >
            <p
              className="text-6xl md:text-7xl font-light text-[#A1A1AA]/20 mb-6"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              —
            </p>

            <h1
              className="text-lg md:text-xl font-light text-[#A1A1AA]/60 mb-4 leading-relaxed"
              style={{ fontFamily: 'var(--font-title)' }}
            >
              This page does not exist.
            </h1>

            <div className="w-8 h-[1px] bg-[#B66A8A]/20 mx-auto my-6" />

            <p
              className="text-sm text-[#A1A1AA]/40 leading-relaxed italic"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              &ldquo;Neither a path nor a secret.<br />
              Beyond theories. Nought a prescription.<br />
              Nothing to teach. And nothing to know.&rdquo;
            </p>

            <p
              className="text-xs text-[#A1A1AA]/20 mt-6 leading-relaxed"
              style={{ fontFamily: 'var(--font-hand)' }}
            >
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
            className="mt-10"
          >
            <Link
              href="/"
              className="group inline-flex items-center gap-2 px-6 py-2.5 border border-[#B66A8A]/20 rounded-full hover:border-[#B66A8A]/50 hover:bg-[#B66A8A]/5 transition-all duration-500"
            >
              <span className="text-xs tracking-[0.25em] uppercase text-[#A1A1AA]/70 group-hover:text-[#F5F5F5] transition-colors duration-500">
                Return to the Beginning
              </span>
              <span className="text-[#B66A8A] group-hover:translate-x-1 transition-transform duration-500">→</span>
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  )
}
