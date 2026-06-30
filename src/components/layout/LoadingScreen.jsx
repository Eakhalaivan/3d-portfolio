import { useProgress } from '@react-three/drei'
import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function LoadingScreen() {
  const { progress, active } = useProgress()
  const [show, setShow] = useState(true)

  // When R3F finishes loading (progress === 100 and !active), 
  // give it a small delay for shaders to compile before hiding the screen
  useEffect(() => {
    if (progress === 100) {
      const timer = setTimeout(() => {
        setShow(false)
      }, 800) // 800ms delay for smoothness
      return () => clearTimeout(timer)
    }
  }, [progress])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: '-100%' }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[9999] bg-black flex flex-col items-center justify-center"
        >
          {/* Brand Logo / Text */}
          <div className="overflow-hidden mb-12">
            <motion.h1 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-4xl md:text-6xl font-black text-white tracking-widest uppercase"
            >
              Eakhalaivan P
            </motion.h1>
          </div>

          {/* Progress Container */}
          <div className="w-64 md:w-96 relative">
            {/* Number */}
            <div className="flex justify-between text-sm text-gray-400 font-mono mb-3 uppercase tracking-widest">
              <span>Loading Experience</span>
              <span>{Math.round(progress)}%</span>
            </div>
            
            {/* Bar Track */}
            <div className="w-full h-[1px] bg-white/20 relative overflow-hidden">
              {/* Animated Progress Bar */}
              <motion.div 
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-pink-500 to-blue-500"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3, ease: "linear" }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
