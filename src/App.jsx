import { useEffect } from 'react'
import Lenis from 'lenis'
import { Canvas } from '@react-three/fiber'
import CustomCursor from './components/layout/CustomCursor'
import LoadingScreen from './components/layout/LoadingScreen'
import Scene from './components/3d/Scene'
import { useStore } from './store'

import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Experience from './sections/Experience'
import Contact from './sections/Contact'

function App() {
  const setScrollProgress = useStore(state => state.setScrollProgress)
  const setPointerPosition = useStore(state => state.setPointerPosition)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      smooth: true,
    })

    lenis.on('scroll', (e) => {
      setScrollProgress(e.progress)
    })

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    const handlePointerMove = (e) => {
      setPointerPosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('pointermove', handlePointerMove)

    return () => {
      lenis.destroy()
      window.removeEventListener('pointermove', handlePointerMove)
    }
  }, [setScrollProgress, setPointerPosition])

  return (
    <>
      <LoadingScreen />
      <CustomCursor />
      
      <div className="relative min-h-screen bg-black text-white w-full overflow-hidden" id="main-scroll-container">
        {/* 3D Canvas Background */}
        <div className="fixed inset-0 z-0 pointer-events-none">
          <Canvas dpr={1} gl={{ antialias: false, powerPreference: "high-performance" }}>
            <Scene />
          </Canvas>
        </div>

        {/* Scrollable Overlay Content */}
        <main className="relative z-10 w-full flex flex-col">
          <Hero />
          <About />
          <Skills />
          <Experience />
          
          {/* Projects Space Holder - the actual visual is in the 3D Canvas */}
          <section className="h-[200vh] w-full relative pointer-events-none" />

          <Contact />
        </main>
      </div>
    </>
  )
}

export default App
