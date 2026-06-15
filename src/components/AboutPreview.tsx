'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Link from 'next/link'

export function AboutPreview() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  const opacity = useTransform(scrollYProgress, [0, 0.6, 1], [0, 1, 1])
  const y = useTransform(scrollYProgress, [0, 0.6, 1], [40, 0, 0])

  return (
    <section ref={ref} className="bg-[#050505] border-t border-[#B66A8A]/5 px-8 md:px-12 py-24 md:py-32">
      <motion.div style={{ opacity, y }} className="max-w-2xl mx-auto text-center">
        <span className="text-xs tracking-[0.3em] uppercase text-[#A1A1AA]/60 block mb-6">
          About The Rose
        </span>
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-light text-[#F5F5F5] mb-8 leading-relaxed">
          The Book of Rose is  <br /> not a book you read. <br />
          <span className="text-[#B66A8A]/70">It is a book you feel.</span>
        </h2>
        <p className="text-base md:text-lg text-[#A1A1AA]/70 leading-relaxed max-w-lg mx-auto mb-10">
          Written in silence, in the spaces between thoughts — it does not teach, it does not preach.
          It simply is, like a rose that blooms without asking why.
        </p>
        <Link
          href="/about"
          className="inline-flex items-center gap-2 text-sm tracking-[0.25em] uppercase text-[#A1A1AA]/55 hover:text-[#B66A8A]/70 transition-colors duration-500"
        >
          Learn more →
        </Link>
      </motion.div>
    </section>
  )
}
