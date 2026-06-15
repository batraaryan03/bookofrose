interface Leaf {
  id: number
  x: number
  size: number
  duration: number
  delay: number
  rotation: number
}

const leafData: Leaf[] = Array.from({ length: 8 }, (_, i) => {
  const h = ((i * 2654435761) >>> 0) % 100
  return {
    id: i,
    x: h,
    size: 10 + (i % 3) * 4,
    duration: 22 + (i % 4) * 6,
    delay: i * 3,
    rotation: i * 45,
  }
})

export function LeafEffect() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {leafData.map((leaf) => (
        <div
          key={leaf.id}
          className="absolute leaf-fall"
          style={{
            left: `${leaf.x}%`,
            top: '-10%',
            width: leaf.size,
            height: leaf.size * 1.4,
            animationDuration: `${leaf.duration}s`,
            animationDelay: `${leaf.delay}s`,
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
        </div>
      ))}
    </div>
  )
}
