import { motion } from "motion/react";
import { ArrowRight, ChevronRight, Linkedin } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-blue/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-teal/20 rounded-full blur-[120px] animate-pulse delay-1000"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-left"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-bold tracking-widest text-primary-blue mb-6 uppercase"
          >
            <span className="w-2 h-2 bg-primary-blue rounded-full animate-ping"></span>
            The Future is Now
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-[0.95] tracking-tighter mb-8">
            Pushpendra <br />
            <span className="text-gradient">Kumar.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-text-gray max-w-lg mb-10 font-light leading-relaxed">
            Designing precise, manufacturable mechanical systems through high-accuracy CAD modelling, structural validation, and engineering analysis using SolidWorks, AutoCAD, and ANSYS.
          </p>
          
          <div className="flex flex-wrap gap-4 items-center">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-primary-blue text-primary-dark font-bold rounded-xl flex items-center gap-2 glow-blue hover:bg-accent-cyan transition-all"
            >
              View Projects <ArrowRight className="w-5 h-5" />
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-xl flex items-center gap-2 hover:bg-white/10 transition-all backdrop-blur-sm"
            >
              Hire Me <ChevronRight className="w-5 h-5" />
            </motion.a>

            <div className="flex gap-4 ml-2">
              <motion.a
                href="https://www.linkedin.com/in/pushpendrakumr/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3 }}
                className="w-12 h-12 rounded-xl glass flex items-center justify-center text-text-gray hover:text-primary-blue hover:border-primary-blue/30 transition-all"
              >
                <Linkedin className="w-6 h-6" />
              </motion.a>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative hidden lg:block"
        >
          <div className="relative z-10 rounded-3xl overflow-hidden glass p-4 group">
            <img
              src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=1000"
              alt="Engineering Workspace"
              className="w-full h-auto rounded-2xl grayscale group-hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/80 via-transparent to-transparent opacity-60"></div>
          </div>
          
          {/* Decorative Rings */}
          <div className="absolute -top-20 -right-20 w-64 h-64 border border-white/5 rounded-full"></div>
          <div className="absolute -bottom-20 -left-20 w-80 h-80 border border-white/5 rounded-full"></div>
        </motion.div>
      </div>
    </section>
  );
}
