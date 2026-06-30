import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="h-[100vh] flex items-center justify-center p-8 relative">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className="max-w-5xl w-full z-10 mix-blend-difference"
      >
        <motion.p 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-xl md:text-2xl text-gray-300 font-mono mb-4 uppercase tracking-widest"
        >
          Eakhalaivan P
        </motion.p>
        <h1 className="text-6xl md:text-[9rem] font-black tracking-tighter mb-6 uppercase leading-[0.85]">
          Full Stack <br/> 
          <span className="text-gradient inline-block ml-12 md:ml-24 mt-2">Developer</span>
        </h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="text-lg md:text-2xl text-gray-400 font-light max-w-2xl mt-8"
        >
          Specializing in Java, Spring Boot, and modern React ecosystems to build scalable, production-ready applications.
        </motion.p>
      </motion.div>
      
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center"
      >
        <span className="text-sm tracking-widest uppercase text-gray-400 mb-2">Scroll to explore</span>
        <div className="w-[1px] h-16 bg-gradient-to-b from-white/50 to-transparent" />
      </motion.div>
    </section>
  )
}
