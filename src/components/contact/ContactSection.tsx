import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, MapPin, Download, Send, ShieldCheck } from 'lucide-react';
import { personalProfile } from '../../data/profile';

const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-[#040711]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
            <Mail className="w-3.5 h-3.5" />
            <span>DIRECT CONNECT</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight">
            LET'S BUILD SOMETHING MEANINGFUL
          </h2>
          <p className="text-sm font-mono text-cyan-400">
            Open for QA/QC Executive, Food Safety Officer & Food Auditor Opportunities
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-5xl mx-auto">
          
          {/* Contact Details Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 p-8 rounded-2xl bg-gradient-to-br from-[#0a1024] to-[#060b18] border border-cyan-500/30 space-y-6 shadow-2xl shadow-cyan-950/40"
          >
            <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <ShieldCheck className="w-6 h-6" />
            </div>

            <div>
              <h3 className="text-xl font-bold text-white font-heading">{personalProfile.name}</h3>
              <p className="text-xs font-mono text-cyan-400 mt-1">Food Technology & Food Safety Specialist</p>
            </div>

            <div className="space-y-4 pt-4 border-t border-white/10 text-xs font-mono text-gray-300">
              <div className="flex items-start space-x-3">
                <Mail className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-[10px] text-gray-400">EMAIL ADDRESS</div>
                  <a href={`mailto:${personalProfile.email}`} className="text-sm text-white font-bold hover:text-cyan-400 transition-colors">
                    {personalProfile.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Linkedin className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-[10px] text-gray-400">LINKEDIN PROFILE</div>
                  <a href={personalProfile.linkedIn} target="_blank" rel="noopener noreferrer" className="text-sm text-white font-bold hover:text-cyan-400 transition-colors">
                    linkedin.com/in/prabhash7
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-[10px] text-gray-400">PRIMARY LOCATION</div>
                  <div className="text-sm text-white font-bold">{personalProfile.location}</div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-col gap-2">
              <a
                href={`mailto:${personalProfile.email}`}
                className="w-full py-3 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-black font-mono font-bold text-xs tracking-wider flex items-center justify-center space-x-2 transition-all"
              >
                <Send className="w-4 h-4" />
                <span>EMAIL ME DIRECTLY</span>
              </a>

              <a
                href={personalProfile.resumePath}
                download="Prabhash-Kumar-Resume.pdf"
                className="w-full py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-mono text-xs tracking-wider flex items-center justify-center space-x-2 transition-all"
              >
                <Download className="w-4 h-4 text-cyan-400" />
                <span>DOWNLOAD RESUME PDF</span>
              </a>
            </div>
          </motion.div>

          {/* Quick Direct Message Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7 p-8 rounded-2xl bg-[#0a1024] border border-cyan-500/20 space-y-6"
          >
            <div>
              <h3 className="text-xl font-bold text-white font-heading">SEND A DIRECT MESSAGE</h3>
              <p className="text-xs text-gray-400 font-mono mt-1">
                Initiate email client with pre-formatted inquiry
              </p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const form = e.target as HTMLFormElement;
                const subject = encodeURIComponent((form.elements.namedItem('subject') as HTMLInputElement).value || 'Professional Inquiry');
                const body = encodeURIComponent((form.elements.namedItem('message') as HTMLTextAreaElement).value || '');
                window.location.href = `mailto:${personalProfile.email}?subject=${subject}&body=${body}`;
              }}
              className="space-y-4 text-xs font-mono"
            >
              <div>
                <label className="block text-gray-300 mb-1">YOUR NAME / ORGANIZATION</label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="e.g. Quality Assurance Recruiter"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition-colors"
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-1">INQUIRY SUBJECT</label>
                <input
                  type="text"
                  name="subject"
                  required
                  placeholder="e.g. QA Executive Position Opportunity"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition-colors"
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-1">MESSAGE</label>
                <textarea
                  name="message"
                  rows={4}
                  required
                  placeholder="Write your message here..."
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black font-bold text-xs tracking-wider flex items-center justify-center space-x-2 transition-all shadow-lg shadow-cyan-500/20"
              >
                <Send className="w-4 h-4" />
                <span>LAUNCH MAIL CLIENT</span>
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;
