import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/**
 * FloatingElements — Refined for premium design aesthetics.
 * Combines highly detailed floating geometric nodes, code brackets, 
 * and a live particle field drifting in the background.
 */

function FloatingStructure({ position, geometry, material, speed = 0.5, rotationSpeed = 0.4 }) {
  const ref = useRef()
  const offset = useMemo(() => Math.random() * Math.PI * 2, [])

  useFrame((state) => {
    if (!ref.current) return
    const t = state.clock.elapsedTime * speed + offset
    // Smooth translation drifting
    ref.current.position.y = position[1] + Math.sin(t) * 0.2
    ref.current.position.x = position[0] + Math.cos(t * 0.8) * 0.1
    // Spinning rotation
    ref.current.rotation.x = t * rotationSpeed
    ref.current.rotation.y = t * (rotationSpeed * 0.6)
    ref.current.rotation.z = t * (rotationSpeed * 0.3)
  })

  return (
    <mesh ref={ref} position={position}>
      {geometry}
      {material}
    </mesh>
  )
}

function CodeBracket({ position, speed }) {
  const ref = useRef()
  const offset = useMemo(() => Math.random() * Math.PI * 2, [])

  useFrame((state) => {
    if (!ref.current) return
    const t = state.clock.elapsedTime * (speed || 0.5) + offset
    ref.current.position.y = position[1] + Math.sin(t) * 0.12
    ref.current.rotation.z = Math.sin(t * 0.4) * 0.06
  })

  return (
    <group ref={ref} position={position}>
      {/* Left bracket < */}
      <mesh position={[-0.07, 0, 0]}>
        <boxGeometry args={[0.012, 0.14, 0.012]} />
        <meshStandardMaterial color="#4F46E5" transparent opacity={0.4} />
      </mesh>
      <mesh position={[-0.095, 0.045, 0]} rotation={[0, 0, 0.5]}>
        <boxGeometry args={[0.012, 0.07, 0.012]} />
        <meshStandardMaterial color="#4F46E5" transparent opacity={0.4} />
      </mesh>
      <mesh position={[-0.095, -0.045, 0]} rotation={[0, 0, -0.5]}>
        <boxGeometry args={[0.012, 0.07, 0.012]} />
        <meshStandardMaterial color="#4F46E5" transparent opacity={0.4} />
      </mesh>

      {/* Slash / */}
      <mesh position={[0, 0, 0]} rotation={[0, 0, 0.22]}>
        <boxGeometry args={[0.012, 0.16, 0.012]} />
        <meshStandardMaterial color="#F43F5E" transparent opacity={0.4} />
      </mesh>

      {/* Right bracket > */}
      <mesh position={[0.07, 0, 0]}>
        <boxGeometry args={[0.012, 0.14, 0.012]} />
        <meshStandardMaterial color="#4F46E5" transparent opacity={0.4} />
      </mesh>
      <mesh position={[0.095, 0.045, 0]} rotation={[0, 0, -0.5]}>
        <boxGeometry args={[0.012, 0.07, 0.012]} />
        <meshStandardMaterial color="#4F46E5" transparent opacity={0.4} />
      </mesh>
      <mesh position={[0.095, -0.045, 0]} rotation={[0, 0, 0.5]}>
        <boxGeometry args={[0.012, 0.07, 0.012]} />
        <meshStandardMaterial color="#4F46E5" transparent opacity={0.4} />
      </mesh>
    </group>
  )
}

function ParticleField() {
  const pointsRef = useRef()
  const count = 120

  const pointsData = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const speeds = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 8.5
      positions[i * 3 + 1] = (Math.random() - 0.5) * 6.0
      positions[i * 3 + 2] = -1.5 - Math.random() * 2.5 // Set behind cards
      speeds[i] = 0.06 + Math.random() * 0.14
    }
    return { positions, speeds }
  }, [])

  useFrame((state, delta) => {
    if (!pointsRef.current) return
    const positions = pointsRef.current.geometry.attributes.position.array
    for (let i = 0; i < count; i++) {
      // Float particles upward
      positions[i * 3 + 1] += pointsData.speeds[i] * delta * 0.4
      // Reset position to bottom if it goes too high
      if (positions[i * 3 + 1] > 3.0) {
        positions[i * 3 + 1] = -3.0
        // Re-randomize horizontal sprawl to avoid repeating lines
        positions[i * 3] = (Math.random() - 0.5) * 8.5
      }
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[pointsData.positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#818CF8"
        size={0.038}
        sizeAttenuation
        transparent
        opacity={0.45}
        depthWrite={false}
      />
    </points>
  )
}

export default function FloatingElements() {
  return (
    <group>
      {/* Background Particle Matrix */}
      <ParticleField />

      {/* 1. Floating Gold Chrome Octahedron */}
      <FloatingStructure
        position={[2.4, -0.6, 0.2]}
        geometry={<octahedronGeometry args={[0.08, 0]} />}
        material={
          <meshStandardMaterial
            color="#FFD700"
            metalness={0.9}
            roughness={0.1}
          />
        }
        speed={0.7}
        rotationSpeed={0.5}
      />

      {/* 2. Floating Glassmorphic Torus */}
      <FloatingStructure
        position={[2.3, 0.8, 0.1]}
        geometry={<torusGeometry args={[0.09, 0.025, 12, 24]} />}
        material={
          <meshPhysicalMaterial
            color="#F43F5E"
            transmission={0.8}
            transparent
            opacity={0.8}
            roughness={0.15}
            thickness={0.5}
          />
        }
        speed={0.6}
        rotationSpeed={0.3}
      />

      {/* 3. Floating Wireframe Indigo Icosahedron (Structure of code/design) */}
      <FloatingStructure
        position={[-2.4, 0.7, -0.2]}
        geometry={<icosahedronGeometry args={[0.13, 1]} />}
        material={
          <meshStandardMaterial
            color="#6366F1"
            wireframe
            roughness={0.1}
          />
        }
        speed={0.5}
        rotationSpeed={0.35}
      />

      {/* 4. Floating Ceramic Turquoise Cone */}
      <FloatingStructure
        position={[-2.2, -0.7, 0.2]}
        geometry={<coneGeometry args={[0.07, 0.14, 16]} />}
        material={
          <meshStandardMaterial
            color="#10B981"
            roughness={0.3}
            metalness={0.2}
          />
        }
        speed={0.8}
        rotationSpeed={0.6}
      />

      {/* Code Brackets floating in screen corners */}
      <CodeBracket position={[2.6, 0.1, 0.3]} speed={0.4} />
      <CodeBracket position={[-2.6, -0.1, 0.2]} speed={0.5} />

      {/* Glass orb cluster accent */}
      {[
        { pos: [2.0, 1.2, -0.1], col: '#F43F5E' },
        { pos: [2.16, 1.05, -0.15], col: '#10B981' },
        { pos: [2.32, 1.2, -0.05], col: '#3B82F6' },
      ].map((orb, i) => (
        <mesh key={`orb-${i}`} position={orb.pos}>
          <sphereGeometry args={[0.042, 16, 16]} />
          <meshPhysicalMaterial
            color={orb.col}
            transmission={0.7}
            transparent
            opacity={0.85}
            roughness={0.1}
          />
        </mesh>
      ))}
    </group>
  )
}
