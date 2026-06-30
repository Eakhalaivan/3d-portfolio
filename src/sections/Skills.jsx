import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const skills = [
  { name: 'Java', category: 'Backend' },
  { name: 'Spring Boot', category: 'Backend' },
  { name: 'React', category: 'Frontend' },
  { name: 'MySQL', category: 'Database' },
  { name: 'Hibernate', category: 'ORM' },
  { name: 'Spring Security', category: 'Backend' },
  { name: 'Docker', category: 'DevOps' },
  { name: 'Tailwind CSS', category: 'Frontend' },
]

export default function Skills() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  })
  
  const y = useTransform(scrollYProgress, [0, 1], [150, -150])

  return (
    <section ref={ref} className="h-[100vh] flex flex-col justify-center p-8 md:p-24 relative z-10">
      <motion.div style={{ y }} className="max-w-6xl w-full mx-auto">
        <h2 className="text-5xl md:text-8xl font-black mb-16 uppercase tracking-tighter mix-blend-difference">
          My <span className="text-gradient">Arsenal</span>
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {skills.map((skill, index) => (
            <motion.div 
              key={skill.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-panel p-8 text-center group cursor-pointer interactive relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <p className="text-sm text-gray-400 mb-2 uppercase tracking-widest">{skill.category}</p>
              <h3 className="text-2xl font-bold text-white group-hover:scale-110 transition-transform duration-300">{skill.name}</h3>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
