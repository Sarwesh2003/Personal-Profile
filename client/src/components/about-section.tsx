import { motion } from "framer-motion";
import { Lightbulb, Trophy, MapPin, GraduationCap, Briefcase, Medal, FileText, Check } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 lg:mb-16"
        >
          <span className="font-mono text-xs uppercase tracking-[0.15em] text-gold mb-3 block">Who I Am</span>
          <h2 className="font-display font-bold text-foreground leading-[1.05] mb-2" style={{ fontSize: "clamp(2rem, 4.5vw, 3rem)" }}>
            <span className="text-navy">About</span>
            <br />
            <span className="text-charcoal">Me</span>
          </h2>
          <div className="w-20 h-[3px] bg-gold mx-auto mb-8" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left: Editorial narrative */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="space-y-8"
          >
            <div className="space-y-6">
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-xl lg:text-2xl text-foreground leading-relaxed font-medium"
              >
                <span className="font-display text-3xl lg:text-4xl font-bold text-navy float-left mr-4 leading-none py-1">
                  I
                </span>
                &rsquo;m a passionate software engineer who leads teams to victory on the world&rsquo;s biggest stages. From winning the UNESCO India-Africa International Hackathon representing India against 22 countries, to becoming Best Outgoing Student of VIT, Pune, I combine technical excellence with visionary leadership to build a better tomorrow.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-charcoal leading-relaxed"
              >
                Currently a <span className="font-semibold text-navy">Software Engineer I at JPMorgan Chase & Co.</span>, I build a low-latency FX settlement platform — Java, Spring Boot, Kafka and GemFire on Kubernetes — moving 1.1M+ trades a day at sub-100 ms. From winning the Smart India Hackathon to publishing 3 Scopus-indexed research papers, my drive is consistent: <span className="text-gold font-semibold">innovation for social impact</span>.
              </motion.p>
            </div>

            {/* Core Values */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {[
                { icon: Lightbulb, title: "Innovative Solutions", desc: "Creating impactful applications that serve millions of users worldwide" },
                { icon: Trophy, title: "Proven Leadership", desc: "Leading teams to victory in prestigious international competitions" },
                { icon: Check, title: "Execution Focus", desc: "Shipping production-grade code with test-driven discipline" },
                { icon: Briefcase, title: "Enterprise Scale", desc: "Building systems that handle financial transactions at JPMorgan scale" },
              ].map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + idx * 0.08 }}
                  whileHover={{ y: -3, x: 4 }}
                  className="bg-light-gray rounded-xl p-5 border border-gold/20 hover:border-gold/40 hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-gold/10 rounded-lg flex items-center justify-center">
                      <item.icon className="text-gold text-xl" />
                    </div>
                    <h4 className="font-semibold text-navy">{item.title}</h4>
                  </div>
                  <p className="text-charcoal text-sm">{item.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: Quick Facts + Badges */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="bg-card rounded-2xl border border-border p-6 lg:p-8 space-y-6"
          >
            <h4 className="font-display font-semibold text-navy mb-6">Quick Facts</h4>

            <div className="space-y-4">
              {[
                { icon: MapPin, label: "Location", value: "Mumbai, Maharashtra, India" },
                { icon: GraduationCap, label: "Education", value: "B.Tech AI & Data Science (CGPA: 9.14)" },
                { icon: Briefcase, label: "Current Role", value: "Software Engineer-I at JPMorgan Chase" },
                { icon: Medal, label: "Highest Honor", value: "Gold Medal from Vice President of India" },
                { icon: FileText, label: "Publications", value: "3 Scopus-indexed Research Papers" },
                { icon: Trophy, label: "Major Wins", value: "SIH'22 National Winner · UNESCO Hackathon Winner" },
              ].map((fact, idx) => (
                <motion.div
                  key={fact.label}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.1 + idx * 0.06 }}
                  className="flex items-center gap-4 p-4 rounded-lg bg-white/50 border border-border hover:border-gold/30 hover:bg-gold/5 transition-all duration-300"
                >
                  <div className="w-10 h-10 bg-gold/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <fact.icon className="text-gold text-lg" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-gold mb-1">{fact.label}</p>
                    <p className="font-medium text-charcoal text-sm">{fact.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Badge row */}
            <div className="pt-4 border-t border-border">
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="font-mono text-[11px] uppercase tracking-widest text-gold mb-3"
              >
                Recognitions
              </motion.p>
              <div className="flex flex-wrap gap-2">
                {[
                  "SIH Winner",
                  "UNESCO Winner",
                  "Gold Medal",
                  "3 Papers",
                  "JPMorgan"
                ].map((badge, idx) => (
                  <motion.span
                    key={badge}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: 0.5 + idx * 0.05 }}
                    className="inline-flex items-center px-3 py-1.5 bg-gold/10 text-gold text-xs font-medium rounded-full border border-gold/30"
                  >
                    {badge}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}