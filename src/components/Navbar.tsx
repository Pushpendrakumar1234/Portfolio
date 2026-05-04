import { motion } from "motion/react";
import { Menu, X, Cpu, Linkedin, Mail } from "lucide-react";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Certifications", href: "#certifications" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-primary-dark/80 backdrop-blur-md py-4 border-b border-white/5" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
        >
          <div className="w-10 h-10 bg-primary-blue rounded-lg flex items-center justify-center glow-blue">
            <Cpu className="text-primary-dark w-6 h-6" />
          </div>
          <span className="text-xl font-display font-bold tracking-tighter uppercase">Pushpendra</span>
        </motion.div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-sm font-medium text-text-gray hover:text-primary-blue transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary-blue transition-all duration-300 group-hover:w-full"></span>
            </motion.a>
          ))}
          <div className="flex items-center gap-4 ml-4 pr-4 border-r border-white/10">
            <motion.a
              href="https://www.linkedin.com/in/pushpendrakumr/"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              whileHover={{ y: -2 }}
              className="text-text-gray hover:text-primary-blue transition-colors"
            >
              <Linkedin className="w-5 h-5" />
            </motion.a>
          </div>
          <motion.a
            href="#contact"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-2 bg-primary-blue text-primary-dark font-bold rounded-full text-sm glow-blue hover:bg-accent-cyan transition-all"
          >
            Get in Touch
          </motion.a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-full left-0 w-full bg-primary-dark/95 backdrop-blur-xl border-b border-white/10 py-8 px-6 flex flex-col gap-6"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              className="text-lg font-medium text-text-gray hover:text-primary-blue"
            >
              {link.name}
            </a>
          ))}
          <div className="flex gap-6 py-4 border-y border-white/5 mt-2">
            <a href="https://www.linkedin.com/in/pushpendrakumr/" target="_blank" rel="noopener noreferrer" className="text-text-gray hover:text-primary-blue flex items-center gap-2">
              <Linkedin className="w-6 h-6" /> <span className="text-sm">LinkedIn</span>
            </a>
          </div>
          <a
            href="#contact"
            onClick={() => setIsMenuOpen(false)}
            className="w-full py-3 bg-primary-blue text-primary-dark font-bold rounded-xl text-center glow-blue"
          >
            Get in Touch
          </a>
        </motion.div>
      )}
    </nav>
  );
}
