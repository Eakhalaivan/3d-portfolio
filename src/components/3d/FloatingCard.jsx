import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { useStore } from '../../store'
import { motion, AnimatePresence } from 'framer-motion'

export default function FloatingCard({ project, index, position, ...props }) {
  const meshRef = useRef()
  const pointerPosition = useStore((state) => state.pointerPosition)
  const activeProject = useStore((state) => state.activeProject)
  const setActiveProject = useStore((state) => state.setActiveProject)

  const isActive = activeProject === index

  // Floating animation and pointer interaction
  useFrame((state, delta) => {
    if (!meshRef.current) return

    // Subtle idle float
    const t = state.clock.elapsedTime
    const yOffset = Math.sin(t * 1.5 + index * 1000) * 0.1
    const xOffset = Math.cos(t * 1.2 + index * 1000) * 0.05
    
    // Smooth lerp to position + offset
    meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, position[1] + yOffset, 0.1)
    meshRef.current.position.x = THREE.MathUtils.lerp(meshRef.current.position.x, position[0] + xOffset, 0.1)
    
    // Tilt based on pointer (fake parallax)
    const nx = (pointerPosition.x / window.innerWidth) * 2 - 1
    const ny = -(pointerPosition.y / window.innerHeight) * 2 + 1
    
    const targetRotationX = isActive ? 0 : -ny * 0.2
    const targetRotationY = isActive ? 0 : nx * 0.2
    
    meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, targetRotationX, 0.1)
    meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, targetRotationY, 0.1)
  })

  return (
    <group position={position} {...props}>
      <RoundedBox 
        ref={meshRef} 
        args={[4, 6, 0.2]} 
        radius={0.2} 
        smoothness={4}
        onClick={(e) => {
          e.stopPropagation()
          setActiveProject(isActive ? null : index)
        }}
        onPointerOver={() => document.body.style.cursor = 'pointer'}
        onPointerOut={() => document.body.style.cursor = 'auto'}
      >
        <meshPhysicalMaterial
          color="#ffffff"
          opacity={isActive ? 0.6 : 0.3}
          transparent
          roughness={0.2}
          metalness={0.8}
          envMapIntensity={2}
        />
        <Html transform position={[0, 0, 0.11]} distanceFactor={10} zIndexRange={[100, 0]}>
          <div className="w-64 h-96 flex flex-col justify-end p-6 select-none pointer-events-none overflow-hidden">
            <motion.div layout className="flex flex-col gap-2 relative z-10 bg-black/40 backdrop-blur-md p-4 rounded-xl border border-white/10 pointer-events-auto">
              <h3 className="text-3xl font-black text-white uppercase drop-shadow-lg leading-tight">{project.title}</h3>
              <p className="text-xs text-pink-400 uppercase tracking-widest font-bold">{project.category}</p>
              
              <AnimatePresence>
                {isActive && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex flex-col gap-4 mt-2"
                  >
                    <p className="text-sm text-gray-200">{project.description}</p>
                    <a 
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-white text-black text-center font-bold uppercase text-xs tracking-wider py-2 rounded hover:bg-pink-500 hover:text-white transition-colors"
                      onClick={(e) => e.stopPropagation()}
                    >
                      View Case Study
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </Html>
      </RoundedBox>
    </group>
  )
}

