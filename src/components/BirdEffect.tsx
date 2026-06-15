interface Bird {
  id: number
  y: number
  size: number
  duration: number
  delay: number
}

const birdData: Bird[] = Array.from({ length: 4 }, (_, i) => {
  const h = ((i * 2654435761) >>> 0) % 60 + 20
  return {
    id: i,
    y: h,
    size: 10 + (i % 2) * 4,
    duration: 14 + i * 4,
    delay: i * 6,
  }
})

export function BirdEffect() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {birdData.map((bird) => (
        <div
          key={bird.id}
          className="absolute bird-fly"
          style={{
            top: `${bird.y}%`,
            left: '-5%',
            width: bird.size,
            height: bird.size * 0.6,
            animationDuration: `${bird.duration}s`,
            animationDelay: `${bird.delay}s`,
          }}
        >
          <svg viewBox="0 0 20 12" fill="none" className="w-full h-full">
            <path
              d="M0 6C4 2 8 4 10 6C12 4 16 2 20 6C16 8 12 7 10 6C8 7 4 8 0 6Z"
              fill="#B66A8A"
              opacity="0.15"
            />
          </svg>
        </div>
      ))}
    </div>
  )
}
