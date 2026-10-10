import { motion } from "framer-motion";
import { Medal, Globe, Trophy, GraduationCap, FileText, Code } from "lucide-react";

const achievements = [
  {
    title: "Gold Medal",
    subtitle: "Vice President & Education Minister of India",
    description: "Led development of the winning solution at the UNESCO India-Africa Hackathon, representing India among participants from 22 countries",
    icon: Medal,
    accent: "from-gold to-yellow-500",
    featured: true,
  },
  {
    title: "Smart India Hackathon 2022",
    subtitle: "National Winner",
    description: "Led the team to win the national finale — selected from 58+ teams nationwide, won the 7-team finale with DISHA",
    icon: Trophy,
    accent: "from-emerald-500 to-emerald-700",
    featured: false,
  },
  {
    title: "Best Outgoing Student",
    subtitle: "Among 200+ peers",
    description: "Named Best Outgoing Student for academic and leadership excellence",
    icon: GraduationCap,
    accent: "from-indigo-500 to-indigo-700",
    featured: false,
  },
  {
    title: "Research & Copyrights",
    subtitle: "3 Scopus Papers · 2 Copyrights",
    description: "Published 3 research papers in Scopus-indexed journals and received 2 copyrights for project innovations",
    icon: FileText,
    accent: "from-teal-500 to-teal-700",
    featured: false,
  },
  {
    title: "Force for Good",
    subtitle: "JPMorgan Chase & Co.",
    description: "Selected for the Force for Good program from top talent across the Mumbai Tech Center",
    icon: Globe,
    accent: "from-purple-500 to-purple-700",
    featured: false,
  },
  {
    title: "Code for Good",
    subtitle: "JPMorgan Chase & Co.",
    description: "Selected for Code for Good from a national pool of applicants across Indian colleges",
    icon: Code,
    accent: "from-orange-500 to-orange-700",
    featured: false,
  }
];

export default function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="py-24 lg:py-32 bg-background"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16 lg:mb-20"
        >
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-gold mb-3 block">
            Recognitions
          </span>
          <h2 className="font-display font-bold text-foreground leading-[1.05] mb-4" style={{ fontSize: "clamp(2rem, 4.5vw, 3rem)" }}>
            Achievements &
            <br />
            Recognition
          </h2>
          <div className="w-24 h-[3px] bg-gold mx-auto mb-6" />
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Honored globally for innovation, leadership, and technical excellence
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Featured Hero Card — Gold Medal */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-2 lg:row-span-2 relative overflow-hidden rounded-3xl"
            style={{ aspectRatio: "16/9" }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-gold via-yellow-500 to-amber-600" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(255,255,255,0.15),transparent_60%)]" />
            <div className="relative z-10 p-8 lg:p-12 flex flex-col justify-between h-full">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-white/90 mb-3 block">
                  Highest Honor
                </span>
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="flex items-center gap-3 mb-4"
                >
                  <motion.span
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                    className="text-3xl"
                  >
                    🏅
                  </motion.span>
                  <h3 className="font-display font-bold text-white text-2xl lg:text-3xl leading-tight">
                    Gold Medal
                  </h3>
                </motion.div>
                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="text-white/90 text-base lg:text-lg max-w-xl"
                >
                  Awarded by the <span className="font-semibold">Vice President & Education Minister of India</span> for leading the winning solution at the UNESCO India-Africa Hackathon.
                </motion.p>
              </div>

              {/* Decorative elements */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="flex items-center gap-6 pt-6 border-t border-white/20"
              >
                <div className="flex flex-col items-start">
                  <p className="font-display font-bold text-white text-2xl lg:text-3xl">22</p>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-white/70">Countries Represented</p>
                </div>
                <div className="flex flex-col items-start">
                  <p className="font-display font-bold text-white text-2xl lg:text-3xl">1</p>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-white/70">India&rsquo;s Winning Team Lead</p>
                </div>
              </motion.div>
            </div>

            {/* Floating badge */}
            <motion.div
              animate={{ y: [0, -8, 0], rotate: [0, 2, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-6 right-6 -translate-y-1/2 -translate-x-1/2 w-20 h-20 rounded-full bg-white/15 flex items-center justify-center backdrop-blur-sm border border-white/20"
            >
              <span className="font-display font-bold text-white text-lg">1<sup className="text-xs">st</sup></span>
            </motion.div>
          </motion.div>

          {/* Grid cards */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-1 grid grid-cols-1 gap-6"
            style={{ gridAutoRows: "minmax(180px, auto)" }}
          >
            {achievements
              .filter(a => !a.featured)
              .map((achievement, index) => (
                <motion.div
                  key={achievement.title}
                  initial={{ opacity: 0, y: 20, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 + index * 0.08 }}
                  whileHover={{ y: -6, scale: 1.01 }}
                  className="relative overflow-hidden rounded-2xl bg-card border border-border p-6 flex flex-col justify-between hover:shadow-xl hover:border-gold/30 transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-4">
                    <motion.div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br ${achievement.accent}`}
                      whileHover={{ scale: 1.1, rotate: 6 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    >
                      <achievement.icon className="text-white" size={22} />
                    </motion.div>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground self-start">
                      Award
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-foreground mb-1 text-base lg:text-lg">
                      {achievement.title}
                    </h3>
                    <p className="text-gold font-medium text-sm mb-3">{achievement.subtitle}</p>
                    <p className="text-muted-foreground text-sm leading-relaxed flex-1">
                      {achievement.description}
                    </p>
                  </div>
                </motion.div>
              ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
