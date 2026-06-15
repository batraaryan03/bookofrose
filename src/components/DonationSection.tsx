'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const amounts = [
  { value: 100, label: '₹100', description: 'A rose petal' },
  { value: 500, label: '₹500', description: 'A rose' },
  { value: 1000, label: '₹1,000', description: 'A bouquet' },
  { value: 5000, label: '₹5,000', description: 'A garden' },
]

export function DonationSection() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 1])
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [30, 0, 0])

  return (
    <section ref={ref} className="bg-[#050505] border-t border-[#B66A8A]/5 px-8 md:px-12 py-24 md:py-32">
      <motion.div style={{ opacity, y }} className="max-w-2xl mx-auto text-center">
        {/* Handwritten quote */}
        <p
          className="text-lg md:text-xl text-[#B66A8A]/60 mb-10"
          style={{ fontFamily: 'var(--font-hand)' }}
        >
          &ldquo;If these words touched your heart,<br />leave a flower behind.&rdquo;
        </p>

        <h2
          className="text-2xl md:text-3xl font-light mb-4 text-[#F5F5F5]"
          style={{ fontFamily: 'var(--font-title)' }}
        >
          Leave a Flower
        </h2>

        <p className="text-sm text-[#A1A1AA]/60 mb-10 leading-relaxed max-w-md mx-auto">
          The Book of Rose was written from the heart, offered freely to the world.
          If it brought light to your journey, your support helps this message reach
          those who need it most.
        </p>

        {/* Amount options */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          {amounts.map((amount) => (
            <button
              key={amount.value}
              className="group relative px-4 py-5 rounded-xl border border-[#B66A8A]/10 hover:border-[#B66A8A]/40 bg-[#0B0B0B] hover:bg-[#B66A8A]/5 transition-all duration-500"
            >
              <span className="block text-base text-[#F5F5F5]/80 group-hover:text-[#F5F5F5] transition-colors duration-500">
                {amount.label}
              </span>
              <span className="block text-[10px] text-[#A1A1AA]/40 mt-1">
                {amount.description}
              </span>
            </button>
          ))}
        </div>

        {/* Custom amount and button */}
        <div className="flex flex-col items-center gap-4">
          <input
            type="number"
            placeholder="Custom amount (₹)"
            className="w-48 px-4 py-2.5 bg-transparent border border-[#B66A8A]/20 rounded-lg text-center text-sm text-[#F5F5F5]/70 placeholder-[#A1A1AA]/30 focus:outline-none focus:border-[#B66A8A]/50 transition-all duration-500"
          />
          <button className="group relative inline-flex items-center gap-3 px-10 py-3.5">
            <span className="absolute inset-0 border border-[#B66A8A]/30 rounded-full transition-all duration-700 group-hover:border-[#B66A8A]/60 group-hover:bg-[#B66A8A]/5" />
            <span className="relative text-sm tracking-[0.3em] uppercase text-[#A1A1AA]/70 group-hover:text-[#F5F5F5] transition-colors duration-500">
              Support The Rose
            </span>
            <span className="relative text-[#B66A8A] group-hover:scale-110 transition-transform duration-500">🌹</span>
          </button>
          <p className="text-[10px] tracking-[0.2em] uppercase text-[#A1A1AA]/20 mt-2">
            Payment integration coming soon
          </p>
        </div>
      </motion.div>
    </section>
  )
}
