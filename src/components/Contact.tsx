import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send, Linkedin, CheckCircle2 } from "lucide-react";
import type { FormEvent } from "react";
import { useState } from "react";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const formEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    
    const form = e.currentTarget;
    const data = new FormData(form);
    
    try {
      if (!formEndpoint) {
        throw new Error("Missing VITE_FORMSPREE_ENDPOINT");
      }

      const response = await fetch(formEndpoint, {
        method: "POST",
        body: data,
        headers: {
          "Accept": "application/json",
        }
      });
      
      if (response.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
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
              Get in Touch
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-display font-bold mb-8"
            >
              Let's Build the <span className="text-gradient">Future.</span>
            </motion.h2>
            
            <p className="text-lg text-text-gray font-light leading-relaxed mb-12 max-w-md">
              Have a project in mind or just want to say hello? Feel free to reach out and let's discuss how we can innovate together.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-primary-blue group-hover:bg-primary-blue group-hover:text-primary-dark transition-all duration-500">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-text-gray/60 font-bold mb-1">Email</div>
                  <div className="text-lg font-bold">pushpendra1311kumar1985@gmail.com</div>
                </div>
              </div>
              
              <div className="flex items-center gap-6 group">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-primary-blue group-hover:bg-primary-blue group-hover:text-primary-dark transition-all duration-500">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-text-gray/60 font-bold mb-1">Phone</div>
                  <div className="text-lg font-bold">7007931576</div>
                </div>
              </div>
              
              <div className="flex items-center gap-6 group">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-primary-blue group-hover:bg-primary-blue group-hover:text-primary-dark transition-all duration-500">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-text-gray/60 font-bold mb-1">Location</div>
                  <div className="text-lg font-bold">Kanpur, Uttar Pradesh</div>
                </div>
              </div>
            </div>

            <div className="mt-16 flex gap-6">
              {[
                { Icon: Linkedin, href: "https://www.linkedin.com/in/pushpendrakumr/" }
              ].map(({ Icon, href }, i) => (
                <motion.a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -5, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-12 h-12 rounded-full glass flex items-center justify-center text-text-gray hover:text-primary-blue hover:border-primary-blue/30 transition-all"
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-dark p-10 rounded-3xl border border-white/5 relative"
          >
            {status === "success" ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center space-y-6 py-12"
              >
                <div className="w-20 h-20 rounded-full bg-primary-blue/10 flex items-center justify-center text-primary-blue">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
                  <p className="text-text-gray">Thank you for reaching out. I'll get back to you as soon as possible.</p>
                </div>
                <button 
                  onClick={() => setStatus("idle")}
                  className="px-8 py-3 bg-white/5 hover:bg-white/10 rounded-xl transition-colors font-bold text-sm tracking-widest"
                >
                  SEND ANOTHER
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-[0.2em] font-bold text-text-gray/60 ml-1">Full Name</label>
                    <input
                      required
                      name="name"
                      type="text"
                      placeholder="John Doe"
                      className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-primary-blue/50 focus:bg-white/10 transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-[0.2em] font-bold text-text-gray/60 ml-1">Email Address</label>
                    <input
                      required
                      name="email"
                      type="email"
                      placeholder="john@example.com"
                      className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-primary-blue/50 focus:bg-white/10 transition-all"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-[0.2em] font-bold text-text-gray/60 ml-1">Subject</label>
                  <input
                    required
                    name="subject"
                    type="text"
                    placeholder="Project Inquiry"
                    className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-primary-blue/50 focus:bg-white/10 transition-all"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-[0.2em] font-bold text-text-gray/60 ml-1">Message</label>
                  <textarea
                    required
                    name="message"
                    rows={5}
                    placeholder="Tell me about your project..."
                    className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-primary-blue/50 focus:bg-white/10 transition-all resize-none"
                  ></textarea>
                </div>

                {status === "error" && (
                  <p className="text-red-400 text-sm font-medium">Something went wrong. Please try again or reach out directly via email.</p>
                )}
                
                <motion.button
                  disabled={status === "loading"}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full py-4 ${status === "loading" ? 'bg-primary-blue/50 cursor-not-allowed' : 'bg-primary-blue'} text-primary-dark font-bold rounded-xl flex items-center justify-center gap-2 glow-blue hover:bg-accent-cyan transition-all`}
                >
                  {status === "loading" ? "Sending..." : "Send Message"} <Send className="w-5 h-5" />
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
      
      {/* Footer */}
      <footer className="mt-32 pt-16 pb-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary-blue rounded flex items-center justify-center glow-blue">
              <Send className="text-primary-dark w-4 h-4" />
            </div>
            <span className="text-lg font-display font-bold tracking-tighter uppercase">Pushpendra</span>
          </div>
          
          <div className="text-sm text-text-gray/60 font-light">
            © 2026 Pushpendra Kumar. All rights reserved. Built with precision.
          </div>
          
          <div className="flex gap-8">
            <a href="#" className="text-xs font-bold tracking-widest text-text-gray hover:text-primary-blue transition-colors">PRIVACY</a>
            <a href="#" className="text-xs font-bold tracking-widest text-text-gray hover:text-primary-blue transition-colors">TERMS</a>
            <a href="#" className="text-xs font-bold tracking-widest text-text-gray hover:text-primary-blue transition-colors">COOKIES</a>
          </div>
        </div>
      </footer>
    </section>
  );
}
