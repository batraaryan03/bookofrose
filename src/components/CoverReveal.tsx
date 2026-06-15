'use client'

import { useRef, useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Image from 'next/image'

interface Petal {
  id: number
  left: number
  size: number
  delay: number
  duration: number
  rotate: number
  driftX: number
}

function PetalFlow() {
  const [particles, setParticles] = useState<Petal[]>([])

  useEffect(() => {
    setParticles(
      Array.from({ length: 20 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 4 + Math.random() * 8,
        delay: Math.random() * 3,
        duration: 4 + Math.random() * 4,
        rotate: Math.random() * 360,
        driftX: (Math.random() - 0.5) * 100,
      }))
    )
  }, [])

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-[#B66A8A]"
          style={{
            left: `${p.left}%`,
            top: '-10%',
            width: p.size,
            height: p.size * 1.3,
            opacity: 0,
          }}
          animate={{
            y: [0, '110vh'],
            x: [0, p.driftX],
            rotate: [p.rotate, p.rotate + 180],
            opacity: [0, 0.5, 0.3, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  )
}

export function CoverReveal() {
  const sectionRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'center center'],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 1])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 1])
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [60, 0, 0])
  const glowOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 1])

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center bg-[#050505] px-8 py-24 overflow-hidden"
    >
      {/* Background glow */}
      <motion.div
        style={{ opacity: glowOpacity }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#B66A8A]/5 blur-[120px]"
      />

      {/* Flowing petals toward the cover */}
      <PetalFlow />

      <div className="relative z-10 flex flex-col items-center gap-12">
        {/* Scroll-triggered cover */}
        <motion.div
          style={{ opacity, scale, y }}
          className="relative"
        >
          {/* Glow behind cover */}
          <motion.div
            style={{ opacity: glowOpacity }}
            className="absolute -inset-16 rounded-full bg-[#B66A8A]/10 blur-[100px]"
          />

          {/* Petals orbiting the cover */}
          <motion.div
            className="absolute -inset-20"
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
          >
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="absolute w-2 h-2 rounded-full bg-[#B66A8A]/30"
                style={{
                  top: `${50 + 45 * Math.sin((i * 360) / 8 * Math.PI / 180)}%`,
                  left: `${50 + 45 * Math.cos((i * 360) / 8 * Math.PI / 180)}%`,
                }}
              />
            ))}
          </motion.div>

          {/* Cover image */}
          <div className="relative w-[240px] sm:w-[300px] md:w-[380px] lg:w-[420px]">
            <Image
              src="/cover.jpg"
              alt="The Book of Rose — Book Cover"
              width={404}
              height={522}
              className="w-full h-auto rounded-sm"
              priority
              style={{
                boxShadow: '0 0 100px rgba(182,106,138,0.12), 0 40px 100px rgba(0,0,0,0.6)',
              }}
            />
            <div className="absolute inset-0 rounded-sm ring-1 ring-[#B66A8A]/20" />
          </div>
        </motion.div>

        {/* Text below cover */}
        <motion.div
          style={{ opacity, y }}
          className="text-center space-y-4"
        >
          <p className="text-sm md:text-base tracking-[0.25em] uppercase text-[#A1A1AA]/50 max-w-lg mx-auto leading-relaxed">
            A philosophical journey through silence, love, dreams, and the heart
          </p>
          <p className="text-xs tracking-[0.2em] uppercase text-[#A1A1AA]/30">
            First Edition — 2024
          </p>
        </motion.div>
      </div>
    </section>
  )
}
