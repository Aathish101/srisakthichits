'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import {
  Float,
  Sparkles,
  Environment,
  MeshDistortMaterial,
  MeshTransmissionMaterial,
} from '@react-three/drei'
import { useRef, useMemo, Suspense } from 'react'
import type { Mesh, Group } from 'three'

const GOLD = '#d4af37'
const NAVY = '#0a1c4d'

function Coin({
  position,
  speed = 1,
  scale = 1,
}: {
  position: [number, number, number]
  speed?: number
  scale?: number
}) {
  const ref = useRef<Mesh>(null)
  useFrame((state) => {
    if (!ref.current) return
    ref.current.rotation.y = state.clock.elapsedTime * speed
    ref.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.5) * 0.2
  })
  return (
    <Float speed={2} rotationIntensity={0.6} floatIntensity={1.4}>
      <mesh ref={ref} position={position} scale={scale} castShadow>
        <cylinderGeometry args={[0.55, 0.55, 0.12, 48]} />
        <meshStandardMaterial
          color={GOLD}
          metalness={1}
          roughness={0.18}
          emissive={GOLD}
          emissiveIntensity={0.12}
        />
      </mesh>
    </Float>
  )
}

function CoreSphere() {
  const ref = useRef<Mesh>(null)
  useFrame((state) => {
    if (!ref.current) return
    ref.current.rotation.y = state.clock.elapsedTime * 0.18
  })
  return (
    <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.8}>
      <mesh ref={ref} scale={1.55}>
        <icosahedronGeometry args={[1, 12]} />
        <MeshDistortMaterial
          color={NAVY}
          emissive={GOLD}
          emissiveIntensity={0.08}
          metalness={0.9}
          roughness={0.15}
          distort={0.3}
          speed={1.5}
        />
      </mesh>
    </Float>
  )
}

function GlassRing() {
  const ref = useRef<Group>(null)
  useFrame((state) => {
    if (!ref.current) return
    ref.current.rotation.z = state.clock.elapsedTime * 0.25
    ref.current.rotation.x = 0.4
  })
  return (
    <group ref={ref}>
      <mesh>
        <torusGeometry args={[2.5, 0.06, 24, 120]} />
        <meshStandardMaterial
          color={GOLD}
          metalness={1}
          roughness={0.2}
          emissive={GOLD}
          emissiveIntensity={0.25}
        />
      </mesh>
    </group>
  )
}

function Diamond({ position }: { position: [number, number, number] }) {
  return (
    <Float speed={1.6} rotationIntensity={1.2} floatIntensity={1.6}>
      <mesh position={position} scale={0.45}>
        <octahedronGeometry args={[1, 0]} />
        <MeshTransmissionMaterial
          thickness={0.6}
          roughness={0.1}
          transmission={1}
          ior={1.5}
          color={GOLD}
        />
      </mesh>
    </Float>
  )
}

function Scene() {
  const coins = useMemo(
    () =>
      [
        { position: [3.1, 1.2, 0] as [number, number, number], speed: 1.1, scale: 0.9 },
        { position: [-3.4, -0.6, -1] as [number, number, number], speed: 0.8, scale: 1.1 },
        { position: [2.4, -1.8, 1] as [number, number, number], speed: 1.4, scale: 0.7 },
        { position: [-2.6, 1.9, 0.5] as [number, number, number], speed: 1, scale: 0.6 },
      ],
    [],
  )

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 6, 4]} intensity={2.2} color={GOLD} />
      <pointLight position={[-6, -2, -4]} intensity={1.4} color="#4f7cff" />
      <spotLight position={[0, 8, 2]} angle={0.4} intensity={2} color={GOLD} />

      <CoreSphere />
      <GlassRing />
      {coins.map((c, i) => (
        <Coin key={i} {...c} />
      ))}
      <Diamond position={[3.6, -1.2, 0]} />
      <Diamond position={[-3.2, 1.1, -0.5]} />

      <Sparkles
        count={120}
        scale={12}
        size={3}
        speed={0.4}
        opacity={0.7}
        color={GOLD}
      />
      <Environment preset="night" />
    </>
  )
}

export default function FinanceScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 45 }}
      dpr={[1, 1.8]}
      gl={{ antialias: true, alpha: true }}
    >
      <Suspense fallback={null}>
        <Scene />
      </Suspense>
    </Canvas>
  )
}
