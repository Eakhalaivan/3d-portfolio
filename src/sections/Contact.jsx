export default function Contact() {
  return (
    <section className="h-[100vh] flex items-center justify-center p-8 relative z-10">
      <div className="glass-panel p-12 md:p-24 max-w-4xl w-full text-center interactive relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-t from-pink-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        <h2 className="text-5xl md:text-8xl font-black mb-6 uppercase tracking-tighter mix-blend-difference">
          Let's <span className="text-gradient">Connect</span>
        </h2>
        <p className="text-xl md:text-2xl text-gray-300 font-light mb-12 max-w-2xl mx-auto">
          I'm always open to discussing new opportunities, full-stack roles, or exciting side projects.
        </p>
        
        <div className="max-w-md mx-auto flex flex-col gap-6 relative z-10">
          <a href="mailto:eakhalaivanp@gmail.com" className="w-full bg-white/5 border border-white/10 rounded-lg px-6 py-4 text-white hover:bg-white/10 hover:border-pink-500 transition-colors flex items-center justify-center gap-3 font-bold uppercase tracking-widest interactive">
            eakhalaivanp@gmail.com
          </a>
          <a href="tel:+916381052641" className="w-full bg-white/5 border border-white/10 rounded-lg px-6 py-4 text-white hover:bg-white/10 hover:border-blue-500 transition-colors flex items-center justify-center gap-3 font-bold uppercase tracking-widest interactive">
            +91 6381052641
          </a>
          
          <div className="flex gap-4 mt-4">
            <a href="https://linkedin.com/in/eakhalaivan-p-220979378" target="_blank" rel="noreferrer" className="flex-1 bg-white text-black font-bold text-lg uppercase tracking-widest py-4 rounded-lg hover:bg-gradient-to-r hover:from-blue-600 hover:to-blue-400 hover:text-white transition-all duration-300 interactive text-center">
              LinkedIn
            </a>
            <a href="https://github.com/Eakhalaivan" target="_blank" rel="noreferrer" className="flex-1 bg-white text-black font-bold text-lg uppercase tracking-widest py-4 rounded-lg hover:bg-gradient-to-r hover:from-gray-800 hover:to-black hover:text-white transition-all duration-300 interactive text-center">
              GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
