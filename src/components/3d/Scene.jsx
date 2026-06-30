import { useRef, useLayoutEffect } from 'react'
import { useThree, useFrame } from '@react-three/fiber'
import { Stars, Float, PerspectiveCamera, Environment } from '@react-three/drei'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import * as THREE from 'three'
import ParticleField from './ParticleField'
import ProjectsCarousel from './ProjectsCarousel'

gsap.registerPlugin(ScrollTrigger)

export default function Scene() {
  const { camera, scene } = useThree()
  
  const heroGroupRef = useRef()

  useLayoutEffect(() => {
    // Initial Camera Setup
    camera.position.set(0, 0, 10)
    camera.rotation.set(0, 0, 0)

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '#main-scroll-container',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1, // Smooth scrubbing
      }
    })

    // Hero -> About Transition (Scroll 0 -> 25%)
    tl.to(camera.position, { x: 0, y: -5, z: 5, ease: 'power1.inOut' }, 0)
    tl.to(camera.rotation, { x: Math.PI / 8, y: 0, z: 0, ease: 'power1.inOut' }, 0)
    
    if (heroGroupRef.current) {
      tl.to(heroGroupRef.current.position, { y: 10, ease: 'power1.inOut' }, 0)
      tl.to(heroGroupRef.current.rotation, { x: 1, y: 1, ease: 'power1.inOut' }, 0)
    }

    // About -> Skills Transition (Scroll 25% -> 50%)
    tl.to(camera.position, { x: 5, y: -10, z: 8, ease: 'power1.inOut' }, 0.25)
    tl.to(camera.rotation, { x: Math.PI / 4, y: -Math.PI / 6, z: 0, ease: 'power1.inOut' }, 0.25)

    // Skills -> Projects Transition (Scroll 50% -> 75%)
    // Move camera towards the ProjectsCarousel
    tl.to(camera.position, { x: 0, y: 0, z: 12, ease: 'power1.inOut' }, 0.5)
    tl.to(camera.rotation, { x: 0, y: 0, z: 0, ease: 'power1.inOut' }, 0.5)

    // Projects -> Contact Transition (Scroll 75% -> 100%)
    tl.to(camera.position, { x: 0, y: -30, z: 10, ease: 'power1.inOut' }, 0.75)
    tl.to(camera.rotation, { x: 0, y: 0, z: 0, ease: 'power1.inOut' }, 0.75)

    return () => {
      tl.kill()
      ScrollTrigger.getAll().forEach(t => t.kill())
    }
  }, [camera])

  return (
    <>
      <Environment preset="city" />
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={2} color="#6366f1" />
      <directionalLight position={[-10, -10, -5]} intensity={2} color="#ec4899" />

      {/* Postprocessing */}
      <EffectComposer disableNormalPass multisampling={0}>
        <Bloom luminanceThreshold={0.2} mipmapBlur={false} intensity={1.5} />
      </EffectComposer>

      {/* Custom WebGL Particle Fluid Field */}
      <ParticleField count={2500} />

      {/* Projects Carousel */}
      <ProjectsCarousel />

      {/* Hero 3D Elements */}
      <group ref={heroGroupRef} position={[0, 0, 0]}>
        <Float speed={2} rotationIntensity={1} floatIntensity={2}>
          <mesh position={[2, 1, -2]}>
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial color="#6366f1" wireframe />
          </mesh>
        </Float>
        <Float speed={1.5} rotationIntensity={2} floatIntensity={1.5}>
          <mesh position={[-3, -1, -5]}>
            <torusKnotGeometry args={[1, 0.3, 128, 16]} />
            <meshStandardMaterial color="#ec4899" roughness={0.1} metalness={0.8} />
          </mesh>
        </Float>
        <Float speed={2.5} rotationIntensity={1.5} floatIntensity={2.5}>
          <mesh position={[4, -2, -8]}>
            <icosahedronGeometry args={[1.5, 0]} />
            <meshStandardMaterial color="#8b5cf6" roughness={0.2} metalness={0.5} />
          </mesh>
        </Float>
      </group>
    </>
  )
}

