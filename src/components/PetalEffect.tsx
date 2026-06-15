interface Petal {
  id: number
  x: number
  size: number
  duration: number
  delay: number
  rotation: number
  opacity: number
}

const petalData: Petal[] = Array.from({ length: 8 }, (_, i) => {
  const h = ((i * 2654435761) >>> 0) % 100
  return {
    id: i,
    x: h,
    size: 5 + (i % 3) * 2,
    duration: 18 + (i % 4) * 5,
    delay: i * 2.5,
    rotation: i * 45,
    opacity: 0.12 + (i % 3) * 0.06,
  }
})

export function PetalEffect() {
  return (
    <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
      {petalData.map((petal) => (
        <div
          key={petal.id}
          className="absolute petal-fall"
          style={{
            left: `${petal.x}%`,
            top: '-5%',
            width: petal.size,
            height: petal.size * 0.6,
            animationDuration: `${petal.duration}s`,
            animationDelay: `${petal.delay}s`,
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
              opacity={petal.opacity}
            />
          </svg>
        </div>
      ))}
    </div>
  )
}
