interface Star {
  id: number
  x: number
  y: number
  size: number
  duration: number
  delay: number
}

const starData: Star[] = Array.from({ length: 30 }, (_, i) => {
  const hx = ((i * 2654435761) >>> 0) % 100
  const hy = ((i * 3266489917) >>> 0) % 100
  return {
    id: i,
    x: hx,
    y: hy,
    size: 1 + (i % 3) * 0.5,
    duration: 2.5 + (i % 4) * 1,
    delay: (i % 7) * 0.4,
  }
})

export function StarEffect() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {starData.map((star) => (
        <div
          key={star.id}
          className="absolute rounded-full bg-[#F5F5F5] star-twinkle"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
            animationDuration: `${star.duration}s`,
            animationDelay: `${star.delay}s`,
          }}
        />
      ))}
    </div>
  )
}
