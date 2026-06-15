'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

interface Bird {
  id: number
  y: number
  size: number
  duration: number
  delay: number
  startX: number
}

export function BirdEffect() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" />
  }

  const birds: Bird[] = Array.from({ length: 6 }, (_, i) => ({
    id: i,
    y: 20 + Math.random() * 60,
    size: 8 + Math.random() * 6,
    duration: 12 + Math.random() * 15,
    delay: i * 5 + Math.random() * 8,
    startX: -10,
  }))

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {birds.map((bird) => (
        <motion.div
          key={bird.id}
          className="absolute"
          style={{
            top: `${bird.y}%`,
            left: `${bird.startX}%`,
            width: bird.size,
            height: bird.size * 0.6,
          }}
          animate={{
            x: ['0vw', '120vw'],
            y: [0, -10, 5, -5, 0],
          }}
          transition={{
            duration: bird.duration,
            repeat: Infinity,
            delay: bird.delay,
            ease: 'easeInOut',
            times: [0, 0.25, 0.5, 0.75, 1],
          }}
        >
          <svg viewBox="0 0 20 12" fill="none" className="w-full h-full">
            <path
              d="M0 6C4 2 8 4 10 6C12 4 16 2 20 6C16 8 12 7 10 6C8 7 4 8 0 6Z"
              fill="#B66A8A"
              opacity="0.15"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  )
}
