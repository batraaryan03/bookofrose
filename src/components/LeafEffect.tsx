'use client'

import { useRef, useMemo, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { leafVertexShader, leafFragmentShader } from '@/shaders/leaf'

const LEAF_COUNT = 8

function deterministicRandom(seed: number) {
  const h = ((seed * 2654435761) >>> 0) / 4294967296
  return h
}

function createLeafGeometry() {
  const geo = new THREE.PlaneGeometry(0.25, 0.55, 8, 14)
  const positions = geo.attributes.position
  const uvs = geo.attributes.uv

  for (let i = 0; i < positions.count; i++) {
    const v = uvs.getY(i)
    const x = positions.getX(i)
    const leafWidth = Math.sin(v * Math.PI) * (1.0 - v * 0.2)
    positions.setX(i, x * leafWidth)
  }

  geo.computeVertexNormals()
  return geo
}

export function LeafScene() {
  const meshRef = useRef<THREE.InstancedMesh>(null!)
  const matRef = useRef<THREE.ShaderMaterial>(null!)

  const geometry = useMemo(() => {
    const geo = createLeafGeometry()

    const off = new Float32Array(LEAF_COUNT * 3)
    const spd = new Float32Array(LEAF_COUNT)
    const sw = new Float32Array(LEAF_COUNT)
    const ph = new Float32Array(LEAF_COUNT)

    for (let i = 0; i < LEAF_COUNT; i++) {
      off[i * 3] = deterministicRandom(i * 3)
      off[i * 3 + 1] = deterministicRandom(i * 3 + 1) * 14 - 7
      off[i * 3 + 2] = deterministicRandom(i * 3 + 2)
      spd[i] = 0.3 + deterministicRandom(i * 5) * 0.6
      sw[i] = 0.3 + deterministicRandom(i * 7) * 1.0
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
      for (let i = 0; i < LEAF_COUNT; i++) {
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
    <instancedMesh ref={meshRef} args={[geometry, undefined, LEAF_COUNT]} frustumCulled={false}>
      <shaderMaterial
        ref={matRef}
        vertexShader={leafVertexShader}
        fragmentShader={leafFragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        side={THREE.DoubleSide}
      />
    </instancedMesh>
  )
}
