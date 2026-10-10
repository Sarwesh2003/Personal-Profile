import { motion } from "framer-motion";
import { StatCounter } from "@/components/stat-counter";
import { Smartphone, Leaf, Shield, Users, Percent, TrendingUp, Trophy, Copyright } from "lucide-react";
import { FaGithub, FaFirefox } from "react-icons/fa";

export default function ProjectsSection() {
  const projects = [
    {
      title: "DISHA",
      subtitle: "Facility Locator for Disabled",
      description:
        "End-to-end Android facility-locator app built with Java, Python, Firebase and Maps APIs for 20M+ potential users. Led the team to win the Smart India Hackathon 2022 national finale.",
      icon: Smartphone,
      iconBg: "bg-navy",
      metricValue: 20,
      metricSuffix: "M+",
      metricDecimals: 0,
      metricLabel: "Potential Users",
      metricIcon: Users,
      technologies: ["Java (Android)", "Python", "Firebase", "Maps APIs"],
      techColor: "bg-navy",
      achievement: "SIH'22 Winner",
      achievementIcon: Trophy,
      link: "https://github.com/Sarwesh2003",
      linkIcon: FaGithub,
    },
    {
      title: "eTaka",
      subtitle: "Soil Fertility Predictor",
      description:
        "Python and Flask ML app predicting soil nutrients (up to 97.5% accuracy) and recommending crops (up to 96.5%), with REST-based components feeding predictions into an Android app.",
      icon: Leaf,
      iconBg: "bg-green-600",
      metricValue: 97.5,
      metricSuffix: "%",
      metricDecimals: 1,
      metricLabel: "Nutrient Accuracy",
      metricIcon: Percent,
      technologies: ["Python", "Flask", "Java (Android)", "Machine Learning"],
      techColor: "bg-green-600",
      achievement: "96.5% Crop Recommendation",
      achievementIcon: Copyright,
      link: "https://github.com/Sarwesh2003",
      linkIcon: FaGithub,
    },
    {
      title: "Phish-Shield",
      subtitle: "Cybersecurity Solution",
      description:
        "Mobile/web phishing detection solution that blocked 95% of simulated phishing attempts in testing. Built and deployed a browser extension with an ML classifier (87% accuracy), published to Mozilla Add-ons.",
      icon: Shield,
      iconBg: "bg-red-600",
      metricValue: 95,
      metricSuffix: "%",
      metricDecimals: 0,
      metricLabel: "Blocked in Simulated Tests",
      metricIcon: TrendingUp,
      technologies: ["Python", "Flask", "Machine Learning", "Web Scraping"],
      techColor: "bg-red-600",
      achievement: "Published on Mozilla Add-ons",
      achievementIcon: FaFirefox,
      link: "https://github.com/Sarwesh2003",
      linkIcon: FaGithub,
    },
  ];

  return (
    <section id="projects" className="py-24 lg:py-32 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 lg:mb-16"
        >
          <span className="font-mono text-xs uppercase tracking-[0.15em] text-navy mb-3 block">Built Solutions</span>
          <h2 className="font-display font-bold leading-[1.05] mb-2" style={{ fontSize: "clamp(2rem, 4.5vw, 3rem)" }}>
            <span className="text-navy">Featured</span>
            <br />
            <span className="text-charcoal">Projects</span>
          </h2>
          <div className="w-20 h-[3px] bg-gold mx-auto mb-8" />
          <p className="text-muted-foreground max-w-3xl mx-auto text-lg">
            Solutions that make a difference — from serving millions of users to advancing agricultural technology
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              whileHover={{ y: -6, scale: 1.01 }}
              className="relative overflow-hidden rounded-2xl bg-white border border-border p-6 transition-all duration-300 shadow-lg hover:shadow-2xl hover:border-gold/30 flex flex-col"
            >
              <div className="flex items-start gap-4 mb-5">
                <div className={`w-11 h-11 ${project.iconBg} rounded-xl flex items-center justify-center flex-shrink-0`}>
                  <project.icon className="text-white" size={22} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-display font-semibold text-navy text-lg lg:text-xl truncate">
                    {project.title}
                  </h3>
                  <p className="text-xs text-charcoal uppercase tracking-wider">
                    {project.subtitle}
                  </p>
                </div>
              </div>

              {/* Main stat */}
              <div className="flex items-center gap-3 mb-4">
                <project.metricIcon className="text-gold" size={26} />
                <div>
                  <StatCounter
                    end={project.metricValue}
                    suffix={project.metricSuffix}
                    decimals={project.metricDecimals}
                    className="font-display text-2xl font-bold text-navy"
                  />
                  <p className="font-mono text-[11px] text-muted-foreground uppercase tracking-wider mt-1">
                    {project.metricLabel}
                  </p>
                </div>
              </div>

              <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className={`px-3 py-1.5 ${project.techColor} text-white text-xs rounded-full font-medium`}
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-auto pt-4 border-t border-border flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <project.achievementIcon className="text-gold" size={16} />
                  <span className="font-medium text-navy text-sm">{project.achievement}</span>
                </div>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} on GitHub`}
                  className="flex items-center gap-2 text-gold hover:text-yellow-600 transition-colors text-sm font-medium"
                >
                  <project.linkIcon size={16} />
                  <span>View</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
