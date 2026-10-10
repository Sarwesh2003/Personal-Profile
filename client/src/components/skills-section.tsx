import { motion } from "framer-motion";
import {
  Code,
  Server,
  Cloud,
  Database,
  Activity,
  Brain,
  Bot,
  LayoutTemplate,
} from "lucide-react";

// Skill groups taken directly from the resume — no invented levels or percentages.
const skillGroups = [
  {
    title: "Programming",
    icon: Code,
    skills: ["Java", "Python", "C++", "SQL", "Bash"],
  },
  {
    title: "Backend & APIs",
    icon: Server,
    skills: [
      "Spring Boot",
      "Spring",
      "Spring MVC",
      "REST APIs",
      "Microservices",
      "Event-Driven Architecture",
      "Kafka",
      "MQ",
      "GemFire (distributed cache)",
    ],
  },
  {
    title: "Cloud & DevOps",
    icon: Cloud,
    skills: ["Kubernetes", "Docker", "CI/CD", "Jenkins", "Git", "BitBucket"],
  },
  {
    title: "Databases & Testing",
    icon: Database,
    skills: ["Oracle Database", "SQL", "MySQL", "Firebase", "JUnit", "Pytest"],
  },
  {
    title: "Observability",
    icon: Activity,
    skills: ["Grafana", "Dynatrace", "Splunk", "OEM (Oracle DB observability)"],
  },
  {
    title: "Engineering",
    icon: Brain,
    skills: [
      "Data Structures and Algorithms",
      "Object-Oriented Design",
      "System Design",
      "Distributed Systems",
      "Scalability",
      "Reliability",
      "Performance Optimization",
      "Agile/Scrum",
    ],
  },
  {
    title: "AI-Assisted Development",
    icon: Bot,
    skills: ["AI Agents", "Copilot", "MCP Skills", "Claude Code"],
  },
  {
    title: "Frontend (Beginner)",
    icon: LayoutTemplate,
    skills: ["React.js", "JavaScript", "HTML5", "CSS3"],
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="py-24 lg:py-32 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 lg:mb-16"
        >
          <span className="font-mono text-xs uppercase tracking-[0.15em] text-gold mb-3 block">
            Technical Arsenal
          </span>
          <h2
            className="font-display font-bold text-navy leading-[1.05] mb-2"
            style={{ fontSize: "clamp(2rem, 4.5vw, 3rem)" }}
          >
            <span className="text-navy">Technical</span>
            <br />
            <span className="text-charcoal">Skills & Expertise</span>
          </h2>
          <div className="w-20 h-[3px] bg-gold mx-auto mb-8" />
          <p className="text-charcoal max-w-2xl mx-auto text-lg">
            The programming tools and platforms I use to build low-latency,
            high-throughput systems
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillGroups.map((group, index) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
              whileHover={{ y: -4 }}
              className="bg-light-gray rounded-2xl p-6 lg:p-7 border border-gold/20 hover:border-gold/40 hover:shadow-lg transition-all duration-300"
            >
              <h3 className="font-display font-semibold text-navy mb-5 flex items-center gap-2">
                <group.icon className="text-gold" size={22} />
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center px-3 py-1.5 bg-white text-charcoal text-sm font-medium rounded-full border border-border hover:border-gold/40 hover:text-navy transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
