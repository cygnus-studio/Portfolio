import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import * as THREE from 'three'

/**
 * Hero3DObject (InteractiveStack) — A photorealistic brutalist 3D product still life.
 * Recreates the "AI for Business" showroom aesthetic:
 * - Terrazzo stone & pale oak wood textures (generated procedurally via HTML Canvas)
 * - Voltage Yellow, Grass Green, Pastel Pink, and Sky Blue matte paint chips
 * - Split column design with SAP label and CYGNUS wordmark
 * - Soft edge bevels (RoundedBox) and highly diffuse, shadow-casting physical materials
 */

export default function InteractiveStack({ mouse }) {
  const groupRef = useRef()

  // 1. PROCEDURAL TERRAZZO TEXTURE GENERATION
  const terrazzoTexture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 512
    canvas.height = 512
    const ctx = canvas.getContext('2d')

    // Light stone background (#f3f3f3)
    ctx.fillStyle = '#f3f3f3'
    ctx.fillRect(0, 0, 512, 512)

    // Scattered fine gray flecks
    ctx.fillStyle = '#a1a1a1'
    for (let i = 0; i < 500; i++) {
      const x = Math.random() * 512
      const y = Math.random() * 512
      const size = 1.5 + Math.random() * 3.5
      ctx.beginPath()
      if (Math.random() > 0.4) {
        // Irregular polygon flecks
        ctx.moveTo(x, y)
        ctx.lineTo(x + size * (Math.random() - 0.5), y + size * (Math.random() - 0.5))
        ctx.lineTo(x + size * (Math.random() - 0.5), y + size * (Math.random() - 0.5))
      } else {
        // Fine round specks
        ctx.arc(x, y, size * 0.5, 0, Math.PI * 2)
      }
      ctx.fill()
    }

    const texture = new THREE.CanvasTexture(canvas)
    texture.wrapS = THREE.RepeatWrapping
    texture.wrapT = THREE.RepeatWrapping
    return texture
  }, [])

  // 2. PROCEDURAL WOOD-GRAIN TEXTURE GENERATION (Pale Oak)
  const woodTexture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 512
    canvas.height = 512
    const ctx = canvas.getContext('2d')

    // Pale oak base tone
    ctx.fillStyle = '#e8d5bf'
    ctx.fillRect(0, 0, 512, 512)

    // Soft organic wood line layers
    ctx.strokeStyle = '#c8ae93'
    ctx.lineWidth = 2.0
    for (let i = -100; i < 612; i += 14) {
      ctx.beginPath()
      let y = 0
      ctx.moveTo(i, y)
      while (y <= 512) {
        // Simulate organic growth rings using overlapping sine distortions
        const dx = Math.sin(y * 0.016) * 7.5 + Math.cos(y * 0.006) * 14.0
        ctx.lineTo(i + dx, y)
        y += 10
      }
      ctx.stroke()
    }

    const texture = new THREE.CanvasTexture(canvas)
    return texture
  }, [])

  // 3. PROCEDURAL SAP WORDMARK LABEL TEXTURE
  const sapLabelTexture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 256
    canvas.height = 128
    const ctx = canvas.getContext('2d')

    // Clear background (label plate handles base color)
    ctx.clearRect(0, 0, 256, 128)

    // White SAP Text
    ctx.fillStyle = '#ffffff'
    ctx.font = '900 48px sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('SAP', 155, 64)

    // Minimalistic outline logomark bracket on left
    ctx.strokeStyle = '#ffffff'
    ctx.lineWidth = 6
    ctx.beginPath()
    ctx.moveTo(70, 36)
    ctx.lineTo(44, 36)
    ctx.lineTo(44, 92)
    ctx.lineTo(70, 92)
    ctx.stroke()

    const texture = new THREE.CanvasTexture(canvas)
    return texture
  }, [])

  // 4. PROCEDURAL CYGNUS WORDMARK LABEL TEXTURE
  const cygnusLabelTexture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 256
    canvas.height = 64
    const ctx = canvas.getContext('2d')

    ctx.clearRect(0, 0, 256, 64)

    // Dark grey CYGNUS text in bold monospace
    ctx.fillStyle = '#444444'
    ctx.font = 'bold 36px monospace'
    ctx.textAlign = 'right'
    ctx.textBaseline = 'middle'
    ctx.fillText('CYGNUS', 240, 32)

    const texture = new THREE.CanvasTexture(canvas)
    return texture
  }, [])

  // Interactive mouse follow rotation (gentle 3D parallax tilt)
  useFrame(() => {
    if (!groupRef.current) return
    const targetX = mouse.y * 0.12
    const targetY = mouse.x * 0.12
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.05)
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, 0.05)
  })

  return (
    // Group rotated to a 3/4 elevated angle (isometric-like studio feel)
    <group 
      ref={groupRef} 
      position={[0, -0.2, 0]} 
      rotation={[0.3, -0.55, 0.05]}
    >
      
      {/* ========================================================
          1. TOP BURST CLUSTER
          ======================================================== */}
      <group position={[0, 0, 0]}>
        {/* Yellow Chip 1 - Slightly rotated */}
        <RoundedBox 
          args={[0.26, 0.26, 0.26]} 
          radius={0.022} 
          smoothness={3}
          position={[-0.34, 1.48, 0.12]} 
          rotation={[0.35, -0.42, 0.2]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#fff100" roughness={0.92} metalness={0.02} />
        </RoundedBox>

        {/* Yellow Chip 2 */}
        <RoundedBox 
          args={[0.24, 0.24, 0.24]} 
          radius={0.02} 
          smoothness={3}
          position={[0.38, 1.58, -0.15]} 
          rotation={[-0.25, 0.48, -0.3]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#fff100" roughness={0.92} metalness={0.02} />
        </RoundedBox>

        {/* Yellow Chip 3 */}
        <RoundedBox 
          args={[0.2, 0.2, 0.2]} 
          radius={0.016} 
          smoothness={3}
          position={[-0.12, 1.88, 0.22]} 
          rotation={[0.15, 0.1, -0.45]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#fff100" roughness={0.92} metalness={0.02} />
        </RoundedBox>

        {/* Grass Green Chip */}
        <RoundedBox 
          args={[0.35, 0.35, 0.35]} 
          radius={0.03} 
          smoothness={3}
          position={[0.08, 1.34, 0.34]} 
          rotation={[0.12, 0.32, 0.4]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#3a9e4a" roughness={0.92} metalness={0.02} />
        </RoundedBox>
      </group>


      {/* ========================================================
          2. UPPER COLUMN SEGMENT (Terrazzo + SAP label)
          ======================================================== */}
      <group position={[0, 0.62, 0]}>
        {/* Main Pillar Body */}
        <RoundedBox 
          args={[0.86, 1.16, 0.86]} 
          radius={0.045} 
          smoothness={3}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial 
            map={terrazzoTexture} 
            roughness={0.94} 
            metalness={0.02} 
          />
        </RoundedBox>

        {/* Graphite Horizontal Band (wrapping lower third) */}
        <RoundedBox 
          args={[0.88, 0.36, 0.88]} 
          radius={0.046} 
          smoothness={3}
          position={[0, -0.32, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial 
            color="#2f2f2f" 
            roughness={0.9} 
            metalness={0.05} 
          />
        </RoundedBox>

        {/* Embossed Angled SAP Label */}
        <RoundedBox 
          args={[0.48, 0.2, 0.015]} 
          radius={0.01} 
          smoothness={3}
          position={[0.01, -0.32, 0.442]}
          rotation={[0, 0, 0.07]} // Angled label
          castShadow
          receiveShadow
        >
          <meshStandardMaterial 
            color="#2f2f2f"
            map={sapLabelTexture} 
            transparent
            roughness={0.88}
            metalness={0.02}
          />
        </RoundedBox>
      </group>


      {/* ========================================================
          3. LOWER COLUMN SEGMENT (Split: Wood & Terrazzo)
          ======================================================== */}
      {/* Thin horizontal gap separating it from the upper segment via placement offset */}
      <group position={[0, -0.6, 0]}>
        {/* Left Face - Warm pale oak wood grain block */}
        <RoundedBox 
          args={[0.42, 1.16, 0.86]} 
          radius={0.038} 
          smoothness={3}
          position={[-0.22, 0, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial 
            map={woodTexture} 
            roughness={0.92} 
            metalness={0.02} 
          />
        </RoundedBox>

        {/* Right Face - Terrazzo stone block */}
        <RoundedBox 
          args={[0.42, 1.16, 0.86]} 
          radius={0.038} 
          smoothness={3}
          position={[0.22, 0, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial 
            map={terrazzoTexture} 
            roughness={0.94} 
            metalness={0.02} 
          />
        </RoundedBox>

        {/* CYGNUS label overlaid on the bottom right face */}
        <RoundedBox 
          args={[0.3, 0.08, 0.01]} 
          radius={0.002} 
          smoothness={2}
          position={[0.22, -0.4, 0.436]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial 
            map={cygnusLabelTexture} 
            transparent
            roughness={0.9}
            metalness={0.0}
          />
        </RoundedBox>
      </group>


      {/* ========================================================
          4. BASE SCATTER CHIPS
          ======================================================== */}
      <group position={[0, 0, 0]}>
        {/* Graphite Chip */}
        <RoundedBox 
          args={[0.26, 0.26, 0.26]} 
          radius={0.022} 
          smoothness={3}
          position={[-0.58, -1.22, 0.36]} 
          rotation={[0.38, -0.22, 0.48]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#2f2f2f" roughness={0.9} metalness={0.05} />
        </RoundedBox>

        {/* Pastel Pink Chip */}
        <RoundedBox 
          args={[0.3, 0.3, 0.3]} 
          radius={0.026} 
          smoothness={3}
          position={[0.56, -1.24, 0.28]} 
          rotation={[-0.32, 0.44, -0.18]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#f4b8c8" roughness={0.92} metalness={0.02} />
        </RoundedBox>

        {/* Pale Wood Chip */}
        <RoundedBox 
          args={[0.28, 0.28, 0.28]} 
          radius={0.024} 
          smoothness={3}
          position={[-0.14, -1.24, 0.52]} 
          rotation={[0.18, 0.52, -0.42]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial map={woodTexture} roughness={0.92} metalness={0.02} />
        </RoundedBox>

        {/* Sky Blue Chip 1 */}
        <RoundedBox 
          args={[0.22, 0.22, 0.22]} 
          radius={0.018} 
          smoothness={3}
          position={[0.3, -1.28, 0.56]} 
          rotation={[-0.42, -0.12, 0.5]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#bfe3f0" roughness={0.92} metalness={0.02} />
        </RoundedBox>

        {/* Sky Blue Chip 2 (Tumbled behind) */}
        <RoundedBox 
          args={[0.18, 0.18, 0.18]} 
          radius={0.015} 
          smoothness={3}
          position={[-0.28, -1.3, -0.45]} 
          rotation={[0.12, -0.38, 0.22]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#bfe3f0" roughness={0.92} metalness={0.02} />
        </RoundedBox>
      </group>

    </group>
  )
}
