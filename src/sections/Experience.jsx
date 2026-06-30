import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function Experience() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  })
  
  const y = useTransform(scrollYProgress, [0, 1], [150, -150])

  return (
    <section ref={ref} className="min-h-[100vh] flex flex-col justify-center p-8 md:p-24 relative z-10 my-32">
      <motion.div style={{ y }} className="max-w-4xl w-full mx-auto">
        <h2 className="text-5xl md:text-8xl font-black mb-16 uppercase tracking-tighter mix-blend-difference">
          My <span className="text-gradient">Journey</span>
        </h2>
        
        <div className="flex flex-col gap-12 border-l-2 border-white/10 pl-8 md:pl-12 ml-4">
          
          {/* Experience Item */}
          <div className="relative group interactive">
            <div className="absolute -left-[41px] md:-left-[57px] top-2 w-4 h-4 rounded-full bg-pink-500 shadow-[0_0_15px_rgba(236,72,153,0.8)]" />
            <p className="text-pink-400 font-mono text-sm uppercase tracking-widest mb-2">March 2026 – Present</p>
            <h3 className="text-3xl font-bold text-white mb-1 group-hover:text-pink-300 transition-colors">Full Stack Developer Intern</h3>
            <p className="text-lg text-gray-400 mb-6">B and Y Technology | Chennai, Tamil Nadu</p>
            <ul className="text-gray-300 font-light space-y-3 list-disc pl-4">
              <li>Developed and integrated RESTful APIs using Spring Boot connected to a React frontend, enabling seamless CRUD operations.</li>
              <li>Designed complete modules end-to-end — from MySQL database schema and backend to dynamic React UI components.</li>
              <li>Built interactive UI forms using React and Axios for seamless API integration.</li>
              <li>Collaborated in an agile team environment, participating in code reviews, sprint planning, and daily standups.</li>
            </ul>
          </div>

          {/* Education Item */}
          <div className="relative group interactive">
            <div className="absolute -left-[41px] md:-left-[57px] top-2 w-4 h-4 rounded-full bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.8)]" />
            <p className="text-blue-400 font-mono text-sm uppercase tracking-widest mb-2">2022 – 2025</p>
            <h3 className="text-3xl font-bold text-white mb-1 group-hover:text-blue-300 transition-colors">B.Sc. Mathematics</h3>
            <p className="text-lg text-gray-400 mb-6">Bishop Heber College, Tiruchirappalli | CGPA: 7.3</p>
            <ul className="text-gray-300 font-light space-y-3 list-disc pl-4">
              <li>Strong analytical and problem-solving abilities developed through rigorous coursework.</li>
              <li>Self-driven learner with hands-on, project-based approach to software development.</li>
              <li>Collaborative and team-oriented mindset for dynamic work environments.</li>
            </ul>
          </div>

        </div>
      </motion.div>
    </section>
  )
}
