'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import dynamic from 'next/dynamic'

const EffectsCanvas = dynamic(() => import('@/components/EffectsCanvas').then(mod => ({ default: mod.EffectsCanvas })), {
  ssr: false,
  loading: () => null,
})

export default function AboutPage() {
  return (
    <div className="relative min-h-screen bg-[#050505] overflow-hidden">
      {/* Falling petals background */}
      <div className="absolute inset-0 opacity-40 pointer-events-none">
        <EffectsCanvas effects={['petals']} />
      </div>

      <div className="relative z-10 px-8 md:px-12 py-28 md:py-36">
        <div className="max-w-[720px] mx-auto text-center">
          {/* Section label */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="mb-12"
          >
            <span className="text-xs tracking-[0.3em] uppercase text-[#A1A1AA]/60">
              About
            </span>
            <div className="mt-4 w-12 h-[1px] bg-[#B66A8A]/30 mx-auto" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="text-3xl md:text-5xl lg:text-6xl font-light mb-10 text-[#F5F5F5]"
          >
            About The Rose
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-lg md:text-xl lg:text-2xl leading-[2] text-[#F5F5F5] mb-10"
          >
            The Book of Rose is not a book you read. It is a book you feel.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="text-base md:text-lg leading-[2] text-[#F5F5F5]/90 mb-8"
          >
            It was written in silence, in the spaces between thoughts, in the moments
            when the heart speaks louder than the mind. It does not teach. It does not
            preach. It simply is — like a rose that blooms without asking why.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
            className="text-base md:text-lg leading-[2] text-[#F5F5F5]/90 mb-10"
          >
            The Rose is a metaphor for the heart — pure, vulnerable, beautiful in its
            impermanence. The Sparrow is the soul that seeks. The Diary is the raw,
            unfiltered truth of one who has seen too much to remain silent.
          </motion.p>

          <motion.blockquote
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.1 }}
            className="border-t border-b border-[#B66A8A]/20 py-8 my-16"
          >
            <p className="text-lg md:text-xl leading-relaxed text-[#B66A8A]/70 italic">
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
              className="text-base tracking-[0.25em] uppercase text-[#A1A1AA]/80 hover:text-[#F5F5F5] transition-colors duration-500"
            >
              Enter The Book
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
