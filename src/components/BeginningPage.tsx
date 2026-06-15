'use client'

import { motion } from 'framer-motion'
import { getChapter, getAdjacentChapters } from '@/content/book'
import { ReadingContent } from './ReadingContent'
import { notFound } from 'next/navigation'
import dynamic from 'next/dynamic'

const EffectsCanvas = dynamic(() => import('./EffectsCanvas').then(mod => ({ default: mod.EffectsCanvas })), {
  ssr: false,
  loading: () => null,
})

export function BeginningPage() {
  const chapter = getChapter('beginning', 'beginning')
  if (!chapter) notFound()
  const { prev, next } = getAdjacentChapters('beginning', 'beginning')

  return (
    <div className="relative min-h-screen bg-[#050505] overflow-hidden">
      {/* Dramatic red glow behind content */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[8%] left-1/2 -translate-x-1/2 w-[1000px] h-[800px] rounded-full bg-[radial-gradient(ellipse_at_center,_rgba(180,30,45,0.35)_0%,_rgba(140,20,30,0.2)_40%,_transparent_70%)]" />
        <div className="absolute top-[12%] left-1/2 -translate-x-1/2 w-[600px] h-[500px] rounded-full bg-[radial-gradient(ellipse_at_center,_rgba(220,40,60,0.25)_0%,_transparent_60%)]" />
      </div>

      {/* Falling petals */}
      <div className="fixed inset-0 opacity-50 pointer-events-none z-[1]">
        <EffectsCanvas effects={['petals']} />
      </div>

      <div className="relative z-10">
        <ReadingContent chapter={chapter} prev={prev} next={next} />
      </div>
    </div>
  )
}
