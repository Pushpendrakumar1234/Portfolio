import { motion } from "motion/react";
import { Box, Layers, Activity } from "lucide-react";

export default function Skills() {
  const skills = [
    {
      icon: <Box className="w-8 h-8" />,
      title: "CAD Design",
      description: "• 3D Part Modeling\n• Surface Modeling\n• Complex Assembly\n• Engineering Drawing (2D)\n• GD&T Application",
      color: "from-primary-blue to-accent-cyan",
    },
    {
      icon: <Activity className="w-8 h-8" />,
      title: "Simulation",
      description: "• Static Structural Analysis\n• Thermal Analysis",
      color: "from-accent-cyan to-accent-teal",
    },
    {
      icon: <Layers className="w-8 h-8" />,
      title: "Software Tools",
      description: "• AutoCAD\n• SolidWorks\n• Ansys",
      color: "from-accent-teal to-primary-blue",
    },
  ];

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary-blue text-xs font-bold tracking-[0.3em] uppercase mb-4"
          >
            Expertise
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-display font-bold"
          >
            Technical <span className="text-gradient">Capabilities.</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="group glass-dark p-8 rounded-3xl border border-white/5 hover:border-primary-blue/30 transition-all duration-500 relative overflow-hidden"
            >
              <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${skill.color} opacity-0 group-hover:opacity-100 transition-all duration-500`}></div>
              
              <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:bg-primary-blue/10 transition-colors duration-500">
                <div className="text-primary-blue group-hover:scale-110 transition-transform duration-500">
                  {skill.icon}
                </div>
              </div>
              
              <h3 className="text-xl font-display font-bold mb-4 group-hover:text-primary-blue transition-colors">
                {skill.title}
              </h3>
              
              <p className="text-text-gray font-light leading-relaxed whitespace-pre-line">
                {skill.description}
              </p>
              
              <div className="mt-8 flex items-center gap-2 text-xs font-bold tracking-widest text-primary-blue/40 group-hover:text-primary-blue transition-colors">
                LEARN MORE <div className="w-8 h-px bg-primary-blue/20 group-hover:w-12 group-hover:bg-primary-blue transition-all duration-500"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Decorative Elements */}
      <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/5 to-transparent -z-10"></div>
    </section>
  );
}
