import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, Copy, Check, Send, MessageSquare, Sparkles } from 'lucide-react';

export default function Contact() {
  const [copiedText, setCopiedText] = useState(null);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const email = 'evanroitabar11@gmail.com';
  const phone = '+63 918 325 0603';

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopiedText(type);
    setTimeout(() => setCopiedText(null), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 4000);
  };

  const socialLinks = [
    { name: 'GitHub', url: 'https://github.com/printevan11', img: '/assets/github.png' },
    { name: 'Facebook', url: 'https://facebook.com', img: '/assets/facebook.webp' },
    { name: 'Figma', url: 'https://figma.com', img: '/assets/figma-1.png' },
  ];

  return (
    <>
      {/* Toast Notification */}
      <AnimatePresence>
        {copiedText && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            className="fixed bottom-8 right-8 z-50 glass-card px-5 py-3 rounded-2xl border border-blue-500/40 text-xs font-semibold shadow-2xl flex items-center gap-2.5 backdrop-blur-xl"
          >
            <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-500 dark:text-emerald-400 flex items-center justify-center">
              <Check size={14} />
            </div>
            <span>Copied {copiedText === 'email' ? 'Email Address' : 'Phone Number'} to Clipboard!</span>
          </motion.div>
        )}
      </AnimatePresence>

      <section id="contact" className="py-24 px-6 relative">
        <div className="max-w-6xl mx-auto space-y-16">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center space-y-3 font-sans"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-semibold uppercase tracking-widest text-blue-500 dark:text-blue-400 font-mono">
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Let's Build Together</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
              Get In <span className="text-gradient-primary">Touch</span>
            </h2>
            <p className="text-sm max-w-xl mx-auto opacity-75">
              Have a project in mind, an open engineering role, or just want to connect? Drop a line below.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Contact Quick Info Cards */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-5 space-y-6 font-sans"
            >
              <div className="glass-card rounded-3xl p-6 sm:p-8 border border-blue-500/20 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-medium text-emerald-500 dark:text-emerald-400 font-mono">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Available for Hire & Contracting</span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-bold tracking-tight">Direct Contact Details</h3>
                  <p className="text-xs opacity-75 leading-relaxed">
                    Click any card below to instantly copy details to your clipboard.
                  </p>
                </div>

                <div className="space-y-3">
                  {/* Email Card */}
                  <div
                    onClick={() => handleCopy(email, 'email')}
                    className="p-4 rounded-2xl glass-card border border-blue-500/10 hover:border-blue-500/40 transition-all cursor-pointer flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-500 dark:text-blue-400 shrink-0">
                        <Mail size={18} />
                      </div>
                      <div>
                        <span className="text-[10px] opacity-60 uppercase tracking-wider font-semibold block font-mono">Email</span>
                        <span className="text-xs font-bold font-mono group-hover:text-blue-500 transition-colors">
                          {email}
                        </span>
                      </div>
                    </div>
                    <Copy size={16} className="opacity-50 group-hover:opacity-100 transition-colors" />
                  </div>

                  {/* Phone Card */}
                  <div
                    onClick={() => handleCopy(phone, 'phone')}
                    className="p-4 rounded-2xl glass-card border border-blue-500/10 hover:border-blue-500/40 transition-all cursor-pointer flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-500 dark:text-cyan-400 shrink-0">
                        <Phone size={18} />
                      </div>
                      <div>
                        <span className="text-[10px] opacity-60 uppercase tracking-wider font-semibold block font-mono">Phone / Mobile</span>
                        <span className="text-xs font-bold font-mono group-hover:text-blue-500 transition-colors">
                          {phone}
                        </span>
                      </div>
                    </div>
                    <Copy size={16} className="opacity-50 group-hover:opacity-100 transition-colors" />
                  </div>
                </div>

                <div className="pt-2">
                  <span className="text-xs font-semibold block mb-3 opacity-80 font-mono">Connect on Socials:</span>
                  <div className="flex items-center gap-3">
                    {socialLinks.map((social) => (
                      <a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-2.5 px-3 rounded-xl glass-card border border-blue-500/10 flex items-center justify-center gap-2 text-xs font-medium hover:border-blue-500/40 transition-all"
                      >
                        <img src={social.img} alt={social.name} className="w-4 h-4 object-contain" />
                        <span>{social.name}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Interactive Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-7 font-sans"
            >
              <div className="glass-card rounded-3xl p-6 sm:p-8 border border-blue-500/20 space-y-6">
                <div className="space-y-1">
                  <h3 className="text-xl font-bold tracking-tight">Send a Direct Message</h3>
                  <p className="text-xs opacity-75">Fill out the form below and I will get back to you within 24 hours.</p>
                </div>

                {formSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-8 rounded-2xl bg-blue-500/10 border border-blue-500/30 text-center space-y-3"
                  >
                    <div className="w-12 h-12 rounded-full bg-blue-500/20 text-blue-500 dark:text-blue-400 flex items-center justify-center mx-auto">
                      <Sparkles size={24} />
                    </div>
                    <h4 className="text-base font-bold">Message Sent Successfully!</h4>
                    <p className="text-xs opacity-80">Thank you for reaching out. I'll get back to you shortly.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold">Your Name</label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. Sarah Jenkins"
                          className="w-full px-4 py-3 rounded-xl bg-slate-900/40 dark:bg-slate-950/80 border border-blue-500/20 text-xs placeholder:text-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold">Your Email</label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="e.g. sarah@company.com"
                          className="w-full px-4 py-3 rounded-xl bg-slate-900/40 dark:bg-slate-950/80 border border-blue-500/20 text-xs placeholder:text-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold">Message</label>
                      <textarea
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Tell me about your project, timeline, or engineering position..."
                        className="w-full px-4 py-3 rounded-xl bg-slate-900/40 dark:bg-slate-950/80 border border-blue-500/20 text-xs placeholder:text-slate-500 focus:outline-none focus:border-blue-500 transition-colors resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs shadow-lg shadow-blue-600/30 transition-all hover:scale-[1.01] font-mono"
                    >
                      <Send size={14} />
                      <span>Send Message</span>
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>

          {/* Minimalist SaaS Footer */}
          <footer className="pt-12 border-t border-blue-500/10 flex flex-col md:flex-row items-center justify-between gap-6 text-xs opacity-75 font-medium font-sans">
            <div className="flex items-center gap-3">
              <span className="font-bold tracking-wider font-mono text-blue-500 dark:text-blue-400">&lt;ERT /&gt;</span>
              <span>© {new Date().getFullYear()} Evan Roi Tabar. Built with React, Tailwind CSS & Vite.</span>
            </div>

            <div className="flex items-center gap-6 font-sans">
              <a href="#about" className="hover:text-blue-500 transition-colors">About</a>
              <a href="#skills" className="hover:text-blue-500 transition-colors">Skills</a>
              <a href="#experience" className="hover:text-blue-500 transition-colors">Experience</a>
              <a href="#work" className="hover:text-blue-500 transition-colors">Work</a>
              <a href="#contact" className="hover:text-blue-500 transition-colors">Contact</a>
            </div>
          </footer>
        </div>
      </section>
    </>
  );
}