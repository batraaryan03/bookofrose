'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { PerspectiveCamera } from '@react-three/drei'
import * as THREE from 'three'

const PETAL_COUNT = 14
const GOLDEN_ANGLE = 2.39996

function createPetalGeometry() {
  const geo = new THREE.PlaneGeometry(1, 1, 12, 16)
  const pos = geo.attributes.position
  const uv = geo.attributes.uv

  for (let i = 0; i < pos.count; i++) {
    const u = uv.getX(i)
    const v = uv.getY(i)

    const widthProfile = Math.pow(Math.sin(v * Math.PI), 0.6) * (1.0 - v * 0.1)
    pos.setX(i, u * widthProfile)

    const curl = Math.pow(v, 1.5) * 0.5
    const edgeWave = Math.sin(u * 5.0 + v * 2.0) * 0.015 * v
    pos.setZ(i, curl + edgeWave)
    pos.setY(i, v * 0.9)
  }

  geo.computeVertexNormals()
  return geo
}

const petalVS = `
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vWorldPos;
uniform float uCurl;

void main() {
  vUv = uv;
  vec3 pos = position;
  pos.z += sin(pos.y * 3.14159 * 0.9) * uCurl;
  pos.z += sin(pos.x * 6.0) * 0.02 * pos.y;
  vNormal = normalMatrix * normal;
  vWorldPos = (modelMatrix * vec4(pos, 1.0)).xyz;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
`

const petalFS = `
precision highp float;
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vWorldPos;
uniform vec3 uColor1;
uniform vec3 uColor2;

void main() {
  vec3 n = normalize(vNormal);
  vec3 vd = normalize(cameraPosition - vWorldPos);
  vec3 ld1 = normalize(vec3(2.0, 3.0, 2.5));
  vec3 ld2 = normalize(vec3(-2.0, 0.0, -1.5));
  float d1 = max(dot(n, ld1), 0.0);
  float d2 = max(dot(n, ld2), 0.0);
  vec3 hd = normalize(ld1 + vd);
  float sp = pow(max(dot(n, hd), 0.0), 24.0);
  float fr = pow(1.0 - max(dot(n, vd), 0.0), 3.0);
  vec3 base = mix(uColor1, uColor2, vUv.y * 0.5 + 0.25);
  vec3 col = base * 0.18 + base * (d1 * 0.6 + d2 * 0.3) + vec3(1.0, 0.9, 0.9) * sp * 0.25 + vec3(1.0, 0.3, 0.35) * fr * 0.25;
  float ef = smoothstep(0.0, 0.1, vUv.x) * smoothstep(1.0, 0.9, vUv.x);
  float tf = smoothstep(0.0, 0.15, vUv.y) * smoothstep(1.0, 0.7, vUv.y);
  gl_FragColor = vec4(col, ef * tf * 0.95);
}
`

const budVS = `
varying vec3 vNormal;
varying vec3 vWorldPos;
void main() {
  vNormal = normalMatrix * normal;
  vWorldPos = (modelMatrix * vec4(position, 1.0)).xyz;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`

const budFS = `
precision highp float;
varying vec3 vNormal;
varying vec3 vWorldPos;
void main() {
  vec3 n = normalize(vNormal);
  vec3 vd = normalize(cameraPosition - vWorldPos);
  vec3 ld = normalize(vec3(2.0, 3.0, 2.5));
  float d = max(dot(n, ld), 0.0);
  vec3 base = vec3(0.65, 0.08, 0.12);
  float fr = pow(1.0 - max(dot(n, vd), 0.0), 3.0);
  vec3 col = base * 0.25 + base * d * 0.65 + vec3(0.9, 0.2, 0.25) * fr * 0.3;
  gl_FragColor = vec4(col, 0.95);
}
`

function RosePetals() {
  const groupRef = useRef<THREE.Group>(null!)
  const time = useRef(0)
  const petalGeo = useMemo(() => createPetalGeometry(), [])

  const petalUniforms = useMemo(() => {
    const deepRed = new THREE.Color(0.7, 0.08, 0.12)
    const richRed = new THREE.Color(0.85, 0.12, 0.18)
    const softRed = new THREE.Color(0.92, 0.25, 0.3)
    return Array.from({ length: PETAL_COUNT }, (_, i) => {
      const l = i / PETAL_COUNT
      return {
        uColor1: { value: deepRed.clone().lerp(richRed, l) },
        uColor2: { value: richRed.clone().lerp(softRed, l * 0.4) },
        uCurl: { value: 0.3 },
      }
    })
  }, [])

  const petalData = useMemo(() => {
    return Array.from({ length: PETAL_COUNT }, (_, i) => {
      const layer = i / PETAL_COUNT
      return {
        angle: i * GOLDEN_ANGLE + i * 0.12,
        tilt: 0.3 + layer * 0.8,
        height: layer * 0.18,
        scale: 0.35 + layer * 0.15,
        curl: 0.25 + (1.0 - layer) * 0.6,
        layer,
      }
    })
  }, [])

  useFrame((_, delta) => {
    time.current += delta
    petalData.forEach((d, i) => {
      const mesh = groupRef.current?.children[i] as THREE.Mesh
      if (!mesh) return
      const b = 1.0 + Math.sin(time.current * 0.4) * 0.01
      const tilt = d.tilt + Math.sin(time.current * 0.3 + d.layer * 2.0) * 0.03
      const curl = d.curl + Math.sin(time.current * 0.25 + d.layer * 1.5) * 0.05
      mesh.rotation.set(0, 0, 0)
      mesh.position.set(0, d.height, 0)
      mesh.scale.setScalar(d.scale * b)
      mesh.rotateX(tilt)
      mesh.rotateY(d.angle)
      const mat = mesh.material as THREE.ShaderMaterial
      mat.uniforms.uCurl.value = curl
    })
  })

  return (
    <group ref={groupRef}>
      {petalData.map((_, i) => (
        <mesh key={i}>
          <primitive object={petalGeo} attach="geometry" />
          <shaderMaterial vertexShader={petalVS} fragmentShader={petalFS} uniforms={petalUniforms[i]} transparent depthWrite={false} side={THREE.DoubleSide} />
        </mesh>
      ))}
    </group>
  )
}

function RoseBud() {
  const ref = useRef<THREE.Group>(null!)
  const time = useRef(0)

  useFrame((_, delta) => {
    time.current += delta
    if (ref.current) {
      const b = 1.0 + Math.sin(time.current * 0.4) * 0.015
      ref.current.scale.setScalar(b)
    }
  })

  return (
    <group ref={ref}>
      <mesh position={[0, 0.2, 0]}>
        <sphereGeometry args={[0.14, 16, 12]} />
        <shaderMaterial vertexShader={budVS} fragmentShader={budFS} transparent />
      </mesh>
      <mesh position={[0, 0.28, 0]}>
        <sphereGeometry args={[0.10, 12, 10]} />
        <shaderMaterial vertexShader={budVS} fragmentShader={budFS} transparent />
      </mesh>
    </group>
  )
}

function RoseStem() {
  return (
    <mesh position={[0, -0.35, 0]}>
      <cylinderGeometry args={[0.025, 0.03, 0.8, 8]} />
      <meshBasicMaterial color="#3a2028" transparent opacity={0.8} />
    </mesh>
  )
}

export function RoseMesh() {
  const groupRef = useRef<THREE.Group>(null!)
  const time = useRef(0)

  useFrame((_, delta) => {
    time.current += delta
    if (groupRef.current) {
      groupRef.current.rotation.y = time.current * 0.08
    }
  })

  return (
    <group ref={groupRef}>
      <RoseBud />
      <RosePetals />
      <RoseStem />
    </group>
  )
}

function AmbientParticles() {
  const meshRef = useRef<THREE.Points>(null!)
  const time = useRef(0)

  const [positions, colors] = useMemo(() => {
    const count = 80
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    const c1 = new THREE.Color('#B66A8A')
    const c2 = new THREE.Color('#8B5E7C')
    const c3 = new THREE.Color('#D4A0B4')
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.sin(i * 1.7) * 0.5 + 0.5 - 0.5) * 14
      pos[i * 3 + 1] = (Math.cos(i * 2.3) * 0.5 + 0.5 - 0.5) * 8
      pos[i * 3 + 2] = (Math.sin(i * 3.1) * 0.5 + 0.5 - 0.5) * 6 - 2
      const t = (i % 3) / 3
      const c = t < 0.4 ? c1 : t < 0.7 ? c2 : c3
      const br = 0.4 + (i % 5) * 0.12
      col[i * 3] = c.r * br
      col[i * 3 + 1] = c.g * br
      col[i * 3 + 2] = c.b * br
    }
    return [pos, col]
  }, [])

  useFrame((_, delta) => {
    time.current += delta
    if (meshRef.current) {
      meshRef.current.rotation.y = time.current * 0.015
      const mat = meshRef.current.material as THREE.PointsMaterial
      mat.opacity = 0.2 + Math.sin(time.current * 0.3) * 0.08
    }
  })

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} count={positions.length / 3} itemSize={3} array={positions} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} count={colors.length / 3} itemSize={3} array={colors} />
      </bufferGeometry>
      <pointsMaterial size={0.025} vertexColors transparent opacity={0.25} blending={THREE.AdditiveBlending} depthWrite={false} sizeAttenuation />
    </points>
  )
}

export function Hero3D() {
  return (
    <div className="w-full h-full" role="img" aria-label="A breathing rose rendered in 3D">
      <Canvas
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ width: '100%', height: '100%', background: 'transparent' }}
      >
        <PerspectiveCamera makeDefault position={[0, 0.15, 3.5]} fov={40} />
        <RoseMesh />
        <AmbientParticles />
      </Canvas>
    </div>
  )
}
