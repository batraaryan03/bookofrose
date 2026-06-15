'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, PerspectiveCamera } from '@react-three/drei'
import * as THREE from 'three'

function RoseParticles() {
  const meshRef = useRef<THREE.Points>(null!)
  const time = useRef(0)

  // Generate rose-like particle positions
  const [positions, colors] = useMemo(() => {
    const count = 2000
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)

    const roseColor1 = new THREE.Color('#B66A8A')
    const roseColor2 = new THREE.Color('#8B5E7C')
    const roseColor3 = new THREE.Color('#D4A0B4')

    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const radius = 1.5 + Math.random() * 2

      const layer = Math.floor(Math.random() * 5)
      const layerHeight = (layer / 5) * 2 - 1
      const layerRadius = radius * (1 - Math.abs(layerHeight) * 0.4)

      const x = Math.sin(theta) * Math.cos(phi) * layerRadius
      const y = layerHeight * 1.5 + (Math.random() - 0.5) * 0.3
      const z = Math.sin(theta) * Math.sin(phi) * layerRadius

      const twist = theta * 0.3
      const tx = x * Math.cos(twist) - z * Math.sin(twist)
      const tz = x * Math.sin(twist) + z * Math.cos(twist)

      pos[i * 3] = tx
      pos[i * 3 + 1] = y
      pos[i * 3 + 2] = tz

      const colorChoice = Math.random()
      const c = colorChoice < 0.4 ? roseColor1 : colorChoice < 0.7 ? roseColor2 : roseColor3
      const brightness = 0.6 + Math.random() * 0.4
      col[i * 3] = c.r * brightness
      col[i * 3 + 1] = c.g * brightness
      col[i * 3 + 2] = c.b * brightness
    }

    return [pos, col]
  }, [])

  useFrame((_, delta) => {
    time.current += delta
    if (meshRef.current) {
      const breath = Math.sin(time.current * 0.3) * 0.03
      meshRef.current.rotation.y = time.current * 0.05
      meshRef.current.scale.setScalar(1 + breath)

      const material = meshRef.current.material as THREE.PointsMaterial
      material.opacity = 0.6 + Math.sin(time.current * 0.5) * 0.15
    }
  })

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={positions.length / 3}
          itemSize={3}
          array={positions}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
          count={colors.length / 3}
          itemSize={3}
          array={colors}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        vertexColors
        transparent
        opacity={0.7}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  )
}

function ParticleField() {
  const count = 500
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count * 3; i++) {
      pos[i] = (Math.random() - 0.5) * 20
    }
    return pos
  }, [])

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
          itemSize={3}
          array={positions}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.008}
        color="#B66A8A"
        transparent
        opacity={0.2}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  )
}

function Scene() {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 6]} fov={45} />
      <ambientLight intensity={0.2} />
      <pointLight position={[2, 2, 2]} intensity={0.5} color="#B66A8A" />
      <pointLight position={[-2, -1, -2]} intensity={0.3} color="#8B5E7C" />

      <Float speed={0.5} rotationIntensity={0.1} floatIntensity={0.2}>
        <RoseParticles />
      </Float>

      <ParticleField />
    </>
  )
}

export function Hero3D() {
  return (
    <div className="w-full h-full" role="img" aria-label="A breathing rose made of particles">
      <Canvas
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: true,
          outputColorSpace: THREE.SRGBColorSpace,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1,
        }}
        style={{ background: 'transparent' }}
      >
        <Scene />
      </Canvas>
    </div>
  )
}
