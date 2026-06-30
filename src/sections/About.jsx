import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function About() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  })
  
  const y = useTransform(scrollYProgress, [0, 1], [100, -100])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])

  return (
    <section ref={ref} className="h-[120vh] flex flex-col justify-center p-8 md:p-24 relative overflow-hidden">
      <motion.div style={{ y, opacity }} className="max-w-4xl w-full z-10 self-end mr-0 md:mr-24">
        <div className="glass-panel p-10 md:p-16 interactive group">
          <h2 className="text-sm font-mono text-pink-400 mb-6 uppercase tracking-widest">/ Professional Summary</h2>
          <p className="text-2xl md:text-4xl font-light text-gray-200 leading-[1.4]">
            I am a <span className="font-bold text-white">Full Stack Developer</span> with a strong foundation in backend development using Java and Spring Boot. 
            I build RESTful APIs and full-stack web applications using React, Spring Data JPA, Hibernate, and MySQL. 
            Passionate about writing clean, scalable code and delivering complete modules from database design to responsive frontends.
          </p>
          
          <div className="mt-12 flex gap-8">
            <div>
              <p className="text-4xl font-black text-gradient">Java</p>
              <p className="text-sm text-gray-400 uppercase tracking-wider mt-2">Backend</p>
            </div>
            <div>
              <p className="text-4xl font-black text-gradient">React</p>
              <p className="text-sm text-gray-400 uppercase tracking-wider mt-2">Frontend</p>
            </div>
            <div>
              <p className="text-4xl font-black text-gradient">MySQL</p>
              <p className="text-sm text-gray-400 uppercase tracking-wider mt-2">Database</p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
