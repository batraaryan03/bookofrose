'use client'

import { useRef, useState } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { useRouter } from 'next/navigation'

export function CoverReveal() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const router = useRouter()
  const [isOpening, setIsOpening] = useState(false)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'center center'],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 1])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 1])
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [60, 0, 0])
  const glowOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 1])

  const handleOpen = () => {
    if (isOpening) return
    setIsOpening(true)
    setTimeout(() => {
      router.push('/beginning')
    }, 900)
  }

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center bg-[#050505] px-8 py-24 overflow-hidden"
    >
      <motion.div
        style={{ opacity: glowOpacity }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#B66A8A]/5 blur-[120px]"
      />

      <div className="relative z-10 flex flex-col items-center gap-12">
        <motion.div
          style={{ opacity, scale, y }}
          className="relative"
        >
          <motion.div
            style={{ opacity: glowOpacity }}
            className="absolute -inset-16 rounded-full bg-[#B66A8A]/10 blur-[100px]"
          />

          {/* Cover image — clickable */}
          <AnimatePresence>
            {!isOpening ? (
              <motion.button
                onClick={handleOpen}
                className="relative w-[240px] sm:w-[300px] md:w-[380px] lg:w-[420px] cursor-pointer focus:outline-none group"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                <Image
                  src="/cover.jpg"
                  alt="The Book of Rose — Click to enter"
                  width={404}
                  height={522}
                  className="w-full h-auto rounded-sm transition-shadow duration-500 group-hover:shadow-[0_0_80px_rgba(182,106,138,0.25)]"
                  priority
                  style={{
                    boxShadow: '0 0 100px rgba(182,106,138,0.12), 0 40px 100px rgba(0,0,0,0.6)',
                  }}
                />
                <span className="absolute inset-0 flex items-end justify-center pb-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <span className="text-xs tracking-[0.3em] uppercase text-[#A1A1AA]/70 bg-[#050505]/60 backdrop-blur-sm px-4 py-2 rounded-full">
                    Open the Book
                  </span>
                </span>
              </motion.button>
            ) : (
              /* Opening animation */
              <motion.div
                className="relative w-[240px] sm:w-[300px] md:w-[380px] lg:w-[420px]"
                initial={{ rotateY: 0, scale: 1, opacity: 1 }}
                animate={{
                  rotateY: -120,
                  scale: 1.1,
                  opacity: 0,
                  x: -50,
                }}
                transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
                style={{ perspective: 1200, transformOrigin: 'left center' }}
              >
                <Image
                  src="/cover.jpg"
                  alt=""
                  width={404}
                  height={522}
                  className="w-full h-auto rounded-sm"
                  style={{
                    boxShadow: '0 0 100px rgba(182,106,138,0.12), 0 40px 100px rgba(0,0,0,0.6)',
                  }}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <motion.div
          style={{ opacity, y }}
          className="text-center space-y-4"
        >
          <p className="text-sm md:text-base tracking-[0.25em] uppercase text-[#A1A1AA]/65 max-w-lg mx-auto leading-relaxed">
            A philosophical journey through silence, love, dreams, and the heart
          </p>
          <p className="text-xs tracking-[0.2em] uppercase text-[#A1A1AA]/45">
            First Edition — 2024
          </p>
        </motion.div>
      </div>
    </section>
  )
}
