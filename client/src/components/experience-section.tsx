import { motion } from "framer-motion";
import { Briefcase, Code, CheckCircle } from "lucide-react";

export default function ExperienceSection() {
  const experiences = [
    {
      key: "jpm-se-mumbai",
      company: "JPMorgan Chase & Co.",
      location: "Mumbai, India",
      icon: Briefcase,
      bgColor: "from-gold to-amber-600",
      positions: [
        {
          title: "Software Engineer I",
          period: "Jan 2024 - Present",
          achievements: [
            "Build a low-latency, high-throughput FX settlement platform (Java, Spring Boot, Kafka): 1.1M+ trades/day at sub-100 ms",
            "Maintain 10+ Spring Boot microservices on Kubernetes; settlement speed up 15%, production incidents down 20%",
            "Run microservices across distributed systems, with GemFire as the distributed cache in the settlement engine",
            "Own a business-critical microservice: production support and incident root-cause analysis with global teams to meet SLAs",
            "Monitor and debug production with Grafana, Dynatrace, Splunk, Kubernetes logs and OEM for database observability",
            "Led aggregator schema migration to a dedicated server for modularity and scalability; expected throughput up 25-30%",
            "Built a database optimization utility that decompresses large data blobs, freeing 100+ GB and cutting storage 35%",
            "Automated global reporting and built real-time settlement lifecycle visualization for 700K+ daily trades, cutting manual effort",
            "Build, test and ship services daily with Docker, Jenkins CI/CD, Oracle SQL and JUnit",
            "Apply AI agents, Copilot and Claude Code to coding, testing, debugging, settlement investigation and root-cause analysis",
            "Use AI agents for critical code analysis and working-solution design, improving team efficiency",
          ],
        },
      ],
    },
    {
      key: "jpm-intern-bengaluru",
      company: "JPMorgan Chase & Co.",
      location: "Bengaluru, India",
      subtitle: "Internal Cloud Platforms",
      icon: Code,
      bgColor: "from-charcoal to-navy",
      positions: [
        {
          title: "Software Engineering Intern",
          period: "Jun 2023 - Jul 2023",
          achievements: [
            "Built a Java Spring Boot REST API with the System of Records (SoR) team to archive data, optimize queries and address duplicate records: retrieval 10% faster, storage 15% lower",
            "Wrote Pytest unit tests for a widely used automation script, ensuring its reliability and accuracy",
            "Presented the engineered solution to key stakeholders and managing directors",
          ],
        },
      ],
    },
  ];

  return (
    <section id="experience" className="py-24 lg:py-32 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 lg:mb-16"
        >
          <span className="font-mono text-xs uppercase tracking-[0.15em] text-gold mb-3 block">Professional Journey</span>
          <h2 className="font-display font-bold text-foreground leading-[1.05] mb-2" style={{ fontSize: "clamp(2rem, 4.5vw, 3rem)" }}>
            <span className="italic">Professional</span>
            <br />
            <span className="italic">Experience</span>
          </h2>
          <div className="w-20 h-[3px] bg-gold mx-auto mb-8" />
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            Building low-latency settlement systems that move over a million trades a day
          </p>
        </motion.div>

        <div className="space-y-8 lg:space-y-10">
          {experiences.map((exp, expIndex) => (
            <motion.div
              key={exp.key}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: expIndex * 0.1 }}
              whileHover={{ y: -4 }}
              className="relative group"
            >
              {/* Left: Timeline marker + info */}
              <div className="hidden lg:flex lg:w-48 lg:mr-8 lg:pr-8 items-start justify-end">
                <div className="relative">
                  {/* Timeline dot */}
                  <div className="absolute top-2 right-[-4px] w-3 h-3 bg-gold rounded-full border-4 border-background z-10" />
                  {/* Vertical line */}
                  {expIndex < experiences.length - 1 && (
                    <div className="absolute top-10 right-0 bottom-0 w-0.5 bg-gold/30" />
                  )}
                </div>
                <div className="text-right pr-4">
                  <p className="font-mono text-xs uppercase tracking-widest text-gold mb-1">
                    {exp.positions[0]?.period}
                  </p>
                  <p className="text-muted-foreground text-sm">{exp.location}</p>
                </div>
              </div>

              {/* Right: Card */}
              <div className="lg:ml-56">
                <div className="bg-card border border-border rounded-2xl p-6 lg:p-8 shadow-lg transition-all duration-300 hover:shadow-2xl hover:border-gold/30">
                  {/* Company header */}
                  <div className="flex items-start gap-4 mb-5">
                    <div className={`w-11 h-11 bg-gradient-to-br ${exp.bgColor} rounded-xl flex items-center justify-center flex-shrink-0`}>
                      <exp.icon className="text-white" size={22} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-display font-semibold text-foreground text-lg lg:text-xl">
                        {exp.company}
                      </h3>
                      {exp.subtitle && (
                        <p className="text-gold text-sm uppercase tracking-wider mt-1">
                          {exp.subtitle}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Positions */}
                  <div className="space-y-4">
                    {exp.positions.map((pos, posIndex) => (
                      <motion.div
                        key={posIndex}
                        initial={{ opacity: 0, x: -12 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 + posIndex * 0.08 }}
                        className={posIndex > 0 ? "pt-4 border-t border-border" : ""}
                      >
                        {posIndex > 0 && (
                          <motion.div
                            initial={{ opacity: 0, y: -8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3 }}
                            className="flex items-center gap-2 text-gold text-xs uppercase tracking-widest mb-3"
                          >
                            <span className="flex items-center gap-1">
                              <span className="w-4 h-0.5 bg-gold" />
                              Promoted to
                            </span>
                          </motion.div>
                        )}
                        <div className="flex items-start justify-between gap-4 mb-3">
                          <div>
                            <h4 className="font-semibold text-foreground">{pos.title}</h4>
                            <p className="text-muted-foreground text-sm mt-1">{pos.period}</p>
                          </div>
                        </div>
                        <div className="space-y-2">
                          {pos.achievements.map((achievement, achIdx) => (
                            <div
                              key={achIdx}
                              className="flex items-start gap-3 text-sm text-muted-foreground"
                            >
                              <CheckCircle className="text-green-500 mt-1 flex-shrink-0" size={14} />
                              <span>{achievement}</span>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
