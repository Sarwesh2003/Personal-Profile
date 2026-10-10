import { motion } from "framer-motion";
import { GraduationCap, Award, BookOpen, Calendar, MapPin } from "lucide-react";

export default function EducationSection() {
  return (
    <section id="education" className="py-24 lg:py-32 bg-light-gray">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 lg:mb-16"
        >
          <span className="font-mono text-xs uppercase tracking-[0.15em] text-gold mb-3 block">Academic Foundation</span>
          <h2 className="font-display font-bold text-foreground leading-[1.05] mb-2" style={{ fontSize: "clamp(2rem, 4.5vw, 3rem)" }}>
            <span className="text-navy">Education</span>
            <br />
            <span className="text-charcoal">Journey</span>
          </h2>
          <div className="w-20 h-[3px] bg-gold mx-auto mb-8" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            whileHover={{ y: -4 }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy via-[#1a2b4a] to-[#0f1b33] p-8 lg:p-10 text-white shadow-2xl border border-navy/20"
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-gold/10 rounded-full blur-2xl" />
            <div className="relative">
              <div className="flex items-start gap-4 mb-8">
                <div className="w-14 h-14 bg-gold/15 rounded-2xl flex items-center justify-center border border-gold/30">
                  <GraduationCap className="text-gold" size={28} />
                </div>
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-widest text-gold/90 block mb-1">B.Tech · AI & Data Science</span>
                  <h3 className="font-display font-bold text-xl lg:text-2xl">Bachelor of Technology</h3>
                  <p className="text-blue-200 text-sm">Vishwakarma Institute of Technology, Savitribai Phule Pune University</p>
                </div>
              </div>
              <div className="space-y-4 mb-8">
                <div className="flex items-center justify-between py-3 border-b border-white/10">
                  <span className="font-mono text-xs uppercase tracking-wider text-blue-200 flex items-center gap-2"><BookOpen size={14} /> CGPA</span>
                  <span className="font-display font-bold text-gold text-xl">9.14 / 10</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-white/10">
                  <span className="font-mono text-xs uppercase tracking-wider text-blue-200 flex items-center gap-2"><Calendar size={14} /> Duration</span>
                  <span className="font-semibold">Dec 2021 – May 2024</span>
                </div>
                <div className="flex items-center justify-between py-3">
                  <span className="font-mono text-xs uppercase tracking-wider text-blue-200 flex items-center gap-2"><MapPin size={14} /> Location</span>
                  <span className="font-semibold">Pune, Maharashtra, India</span>
                </div>
              </div>
              <div className="rounded-xl bg-white/5 border border-white/10 p-4">
                <p className="text-sm text-blue-100">
                  <strong className="text-gold">Coursework:</strong> Data Structures & Algorithms, Object-Oriented Programming, Operating Systems, Database Management Systems, Computer Networks, Machine Learning
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            whileHover={{ y: -4 }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-charcoal via-[#1c1f26] to-[#101216] p-8 lg:p-10 text-white shadow-2xl border border-white/10"
          >
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-gold/10 rounded-full blur-2xl" />
            <div className="relative">
              <div className="flex items-start gap-4 mb-8">
                <div className="w-14 h-14 bg-gold/15 rounded-2xl flex items-center justify-center border border-gold/30">
                  <Award className="text-gold" size={28} />
                </div>
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-widest text-gold/90 block mb-1">Diploma</span>
                  <h3 className="font-display font-bold text-xl lg:text-2xl">Diploma in Computer Technology</h3>
                  <p className="text-gray-300 text-sm">K. K. Wagh Polytechnic</p>
                </div>
              </div>
              <div className="space-y-4 mb-8">
                <div className="flex items-center justify-between py-3 border-b border-white/10">
                  <span className="font-mono text-xs uppercase tracking-wider text-gray-300">Percentage</span>
                  <span className="font-display font-bold text-gold text-xl">95.37%</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-white/10">
                  <span className="font-mono text-xs uppercase tracking-wider text-gray-300 flex items-center gap-2"><Calendar size={14} /> Duration</span>
                  <span className="font-semibold">Jun 2018 – Aug 2021</span>
                </div>
                <div className="flex items-center justify-between py-3">
                  <span className="font-mono text-xs uppercase tracking-wider text-gray-300 flex items-center gap-2"><MapPin size={14} /> Location</span>
                  <span className="font-semibold">Nashik, Maharashtra, India</span>
                </div>
              </div>
              <div className="rounded-xl bg-white/5 border border-white/10 p-4">
                <p className="text-sm text-gray-200">
                  <strong className="text-gold">Coursework:</strong> Data Structures, Software Development, Computer Networks, Mobile Development
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}