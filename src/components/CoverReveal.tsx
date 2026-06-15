'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Image from 'next/image'

export function CoverReveal() {
  const sectionRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'center center'],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 1])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 1])
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [60, 0, 0])

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center bg-[#050505] px-8 py-24"
    >
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[#B66A8A]/5 blur-[100px]" />

      <div className="relative z-10 flex flex-col items-center gap-10">
        {/* Scroll-triggered cover */}
        <motion.div
          style={{ opacity, scale, y }}
          className="relative"
        >
          {/* Glow */}
          <div className="absolute -inset-10 rounded-full bg-[#B66A8A]/8 blur-[80px]" />
          {/* Cover */}
          <div className="relative w-[200px] sm:w-[250px] md:w-[300px] lg:w-[350px]">
            <Image
              src="/cover.jpg"
              alt="The Book of Rose — Book Cover"
              width={404}
              height={522}
              className="w-full h-auto rounded-sm"
              style={{
                boxShadow: '0 0 80px rgba(182,106,138,0.1), 0 30px 80px rgba(0,0,0,0.6)',
              }}
            />
            <div className="absolute inset-0 rounded-sm ring-1 ring-[#B66A8A]/15" />
          </div>
        </motion.div>

        {/* Subtitle below cover */}
        <motion.p
          style={{ opacity, y }}
          className="text-xs tracking-[0.3em] uppercase text-[#A1A1AA]/50 text-center max-w-md"
        >
          A philosophical journey through silence, love, dreams, and the heart
        </motion.p>
      </div>
    </section>
  )
}
