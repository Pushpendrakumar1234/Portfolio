import { motion } from "motion/react";
import { Award, CheckCircle, ExternalLink } from "lucide-react";

export default function Certifications() {
  const certifications = [
    {
      title: "GD&T",
      issuer: "Udemy",
      date: "2026",
      description: "I am proud to have successfully completed the GD&T (Geometric Dimensioning and Tolerancing) Certification, which enhanced my understanding of engineering drawings, manufacturing standards, and quality control processes",
      link: "https://drive.google.com/file/d/1F0HQ726em8zmJlxNByOcvaW4L1mkgqb9/view?usp=sharing",
    },
    {
      title: "AutoCAD Challenge Certificate",
      issuer: "RGIPT College",
      date: "2025",
      description: "I am proud to have won the Certificate of Achievement in the AutoCAD Challenge organized at Rajiv Gandhi Institute of Petroleum Technology (RGIPT) College. This accomplishment reflects my technical skills, creativity, and dedication to design and drafting using AutoCAD.",
      link: "https://drive.google.com/file/d/1EEHqyP_-0xJVQbDajGWLh1a1NOQtjjTE/view?usp=sharing",
    },
    {
      title: "Industrial Training Certificate",
      issuer: "North Eastern Railway, Gorakhpur",
      date: "2025",
      description: "Hands-on experience in understanding the working of LHB bogies and their key components.",
      link: "https://drive.google.com/file/d/1H5d8-XvF7lPuiRMcKZsctX8exS3A0Dz4/view?usp=sharing",
    },
    {
      title: "SolidWorks Certificate",
      issuer: "Coursera / Internshala",
      date: "2024",
      description: "Advanced certification in mechanical design, complex assembly modelling, and design validation.",
      link: "https://drive.google.com/file/d/1jPB3vh0AC307ue-HUpGc1GYYiqO1Ekg1/view?usp=sharing",
    },
    {
      title: "AutoCAD Certificate",
      issuer: "Internshala",
      date: "2024",
      description: "Expertise in technical drawing, precision drafting, and geometric dimensioning & tolerancing (GD&T).",
      link: "https://drive.google.com/file/d/1u2MYCIz56lRwvGsPZ--Dhwm-BjIdDF_9/view?usp=sharing",
    },
  ];

  return (
    <section id="certifications" className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-primary-blue/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-primary-blue text-xs font-bold tracking-[0.3em] uppercase mb-4"
          >
            Credentials
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-display font-bold"
          >
            Certifications & <span className="text-gradient">Training.</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative p-8 rounded-3xl glass-dark border border-white/5 hover:border-primary-blue/30 transition-all duration-500"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="w-12 h-12 rounded-2xl bg-primary-blue/10 flex items-center justify-center text-primary-blue group-hover:bg-primary-blue group-hover:text-primary-dark transition-all duration-500">
                  <Award className="w-6 h-6" />
                </div>
                <div className="text-xs font-bold tracking-[0.2em] text-text-gray/40 group-hover:text-primary-blue/60 transition-colors">
                  {cert.date}
                </div>
              </div>

              <h3 className="text-xl font-display font-bold mb-2 group-hover:text-primary-blue transition-colors">
                {cert.title}
              </h3>
              <div className="flex items-center gap-2 mb-4 text-xs font-bold text-text-gray/60 tracking-wider">
                <CheckCircle className="w-3 h-3 text-primary-blue" />
                {cert.issuer}
              </div>
              
              <p className="text-sm text-text-gray font-light leading-relaxed mb-6">
                {cert.description}
              </p>

              <a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] text-primary-blue opacity-0 group-hover:opacity-100 translate-x-[-10px] group-hover:translate-x-0 transition-all duration-500"
              >
                VERIFY CREDENTIAL <ExternalLink className="w-3 h-3" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
