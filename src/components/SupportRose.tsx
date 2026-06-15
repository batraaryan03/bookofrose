'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

export function SupportRose() {
  const [hoveredAmount, setHoveredAmount] = useState<number | null>(null)

  const amounts = [
    { value: 100, label: '₹100', description: 'A rose petal' },
    { value: 500, label: '₹500', description: 'A rose' },
    { value: 1000, label: '₹1,000', description: 'A bouquet' },
    { value: 5000, label: '₹5,000', description: 'A garden' },
  ]

  return (
    <div className="min-h-screen bg-[#050505] px-6 py-24 md:py-32">
      <div className="max-w-[680px] mx-auto text-center">
        {/* Handwritten quote */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="text-lg md:text-xl text-[#B66A8A]/60 mb-12"
          style={{ fontFamily: 'var(--font-hand)' }}
        >
          &ldquo;If these words touched your heart,<br />leave a flower behind.&rdquo;
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="text-3xl md:text-4xl font-light mb-6 text-[#F5F5F5]"
          style={{ fontFamily: 'var(--font-title)' }}
        >
          Leave a Flower
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="text-sm text-[#A1A1AA]/60 mb-12 leading-relaxed max-w-md mx-auto"
        >
          The Book of Rose was written from the heart, offered freely to the world.
          If it brought light to your journey, your support helps this message reach
          those who need it most.
        </motion.p>

        {/* Amount options */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8"
        >
          {amounts.map((amount) => (
            <button
              key={amount.value}
              onMouseEnter={() => setHoveredAmount(amount.value)}
              onMouseLeave={() => setHoveredAmount(null)}
              className="group relative px-4 py-6 rounded-xl border border-[#B66A8A]/10 hover:border-[#B66A8A]/40 bg-[#0B0B0B] hover:bg-[#B66A8A]/5 transition-all duration-500"
            >
              <span className="block text-lg text-[#F5F5F5]/80 group-hover:text-[#F5F5F5] transition-colors duration-500">
                {amount.label}
              </span>
              <span className="block text-[10px] text-[#A1A1AA]/40 mt-1">
                {amount.description}
              </span>
            </button>
          ))}
        </motion.div>

        {/* Custom amount */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mb-8"
        >
          <input
            type="number"
            placeholder="Custom amount (₹)"
            className="w-48 px-4 py-2.5 bg-transparent border border-[#B66A8A]/20 rounded-lg text-center text-sm text-[#F5F5F5]/70 placeholder-[#A1A1AA]/30 focus:outline-none focus:border-[#B66A8A]/50 transition-all duration-500"
          />
        </motion.div>

        {/* Payment button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
        >
          <button className="group relative inline-flex items-center gap-3 px-10 py-3.5">
            <span className="absolute inset-0 border border-[#B66A8A]/30 rounded-full transition-all duration-700 group-hover:border-[#B66A8A]/60 group-hover:bg-[#B66A8A]/5" />
            <span className="relative text-sm tracking-[0.3em] uppercase text-[#A1A1AA]/70 group-hover:text-[#F5F5F5] transition-colors duration-500">
              Support The Rose
            </span>
            <span className="relative text-[#B66A8A] group-hover:scale-110 transition-transform duration-500">
              🌹
            </span>
          </button>
        </motion.div>

        {/* Note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
          className="mt-12 text-[10px] tracking-[0.2em] uppercase text-[#A1A1AA]/20"
        >
          Payment integration coming soon
        </motion.p>

        {/* Back to book */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2.2 }}
          className="mt-8"
        >
          <a
            href="/beginning"
            className="text-xs tracking-[0.25em] uppercase text-[#A1A1AA]/40 hover:text-[#B66A8A]/60 transition-colors duration-500"
          >
            ← Return to the Book
          </a>
        </motion.div>
      </div>
    </div>
  )
}
