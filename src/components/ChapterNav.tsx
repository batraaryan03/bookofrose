'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Link from 'next/link'
import { sections } from '@/content/book'

const sectionMeta: Record<string, { icon: string; desc: string }> = {
  beginning: { icon: '○', desc: 'The opening' },
  insights: { icon: '◈', desc: '18 reflections' },
  stories: { icon: '◇', desc: '5 tales' },
  poems: { icon: '♢', desc: '20 verses' },
  sparrow: { icon: '☉', desc: '7 dialogues' },
  diary: { icon: '◌', desc: 'The heart laid bare' },
}

export function ChapterNav() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 1])
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [30, 0, 0])

  return (
    <section ref={ref} className="bg-[#050505] border-t border-[#B66A8A]/5 px-8 md:px-12 py-24 md:py-32">
      <motion.div style={{ opacity, y }} className="max-w-4xl mx-auto">
        <span className="text-[10px] tracking-[0.3em] uppercase text-[#A1A1AA]/40 block text-center mb-12">
          Explore the Book
        </span>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {sections.map((section, i) => {
            const meta = sectionMeta[section.slug] || { icon: '·', desc: '' }
            const firstHref = `/${section.slug}/${section.chapters[0]?.slug || ''}`
            return (
              <Link
                key={section.slug}
                href={firstHref}
                className="group p-6 rounded-xl border border-[#B66A8A]/10 hover:border-[#B66A8A]/30 bg-[#0B0B0B] hover:bg-[#B66A8A]/[0.03] transition-all duration-500"
              >
                <span className="block text-lg text-[#B66A8A]/50 group-hover:text-[#B66A8A]/70 transition-colors duration-500 mb-3">
                  {meta.icon}
                </span>
                <h3
                  className="text-sm tracking-[0.2em] uppercase text-[#F5F5F5]/70 group-hover:text-[#F5F5F5] transition-colors duration-500 mb-1"
                  style={{ fontFamily: 'var(--font-title)' }}
                >
                  {section.title}
                </h3>
                <p className="text-[10px] tracking-[0.15em] uppercase text-[#A1A1AA]/30 group-hover:text-[#A1A1AA]/50 transition-colors duration-500">
                  {meta.desc || `${section.chapters.length} chapters`}
                </p>
              </Link>
            )
          })}
        </div>
      </motion.div>
    </section>
  )
}
