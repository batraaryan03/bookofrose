'use client'

import { useRef, useMemo, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { birdVertexShader, birdFragmentShader } from '@/shaders/bird'

const BIRD_COUNT = 5

function deterministicRandom(seed: number) {
  const h = ((seed * 2654435761) >>> 0) / 4294967296
  return h
}

function createBirdGeometry() {
  const geo = new THREE.BufferGeometry()

  const wingVerts = [
    0.0, 0.0, 0.0,
    0.4, 0.05, 0.0,
    0.5, 0.12, 0.0,
    0.0, 0.0, 0.0,
    0.5, 0.12, 0.0,
    0.35, 0.15, 0.0,
  ]

  const positions = new Float32Array(wingVerts.length * 2)
  for (let i = 0; i < wingVerts.length; i++) {
    positions[i] = wingVerts[i]
  }
  for (let i = 0; i < wingVerts.length; i += 3) {
    positions[wingVerts.length + i] = -wingVerts[i]
    positions[wingVerts.length + i + 1] = wingVerts[i + 1]
    positions[wingVerts.length + i + 2] = wingVerts[i + 2]
  }

  const uvs = new Float32Array([
    0.0, 0.0, 0.5, 0.2, 1.0, 0.5,
    0.0, 0.0, 1.0, 0.5, 0.5, 0.7,
    1.0, 0.0, 0.5, 0.2, 0.0, 0.5,
    1.0, 0.0, 0.0, 0.5, 0.5, 0.7,
  ])

  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2))

  const off = new Float32Array(BIRD_COUNT * 3)
  const spd = new Float32Array(BIRD_COUNT)
  const sw = new Float32Array(BIRD_COUNT)
  const ph = new Float32Array(BIRD_COUNT)
  const sc = new Float32Array(BIRD_COUNT)

  for (let i = 0; i < BIRD_COUNT; i++) {
    off[i * 3] = deterministicRandom(i * 3)
    off[i * 3 + 1] = 0.3 + deterministicRandom(i * 3 + 1) * 0.5
    off[i * 3 + 2] = deterministicRandom(i * 3 + 2)
    spd[i] = 0.3 + deterministicRandom(i * 5) * 0.4
    sw[i] = 0.5 + deterministicRandom(i * 7) * 0.5
    ph[i] = deterministicRandom(i * 11)
    sc[i] = 0.15 + deterministicRandom(i * 13) * 0.1
  }

  geo.setAttribute('instanceOffset', new THREE.InstancedBufferAttribute(off, 3))
  geo.setAttribute('instanceSpeed', new THREE.InstancedBufferAttribute(spd, 1))
  geo.setAttribute('instanceSway', new THREE.InstancedBufferAttribute(sw, 1))
  geo.setAttribute('instancePhase', new THREE.InstancedBufferAttribute(ph, 1))
  geo.setAttribute('instanceScale', new THREE.InstancedBufferAttribute(sc, 1))

  geo.computeVertexNormals()
  return geo
}

export function BirdScene() {
  const meshRef = useRef<THREE.InstancedMesh>(null!)
  const matRef = useRef<THREE.ShaderMaterial>(null!)

  const geometry = useMemo(() => createBirdGeometry(), [])

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
    }),
    [],
  )

  useEffect(() => {
    if (meshRef.current) {
      const dummy = new THREE.Object3D()
      for (let i = 0; i < BIRD_COUNT; i++) {
        dummy.position.set(0, 0, 0)
        dummy.updateMatrix()
        meshRef.current.setMatrixAt(i, dummy.matrix)
      }
      meshRef.current.instanceMatrix.needsUpdate = true
    }
  }, [])

  useFrame((_, delta) => {
    if (matRef.current) {
      matRef.current.uniforms.uTime.value += delta
    }
  })

  return (
    <instancedMesh ref={meshRef} args={[geometry, undefined, BIRD_COUNT]} frustumCulled={false}>
      <shaderMaterial
        ref={matRef}
        vertexShader={birdVertexShader}
        fragmentShader={birdFragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        side={THREE.DoubleSide}
      />
    </instancedMesh>
  )
}
