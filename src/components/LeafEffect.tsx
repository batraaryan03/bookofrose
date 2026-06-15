'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

interface Leaf {
  id: number
  x: number
  size: number
  duration: number
  delay: number
  rotation: number
}

export function LeafEffect() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" />
  }

  const leaves: Leaf[] = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    size: 8 + Math.random() * 12,
    duration: 20 + Math.random() * 25,
    delay: Math.random() * 20,
    rotation: Math.random() * 360,
  }))

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {leaves.map((leaf) => (
        <motion.div
          key={leaf.id}
          className="absolute"
          style={{
            left: `${leaf.x}%`,
            top: '-10%',
            width: leaf.size,
            height: leaf.size * 1.4,
          }}
          animate={{
            y: ['0vh', '120vh'],
            x: [0, 30, -20, 10, 0],
            rotate: [leaf.rotation, leaf.rotation + 720],
            opacity: [0, 0.3, 0.2, 0.1, 0],
          }}
          transition={{
            duration: leaf.duration,
            repeat: Infinity,
            delay: leaf.delay,
            ease: 'linear',
          }}
        >
          <svg viewBox="0 0 12 18" fill="none" className="w-full h-full">
            <path
              d="M6 0C3 2 0 6 0 9C0 13 3 16 6 18C9 16 12 13 12 9C12 6 9 2 6 0Z"
              fill="#B66A8A"
              opacity="0.2"
            />
            <path
              d="M6 0C4 3 2 6 2 9C2 12 4 15 6 17"
              stroke="#B66A8A"
              strokeWidth="0.3"
              opacity="0.15"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  )
}
