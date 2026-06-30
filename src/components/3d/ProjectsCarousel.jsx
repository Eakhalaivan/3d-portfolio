import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import FloatingCard from './FloatingCard'
import { useStore } from '../../store'

const projects = [
  { id: 1, title: 'CODEARENA', category: 'Microservices', description: 'Microservices-based competitive programming platform using Spring Cloud, Docker, RabbitMQ, and React.', link: 'https://github.com/Eakhalaivan' },
  { id: 2, title: 'BANKING APP', category: 'Spring Boot', description: 'Banking backend handling transactions, ACID compliance, and secure REST APIs with Spring Security.', link: 'https://github.com/Eakhalaivan' },
  { id: 3, title: 'HR SYSTEM', category: 'Full-Stack', description: 'Complete HR management system with JWT auth, role-based access, and React analytics dashboard.', link: 'https://github.com/Eakhalaivan' },
]

export default function ProjectsCarousel() {
  const groupRef = useRef()
  const scrollProgress = useStore((state) => state.scrollProgress)

  // Create a cinematic spline path for the cards
  const curve = useMemo(() => {
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(-10, 0, -10),
      new THREE.Vector3(-5, 2, -5),
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(5, -2, 5),
      new THREE.Vector3(10, 0, 10),
    ], false, 'chordal', 0.5)
  }, [])

  // Animate the entire carousel group along the Z axis based on scroll
  useFrame((state) => {
    if (groupRef.current) {
      // Map scroll progress (0-1) to group position offset
      // As user scrolls, the group moves towards the camera
      const targetZ = scrollProgress * 20
      groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetZ, 0.1)
    }
  })

  return (
    <group ref={groupRef}>
      {projects.map((project, i) => {
        // Distribute cards along the curve
        const t = i / (projects.length - 1)
        const pos = curve.getPointAt(t)
        
        // Spread them out more along the Z axis manually for a better parallax feel
        pos.z = -i * 5
        pos.x = (i % 2 === 0 ? 1 : -1) * 3 // Stagger left/right
        
        return (
          <FloatingCard 
            key={project.id}
            project={project}
            index={i}
            position={[pos.x, pos.y, pos.z]}
          />
        )
      })}
    </group>
  )
}
