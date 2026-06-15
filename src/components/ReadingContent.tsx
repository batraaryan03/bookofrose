'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import type { Chapter } from '@/content/book'
import { StarEffect } from './StarEffect'

const EffectsCanvas = dynamic(() => import('./EffectsCanvas').then(mod => ({ default: mod.EffectsCanvas })), {
  ssr: false,
  loading: () => null,
})

interface ReadingContentProps {
  chapter: Chapter
  prev?: Chapter | null
  next?: Chapter | null
}

export function ReadingContent({ chapter, prev, next }: ReadingContentProps) {
  const lines = chapter.content.split('\n').filter(l => l.trim().length > 0)

  const chapterEffects: string[] = []
  if (chapter.specialEffect === 'leaves') chapterEffects.push('leaves')
  if (chapter.specialEffect === 'birds') chapterEffects.push('petals')
  if (chapter.specialEffect === 'petals') chapterEffects.push('petals')

  return (
    <div className="relative min-h-screen bg-[#050505]">
      {chapter.specialEffect === 'stars' && <StarEffect />}
      {chapterEffects.length > 0 && (
        <div className="fixed inset-0 z-0 pointer-events-none opacity-30">
          <EffectsCanvas effects={chapterEffects as import('./EffectsCanvas').EffectType[]} />
        </div>
      )}

      <article className="relative z-10 w-full max-w-2xl lg:max-w-[720px] mx-auto px-8 md:px-12 py-28 md:py-36">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="mb-12 text-center"
        >
          <span className="text-xs tracking-[0.3em] uppercase text-[#A1A1AA]/60">
            {chapter.section}
          </span>
          <div className="mt-4 w-12 h-[1px] bg-[#B66A8A]/30 mx-auto" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light mb-16 leading-tight text-[#F5F5F5] text-center"
        >
          {chapter.title}
        </motion.h1>

        <div className="space-y-6 md:space-y-8">
          {lines.map((line, index) => (
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.3 + index * 0.04,
                ease: 'easeOut',
              }}
              className="text-lg md:text-xl lg:text-2xl leading-[2] text-[#F5F5F5] font-light text-center"
            >
              {line.startsWith('-') ? (
                <span className="block text-center text-[#B66A8A]/70 italic mt-6">{line}</span>
              ) : line.startsWith('O,') || line.startsWith('O ') || line.startsWith('Sparrow') || line.startsWith('Rose') || line.startsWith('Saint') || line.startsWith('Lily') || line.startsWith('Sofia') || line.startsWith('Old man') ? (
                <span className="text-[#B66A8A]/80">{line}</span>
              ) : line.includes(' : ') ? (
                <span>
                  <span className="text-[#B66A8A]/70 text-sm md:text-base tracking-[0.1em] uppercase">
                    {line.split(' : ')[0]}
                  </span>
                  <span className="text-[#F5F5F5]/85">
                    {' : '}{line.split(' : ').slice(1).join(' : ')}
                  </span>
                </span>
              ) : (
                line
              )}
            </motion.p>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1.5 }}
          className="my-24 flex items-center justify-center gap-4"
        >
          <div className="w-16 h-[1px] bg-[#B66A8A]/20" />
          <div className="w-2 h-2 rounded-full bg-[#B66A8A]/30" />
          <div className="w-16 h-[1px] bg-[#B66A8A]/20" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="text-center mb-24"
        >
          <p className="text-sm tracking-[0.2em] uppercase text-[#A1A1AA]/60 mb-6">
            If these words touched your heart
          </p>
          <Link
            href="/support"
            className="text-sm tracking-[0.25em] uppercase text-[#A1A1AA]/80 hover:text-[#F5F5F5] transition-colors duration-500 mt-4"
          >
            Leave a Flower
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="flex items-center justify-between border-t border-[#B66A8A]/10 pt-10"
        >
          <div className="min-w-0 max-w-[45%]">
            {prev ? (
              <Link
                href={`/${prev.sectionSlug}/${prev.slug}`}
                className="group flex flex-col items-start gap-1"
              >
                <span className="text-xs tracking-[0.2em] uppercase text-[#A1A1AA]/50 group-hover:text-[#A1A1AA]/70 transition-colors duration-500">
                  Previous
                </span>
                <span className="text-base text-[#A1A1AA]/75 group-hover:text-[#F5F5F5]/90 transition-colors duration-500 truncate">
                  ← {prev.title}
                </span>
              </Link>
            ) : (
              <div />
            )}
          </div>
          <div className="min-w-0 max-w-[45%]">
            {next ? (
              <Link
                href={`/${next.sectionSlug}/${next.slug}`}
                className="group flex flex-col items-end gap-1 text-right"
              >
                <span className="text-xs tracking-[0.2em] uppercase text-[#A1A1AA]/50 group-hover:text-[#A1A1AA]/70 transition-colors duration-500">
                  Next
                </span>
                <span className="text-base text-[#A1A1AA]/75 group-hover:text-[#F5F5F5]/90 transition-colors duration-500 truncate">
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
