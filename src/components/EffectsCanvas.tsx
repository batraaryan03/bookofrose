'use client'

import { Suspense, lazy } from 'react'
import { Canvas } from '@react-three/fiber'
import { PerspectiveCamera } from '@react-three/drei'
import * as THREE from 'three'

const RoseMesh = lazy(() => import('@/components/Hero3D').then(m => ({ default: m.RoseMesh })))
const PetalScene = lazy(() => import('@/components/PetalEffect').then(m => ({ default: m.PetalScene })))
const LeafScene = lazy(() => import('@/components/LeafEffect').then(m => ({ default: m.LeafScene })))
const BirdScene = lazy(() => import('@/components/BirdEffect').then(m => ({ default: m.BirdScene })))


export type EffectType = 'rose' | 'petals' | 'leaves' | 'birds' | 'stars'

interface EffectsCanvasProps {
  effects: EffectType[]
  className?: string
  style?: React.CSSProperties
}

function EffectSelector({ effects }: { effects: EffectType[] }) {
  return (
    <>
      {effects.includes('rose') && <RoseMesh />}
      {effects.includes('petals') && <PetalScene />}
      {effects.includes('leaves') && <LeafScene />}
      {effects.includes('birds') && <BirdScene />}
    </>
  )
}

export function EffectsCanvas({ effects, className, style }: EffectsCanvasProps) {
  return (
    <div className={`w-full h-full ${className || ''}`} style={style}>
      <Canvas
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          outputColorSpace: THREE.SRGBColorSpace,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1,
        }}
        style={{ width: '100%', height: '100%', background: 'transparent' }}
      >
        <PerspectiveCamera makeDefault position={[0, 0.15, 3.5]} fov={40} />
        <Suspense fallback={null}>
          <EffectSelector effects={effects} />
        </Suspense>
      </Canvas>
    </div>
  )
}
