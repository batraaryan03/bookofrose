'use client'

import { useRef, useState, useCallback } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

// const amounts = [
//   { value: 10, label: '₹10', description: 'A rose petal' },
//   { value: 50, label: '₹50', description: 'A rose' },
//   { value: 100, label: '₹100', description: 'A bouquet' },
//   { value: 500, label: '₹500', description: 'A garden' },
// ]

export function DonationSection() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 1])
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [30, 0, 0])

  const [selectedAmount, setSelectedAmount] = useState<number | null>(null)
  const [customAmount, setCustomAmount] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const getAmount = useCallback(() => {
    if (selectedAmount) return selectedAmount
    if (customAmount) {
      const val = parseInt(customAmount, 10)
      if (!isNaN(val) && val >= 10) return val
    }
    return null
  }, [selectedAmount, customAmount])

  const handlePayment = async () => {
    const amount = getAmount()
    if (!amount) {
      setError('Please enter an amount')
      return
    }

    setError('')
    setIsLoading(true)

    try {
      const res = await fetch('/api/payments/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount }),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Failed to create payment')
      }

      window.location.href = data.longurl
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
      setIsLoading(false)
    }
  }

  return (
    <section ref={ref} className="bg-[#050505] border-t border-[#B66A8A]/5 px-8 md:px-12 py-24 md:py-32">
      <motion.div style={{ opacity, y }} className="max-w-2xl mx-auto text-center">
        {/* Handwritten quote */}
        <p className="text-xl md:text-2xl text-[#B66A8A]/70 mb-12 handwriting">
          &ldquo;If these words touched your heart,<br />leave a flower behind.&rdquo;
        </p>

        <h2 className="text-2xl md:text-3xl lg:text-4xl font-light mb-6 text-[#F5F5F5]">
          Leave a Flower
        </h2>

        <p className="text-base md:text-lg text-[#A1A1AA]/70 mb-12 leading-relaxed max-w-md mx-auto">
          The Book of Rose was written from the heart, offered freely to the world.
          If it brought light to your journey, your support helps this message reach
          those who need it most.
        </p>

        {/* Amount options */}
        {/* <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {amounts.map((amount) => (
            <button
              key={amount.value}
              onClick={() => {
                setSelectedAmount(amount.value)
                setCustomAmount('')
                setError('')
              }}
              className={`group relative px-4 py-6 rounded-xl border transition-all duration-500 ${
                selectedAmount === amount.value
                  ? 'border-[#B66A8A]/60 bg-[#B66A8A]/10'
                  : 'border-[#B66A8A]/10 hover:border-[#B66A8A]/40 bg-[#0B0B0B] hover:bg-[#B66A8A]/5'
              }`}
            >
              <span className={`block text-lg md:text-xl transition-colors duration-500 ${
                selectedAmount === amount.value
                  ? 'text-[#F5F5F5]'
                  : 'text-[#F5F5F5]/80 group-hover:text-[#F5F5F5]'
              }`}>
                {amount.label}
              </span>
              <span className="block text-xs text-[#A1A1AA]/55 mt-2">
                {amount.description}
              </span>
            </button>
          ))}
        </div> */}

        {/* Custom amount and button */}
        <div className="flex flex-col items-center gap-6">
          <input
            type="number"
            placeholder="Custom amount (₹)"
            value={customAmount}
            onChange={(e) => {
              setCustomAmount(e.target.value)
              setSelectedAmount(null)
              setError('')
            }}
            className="w-56 px-5 py-3 bg-transparent border border-[#B66A8A]/20 rounded-lg text-center text-base text-[#F5F5F5]/85 placeholder-[#A1A1AA]/45 focus:outline-none focus:border-[#B66A8A]/50 transition-all duration-500"
          />
          {error && (
            <p className="text-xs text-red-400/70 tracking-wide">{error}</p>
          )}
          <button
            onClick={handlePayment}
            disabled={isLoading}
            className="group text-base tracking-[0.3em] uppercase text-[#A1A1AA]/80 hover:text-[#F5F5F5] transition-colors duration-500 mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Redirecting...' : 'Support The Rose'}
          </button>
        </div>
      </motion.div>
    </section>
  )
}
