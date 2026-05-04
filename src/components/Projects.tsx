import { motion } from "motion/react";
import { ExternalLink, ChevronRight } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      title: "Bobcat (Skid-Steer Loader)",
      category: "CAD Design / Assembly",
      image: "https://i.postimg.cc/gjqhTxXz/Screenshot-2026-04-30-195724.png",
      description: "Designed a large-scale Bobcat (skid-steer loader) assembly demonstrating proficiency in top-down design, large assembly management, and subsystem integration. The project reflects real-world mechanical system coordination and spatial planning.",
      tags: ["SolidWorks"],
    },
    {
      title: "Suspension System",
      category: "CAD Design / Assembly",
      image: "https://i.postimg.cc/5tCVJLxX/Screenshot-2026-04-30-195107.png",
      description: "Developed a suspension system assembly emphasizing dynamic constraints, mechanical linkages, and load-bearing components. The design reflects considerations of structural integrity, motion behavior, and real-world assembly feasibility.",
      tags: ["SolidWorks"],
    },
    {
      title: "Car Rim",
      category: "CAD Design",
      image: "https://i.postimg.cc/6pz7RsRr/Screenshot-2026-04-30-194738.png",
      description: "Created a high-precision car rim model highlighting advanced surfacing techniques, rotational patterning, and weight optimization. The design balances aesthetic requirements with strength and performance considerations.",
      tags: ["SolidWorks"],
    },
    {
      title: "Stop (Globe) Valve",
      category: "CAD Design / Assembly",
      image: "https://i.postimg.cc/Gtq2DGTj/Screenshot-2026-04-30-195836.png",
      description: "Modeled a Stop (Globe) Valve assembly showcasing internal fluid flow geometry, seat arrangement, and multi-part component coordination. The project emphasizes internal clearances, assembly accuracy, and functional design intent.",
      tags: ["SolidWorks"],
    },
    {
      title: "Air Piston Cylinder",
      category: "CAD Design / Assembly",
      image: "https://i.postimg.cc/Xq2KQZBt/Screenshot-2026-04-30-194016.png",
      description: "Designed a complete 3D assembly of an air piston cylinder consisting of four primary components. The project focuses on the interaction between static housing and reciprocating internal elements, ensuring proper alignment, sealing clearances, and functional motion.",
      tags: ["SolidWorks"],
    },
    {
      title: "Vertical Oscillating Steam Engine",
      category: "CAD Design / Assembly",
      image: "https://i.postimg.cc/636xvSrj/Screenshot-2026-04-30-200530.png",
      description: "Developed a vertical oscillating steam engine assembly highlighting reciprocating motion, oscillating cylinder behavior, and mechanical timing, achieved without complex valve gear. The project demonstrates a strong understanding of classical mechanical systems.",
      tags: ["SolidWorks"],
    },
    {
      title: "Dynamic Analysis of Beam",
      category: "Engineering Analysis",
      image: "https://i.postimg.cc/9MwKZh4P/1749372065611.jpg",
      description: "Performed a structural dynamic analysis on a beam subjected to realistic working loads. Key results evaluated include total deformation, maximum principal stress, principal elastic strain, directional deformation, and equivalent elastic strain, ensuring structural safety and performance.",
      tags: ["Ansys"],
    },
    {
      title: "Steady-State Thermal analysis",
      category: "Engineering Analysis",
      image: "https://i.postimg.cc/3Jt18qNv/1749918227206.jpg",
      description: "Conducted a steady-state thermal analysis on a 3D solid block to evaluate temperature distribution and total heat flux under constant boundary conditions. The project demonstrates applied heat transfer and simulation validation skills.",
      tags: ["Ansys"],
    },
  ];

  return (
    <section id="projects" className="py-24 bg-black/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-primary-blue text-xs font-bold tracking-[0.3em] uppercase mb-4"
            >
              Portfolio
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-display font-bold"
            >
              Featured <span className="text-gradient">Projects.</span>
            </motion.h2>
          </div>
          <motion.a
            href="https://drive.google.com/file/d/1TpZgm_Xe7xxO3jobluJI3Vl8QVeEctA9/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="group flex items-center gap-2 text-sm font-bold tracking-widest text-text-gray hover:text-primary-blue transition-colors"
          >
            VIEW ALL PROJECTS <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </motion.a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-3xl glass-dark border border-white/5 hover:border-primary-blue/30 transition-all duration-700"
            >
              <div className="aspect-video overflow-hidden relative">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-dark via-primary-dark/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-700"></div>
                
                <div className="absolute top-6 right-6 flex gap-3 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                  <a href="https://www.linkedin.com/in/pushpendrakumr/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-primary-blue hover:text-primary-dark transition-colors">
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>

              </div>

              <div className="p-8">
                <div className="text-primary-blue text-[10px] font-bold tracking-[0.3em] uppercase mb-2">
                  {project.category}
                </div>

                <h3 className="text-2xl font-display font-bold mb-4 group-hover:text-primary-blue transition-colors">
                  {project.title}
                </h3>
                <p className="text-text-gray font-light leading-relaxed mb-6">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold tracking-widest text-text-gray/60 group-hover:text-primary-blue/60 group-hover:border-primary-blue/20 transition-all">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
