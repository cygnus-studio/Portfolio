import { Suspense, useState, useCallback } from 'react'
import { Canvas } from '@react-three/fiber'
import InteractiveStack from './InteractiveStack'

/**
 * HeroScene — Setup for the photorealistic 3D product render.
 * Recreates clean, shadow-enabled studio framing:
 * - Radial gradient vignette background on a warm light gray (#e5e5e5) base.
 * - 32px rounded-rectangle crop/mask matching --radius-3xl-2.
 * - Minimal, diffuse studio lighting: Soft directional key from top-left, fill from right, and ambient.
 */
export default function HeroScene() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 })

  const handlePointerMove = useCallback((e) => {
    // Calculate normalized pointer coordinates (-1 to 1) relative to window
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1
    const y = -((e.clientY - rect.top) / rect.height) * 2 + 1
    setMouse({ x, y })
  }, [])

  return (
    <div
      className="absolute inset-0 w-full h-full rounded-[32px] overflow-hidden border border-[#c6c6c6]/20"
      onPointerMove={handlePointerMove}
      style={{
        background: 'radial-gradient(circle, #f0f0f0 0%, #e5e5e5 100%)'
      }}
    >
      <Canvas
        shadows
        camera={{ position: [0, 0, 4.3], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          {/* Ambient light for smooth base illumination */}
          <ambientLight intensity={0.7} />
          
          {/* Soft key studio light from top-left casting shadows */}
          <directionalLight 
            position={[-4, 8, 4]} 
            intensity={1.2} 
            color="#FFFFFF"
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
            shadow-bias={-0.0005}
            shadow-camera-near={0.5}
            shadow-camera-far={15}
            shadow-camera-left={-2}
            shadow-camera-right={2}
            shadow-camera-top={2.5}
            shadow-camera-bottom={-2.5}
          />
          
          {/* Gentle fill light from right side */}
          <directionalLight 
            position={[4, 2, 2]} 
            intensity={0.4} 
            color="#FFFFFF" 
          />

          {/* Isolated Hero 3D Still Life Component */}
          <InteractiveStack mouse={mouse} />
        </Suspense>
      </Canvas>
    </div>
  )
}
