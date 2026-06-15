'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#050505] px-6 py-24 md:py-32">
      <div className="max-w-[680px] mx-auto">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="mb-12"
        >
          <span className="text-[10px] tracking-[0.3em] uppercase text-[#A1A1AA]/40">
            About
          </span>
          <div className="mt-3 w-8 h-[1px] bg-[#B66A8A]/30" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="text-3xl md:text-5xl font-light mb-8 text-[#F5F5F5]"
          style={{ fontFamily: 'var(--font-title)' }}
        >
          About The Rose
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-base md:text-lg leading-[1.9] text-[#F5F5F5]/80 mb-8"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          The Book of Rose is not a book you read. It is a book you feel.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="text-base md:text-lg leading-[1.9] text-[#F5F5F5]/70 mb-8"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          It was written in silence, in the spaces between thoughts, in the moments
          when the heart speaks louder than the mind. It does not teach. It does not
          preach. It simply is — like a rose that blooms without asking why.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="text-base md:text-lg leading-[1.9] text-[#F5F5F5]/70 mb-8"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          The Rose is a metaphor for the heart — pure, vulnerable, beautiful in its
          impermanence. The Sparrow is the soul that seeks. The Diary is the raw,
          unfiltered truth of one who has seen too much to remain silent.
        </motion.p>

        <motion.blockquote
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="border-l border-[#B66A8A]/30 pl-6 my-12"
        >
          <p
            className="text-lg md:text-xl leading-relaxed text-[#B66A8A]/60 italic"
            style={{ fontFamily: 'var(--font-hand)' }}
          >
            &ldquo;Let yours heart guide you. Let silence speak for you. And let shadows show you the way.&rdquo;
          </p>
        </motion.blockquote>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.3 }}
          className="text-center mt-16"
        >
          <Link
            href="/beginning"
            className="group inline-flex items-center gap-2 px-6 py-2.5 border border-[#B66A8A]/20 rounded-full hover:border-[#B66A8A]/50 hover:bg-[#B66A8A]/5 transition-all duration-500"
          >
            <span className="text-xs tracking-[0.25em] uppercase text-[#A1A1AA]/70 group-hover:text-[#F5F5F5] transition-colors duration-500">
              Enter The Book
            </span>
            <span className="text-[#B66A8A] group-hover:translate-x-1 transition-transform duration-500">→</span>
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
