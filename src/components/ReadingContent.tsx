'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import type { Chapter } from '@/content/book'
import { LeafEffect } from './LeafEffect'
import { StarEffect } from './StarEffect'
import { BirdEffect } from './BirdEffect'
import { PetalEffect } from './PetalEffect'

interface ReadingContentProps {
  chapter: Chapter
  prev?: Chapter | null
  next?: Chapter | null
}

export function ReadingContent({ chapter, prev, next }: ReadingContentProps) {
  const lines = chapter.content.split('\n').filter(l => l.trim().length > 0)

  return (
    <div className="relative min-h-screen bg-[#050505]">
      {/* Special effects for certain chapters */}
      {chapter.specialEffect === 'leaves' && <LeafEffect />}
      {chapter.specialEffect === 'stars' && <StarEffect />}
      {chapter.specialEffect === 'birds' && <BirdEffect />}
      {chapter.specialEffect === 'petals' && <PetalEffect />}

      {/* Chapter content */}
      <article className="relative z-10 max-w-[680px] mx-auto px-6 py-24 md:py-32">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="mb-12"
        >
          <span className="text-[10px] tracking-[0.3em] uppercase text-[#A1A1AA]/40">
            {chapter.section}
          </span>
          <div className="mt-3 w-8 h-[1px] bg-[#B66A8A]/30" />
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="text-3xl sm:text-4xl md:text-5xl font-light mb-12 leading-tight text-[#F5F5F5]"
          style={{ fontFamily: 'var(--font-title)' }}
        >
          {chapter.title}
        </motion.h1>

        {/* Content lines */}
        <div className="space-y-4 md:space-y-5">
          {lines.map((line, index) => (
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.4 + index * 0.05,
                ease: 'easeOut',
              }}
              className="text-base md:text-lg leading-[1.9] text-[#F5F5F5]/85 font-light"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              {line.startsWith('-') ? (
                <span className="block text-right text-[#B66A8A]/60 mt-4">{line}</span>
              ) : line.startsWith('O,') || line.startsWith('O ') ? (
                <span className="italic text-[#B66A8A]/70">{line}</span>
              ) : line.includes(' : ') ? (
                <span>
                  <span className="text-[#B66A8A]/60 text-sm tracking-[0.1em]">
                    {line.split(' : ')[0]}
                  </span>
                  <span className="text-[#F5F5F5]/70">
                    {' : '}{line.split(' : ').slice(1).join(' : ')}
                  </span>
                </span>
              ) : (
                line
              )}
            </motion.p>
          ))}
        </div>

        {/* Sacred divider */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1.5 }}
          className="my-16 flex items-center justify-center gap-3"
        >
          <div className="w-8 h-[1px] bg-[#B66A8A]/20" />
          <div className="w-1 h-1 rounded-full bg-[#B66A8A]/30" />
          <div className="w-8 h-[1px] bg-[#B66A8A]/20" />
        </motion.div>

        {/* Support The Rose */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="text-center mb-16"
        >
          <p className="text-xs tracking-[0.2em] uppercase text-[#A1A1AA]/40 mb-4">
            If these words touched your heart
          </p>
          <Link
            href="/support"
            className="group inline-flex items-center gap-2 px-6 py-2.5 border border-[#B66A8A]/20 rounded-full hover:border-[#B66A8A]/50 hover:bg-[#B66A8A]/5 transition-all duration-500"
          >
            <span className="text-xs tracking-[0.25em] uppercase text-[#A1A1AA]/70 group-hover:text-[#F5F5F5] transition-colors duration-500">
              Leave a Flower
            </span>
            <span className="text-[#B66A8A] text-sm">🕊</span>
          </Link>
        </motion.div>

        {/* Navigation between chapters */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="flex items-center justify-between border-t border-[#B66A8A]/10 pt-8"
        >
          <div>
            {prev ? (
              <Link
                href={`/${prev.sectionSlug}/${prev.slug}`}
                className="group flex flex-col items-start gap-1"
              >
                <span className="text-[10px] tracking-[0.2em] uppercase text-[#A1A1AA]/30 group-hover:text-[#A1A1AA]/60 transition-colors duration-500">
                  Previous
                </span>
                <span className="text-sm text-[#A1A1AA]/60 group-hover:text-[#F5F5F5]/80 transition-colors duration-500">
                  ← {prev.title}
                </span>
              </Link>
            ) : (
              <div />
            )}
          </div>
          <div>
            {next ? (
              <Link
                href={`/${next.sectionSlug}/${next.slug}`}
                className="group flex flex-col items-end gap-1 text-right"
              >
                <span className="text-[10px] tracking-[0.2em] uppercase text-[#A1A1AA]/30 group-hover:text-[#A1A1AA]/60 transition-colors duration-500">
                  Next
                </span>
                <span className="text-sm text-[#A1A1AA]/60 group-hover:text-[#F5F5F5]/80 transition-colors duration-500">
                  {next.title} →
                </span>
              </Link>
            ) : (
              <div />
            )}
          </div>
        </motion.div>
      </article>
    </div>
  )
}
