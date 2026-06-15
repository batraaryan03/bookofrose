'use client'

import { motion } from 'framer-motion'
import { useState, useCallback } from 'react'
import { useSearchParams } from 'next/navigation'
import dynamic from 'next/dynamic'

const EffectsCanvas = dynamic(() => import('./EffectsCanvas').then(mod => ({ default: mod.EffectsCanvas })), {
  ssr: false,
  loading: () => null,
})

const amounts = [
  { value: 10, label: '₹10', description: 'A rose petal' },
  { value: 50, label: '₹50', description: 'A rose' },
  { value: 100, label: '₹100', description: 'A bouquet' },
  { value: 500, label: '₹500', description: 'A garden' },
]

export function SupportRose() {
  const searchParams = useSearchParams()
  const paymentStatus = searchParams.get('payment')
  const paymentId = searchParams.get('payment_id')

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
      setError('Please select or enter an amount')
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
    <div className="relative min-h-screen bg-[#050505] overflow-hidden">
      {/* Falling petals background */}
      <div className="absolute inset-0 opacity-40 pointer-events-none">
        <EffectsCanvas effects={['petals']} />
      </div>

      {/* Ambient glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#B66A8A]/[0.03] blur-[100px] pointer-events-none" />

      <div className="relative z-10 px-8 md:px-12 py-28 md:py-36">
        <div className="max-w-[720px] mx-auto text-center">
          {/* Payment status messages */}
          {paymentStatus === 'success' && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-10 p-4 rounded-xl border border-green-500/20 bg-green-500/5"
            >
              <p className="text-base text-green-400/90">
                Thank you for your support! Your generosity means the world.
              </p>
              {paymentId && (
                <p className="text-xs text-green-400/50 mt-2 tracking-wider">
                  Payment ID: {paymentId}
                </p>
              )}
            </motion.div>
          )}

          {paymentStatus === 'failed' && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-10 p-4 rounded-xl border border-red-500/20 bg-red-500/5"
            >
              <p className="text-base text-red-400/80">
                Payment was not completed. Please try again.
              </p>
            </motion.div>
          )}

          {paymentStatus === 'pending' && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-10 p-4 rounded-xl border border-yellow-500/20 bg-yellow-500/5"
            >
              <p className="text-base text-yellow-400/80">
                Your payment is being processed. We&apos;ll update you shortly.
              </p>
            </motion.div>
          )}

          {/* Handwritten quote */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
            className="text-xl md:text-2xl text-[#B66A8A]/70 mb-12 handwriting"
          >
            &ldquo;If these words touched your heart,<br />leave a flower behind.&rdquo;
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="text-3xl md:text-5xl lg:text-6xl font-light mb-6 text-[#F5F5F5]"
          >
            Leave a Flower
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="text-base md:text-lg text-[#A1A1AA]/70 mb-16 leading-relaxed max-w-md mx-auto"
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
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10"
          >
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
          </motion.div>

          {/* Custom amount and payment button */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="flex flex-col items-center gap-6"
          >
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
          </motion.div>

          {/* Back to book */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="mt-16"
          >
            <a
              href="/"
              className="text-sm tracking-[0.25em] uppercase text-[#A1A1AA]/55 hover:text-[#B66A8A]/70 transition-colors duration-500"
            >
              ← Return Home
            </a>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
