'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { sections } from '@/content/book'

export function ChapterList() {
  return (
    <div className="min-h-screen bg-[#050505] px-6 py-24 md:py-32">
      <div className="max-w-3xl mx-auto">
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="text-4xl md:text-5xl font-light mb-16 text-center text-[#F5F5F5]"
          style={{ fontFamily: 'var(--font-title)' }}
        >
          Contents
        </motion.h1>

        <div className="space-y-16">
          {sections.map((section, sectionIndex) => (
            <motion.div
              key={section.slug}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: sectionIndex * 0.15 }}
            >
              <h2
                className="text-xs tracking-[0.3em] uppercase text-[#B66A8A]/60 mb-6"
                style={{ fontFamily: 'var(--font-title)' }}
              >
                {section.title}
              </h2>

              <div className="space-y-0">
                {section.chapters.map((chapter, chapterIndex) => (
                  <motion.div
                    key={chapter.slug}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: sectionIndex * 0.15 + chapterIndex * 0.03,
                    }}
                  >
                    <Link
                      href={`/${chapter.sectionSlug}/${chapter.slug}`}
                      className="group flex items-center gap-4 py-2.5 border-b border-[#B66A8A]/5 hover:border-[#B66A8A]/20 transition-all duration-500"
                    >
                      <span className="w-6 text-[10px] text-[#A1A1AA]/30 font-mono">
                        {String(chapterIndex + 1).padStart(2, '0')}
                      </span>
                      <span className="text-sm md:text-base text-[#A1A1AA]/70 group-hover:text-[#F5F5F5]/90 transition-colors duration-500 font-light">
                        {chapter.title}
                      </span>
                      <span className="ml-auto text-[10px] text-[#A1A1AA]/20 group-hover:text-[#B66A8A]/40 transition-colors duration-500">
                        →
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
