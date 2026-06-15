'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useAnimation } from 'framer-motion'

interface Petal {
  id: number
  x: number
  size: number
  duration: number
  delay: number
  rotation: number
  opacity: number
}

export function PetalEffect() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden" />
  }

  const petals: Petal[] = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    size: 4 + Math.random() * 8,
    duration: 15 + Math.random() * 20,
    delay: Math.random() * 15,
    rotation: Math.random() * 360,
    opacity: 0.1 + Math.random() * 0.2,
  }))

  return (
    <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          className="absolute"
          style={{
            left: `${petal.x}%`,
            top: '-5%',
            width: petal.size,
            height: petal.size * 0.6,
          }}
          animate={{
            y: ['0vh', '120vh'],
            rotate: [petal.rotation, petal.rotation + 360],
            opacity: [0, petal.opacity, petal.opacity * 0.5, 0],
          }}
          transition={{
            duration: petal.duration,
            repeat: Infinity,
            delay: petal.delay,
            ease: 'linear',
          }}
        >
          <svg
            viewBox="0 0 10 6"
            className="w-full h-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M5 0C3 0 0 2 0 3C0 4 3 6 5 6C7 6 10 4 10 3C10 2 7 0 5 0Z"
              fill="#B66A8A"
              opacity="0.3"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  )
}
