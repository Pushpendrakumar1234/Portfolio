import { motion } from "motion/react";
import { Award, Briefcase, GraduationCap, User } from "lucide-react";

export default function About() {
  const stats = [
    { icon: <GraduationCap className="w-5 h-5" />, label: "Education", value: "B.Tech Mech" },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden glass p-4 border border-white/10 group">
              <img
                src="https://i.postimg.cc/2yx0nfwj/Chat-GPT-Image-Mar-28-2026-10-03-33-PM.png"
                alt="Profile"
                className="w-full h-full object-cover rounded-2xl grayscale group-hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-dark via-transparent to-transparent opacity-60"></div>
            </div>
            
            {/* Floating Stats */}
            <div className="absolute -bottom-10 -right-10 grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass p-4 rounded-2xl border border-white/10 flex flex-col items-center gap-1 min-w-[120px]"
                >
                  <div className="text-primary-blue mb-1">{stat.icon}</div>
                  <div className="text-sm font-bold">{stat.value}</div>
                  <div className="text-[10px] uppercase tracking-widest text-text-gray/60">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-primary-blue text-xs font-bold tracking-[0.3em] uppercase mb-4"
            >
              About
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-display font-bold mb-8"
            >
              Pushpendra <span className="text-gradient">Kumar.</span>
            </motion.h2>
            
            <p className="text-lg text-text-gray font-light leading-relaxed mb-6">
              I am a mechanical design engineer with a strong foundation in 3D modelling, mechanical assemblies, and engineering drawing standards. My academic background and hands-on internships have equipped me with the ability to design components that are not only visually accurate but also structurally reliable and manufacturable.
            </p>
            
            <p className="text-lg text-text-gray font-light leading-relaxed mb-10">
              I enjoy working on complex mechanical systems where precision, tolerance control, and functional intent are critical. My goal is to contribute to organisations where engineering rigour, innovation, and real-world manufacturability go hand in hand.
            </p>
            
            <div className="flex flex-wrap gap-6">
              <motion.a
                href="https://drive.google.com/file/d/1C3oVUqIiSQppHZlH0iWKiUFVtOu6RWF9/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-primary-blue text-primary-dark font-bold rounded-xl glow-blue hover:bg-accent-cyan transition-all text-center inline-block"
              >
                Download Resume
              </motion.a>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-xl hover:bg-white/10 transition-all backdrop-blur-sm"
              >
                Let's Talk
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
