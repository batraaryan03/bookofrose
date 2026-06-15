'use client'

import { useRef, useMemo, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { petalVertexShader, petalFragmentShader } from '@/shaders/petal'

const PETAL_COUNT = 24

function deterministicRandom(seed: number) {
  const h = ((seed * 2654435761) >>> 0) / 4294967296
  return h
}

function createPetalGeometry() {
  const geo = new THREE.PlaneGeometry(0.5, 0.8, 12, 16)
  const positions = geo.attributes.position
  const uvs = geo.attributes.uv

  for (let i = 0; i < positions.count; i++) {
    const v = uvs.getY(i)
    const x = positions.getX(i)
    const widthScale = Math.sin(v * Math.PI) * (1.0 - v * 0.3)
    positions.setX(i, x * widthScale)
    const curl = Math.sin(v * Math.PI) * 0.12
    positions.setZ(i, positions.getZ(i) + curl)
  }

  geo.computeVertexNormals()
  return geo
}

export function PetalScene() {
  const meshRef = useRef<THREE.InstancedMesh>(null!)
  const matRef = useRef<THREE.ShaderMaterial>(null!)

  const geometry = useMemo(() => {
    const geo = createPetalGeometry()

    const off = new Float32Array(PETAL_COUNT * 3)
    const spd = new Float32Array(PETAL_COUNT)
    const sw = new Float32Array(PETAL_COUNT)
    const ph = new Float32Array(PETAL_COUNT)

    for (let i = 0; i < PETAL_COUNT; i++) {
      off[i * 3] = deterministicRandom(i * 3)
      off[i * 3 + 1] = deterministicRandom(i * 3 + 1) * 12 - 6
      off[i * 3 + 2] = deterministicRandom(i * 3 + 2)
      spd[i] = 0.5 + deterministicRandom(i * 5) * 1.0
      sw[i] = 0.3 + deterministicRandom(i * 7) * 1.5
      ph[i] = deterministicRandom(i * 11) * Math.PI * 2
    }

    geo.setAttribute('instanceOffset', new THREE.InstancedBufferAttribute(off, 3))
    geo.setAttribute('instanceSpeed', new THREE.InstancedBufferAttribute(spd, 1))
    geo.setAttribute('instanceSway', new THREE.InstancedBufferAttribute(sw, 1))
    geo.setAttribute('instancePhase', new THREE.InstancedBufferAttribute(ph, 1))

    return geo
  }, [])

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
    }),
    [],
  )

  useEffect(() => {
    if (meshRef.current) {
      const dummy = new THREE.Object3D()
      for (let i = 0; i < PETAL_COUNT; i++) {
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
    <instancedMesh ref={meshRef} args={[geometry, undefined, PETAL_COUNT]} frustumCulled={false}>
      <shaderMaterial
        ref={matRef}
        vertexShader={petalVertexShader}
        fragmentShader={petalFragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        side={THREE.DoubleSide}
      />
    </instancedMesh>
  )
}
