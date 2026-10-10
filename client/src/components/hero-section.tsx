import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, ArrowRight, Mail } from "lucide-react";
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";
import professionalPhoto from "@assets/jpmc_pic.jpg";
import { StatCounter } from "@/components/stat-counter";

const roles = [
  "Software Engineer @ JPMorgan",
  "UNESCO Hackathon Winner",
  "Builder of Impact",
];

const stats = [
  { value: 1.1, suffix: "M+", label: "Trades Settled Daily", decimals: 1 },
  { value: 9.14, suffix: "", label: "CGPA", decimals: 2 },
  { value: 3, suffix: "", label: "Research Papers", decimals: 0 },
];

export default function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const roleRef = useRef(0);

  useEffect(() => {
    const interval = setInterval(() => {
      roleRef.current = (roleRef.current + 1) % roles.length;
      setRoleIndex(roleRef.current);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center relative overflow-hidden bg-background pt-24 pb-16"
    >
      {/* Gradient mesh + grain backdrop */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 -left-32 w-[36rem] h-[36rem] bg-gold/15 rounded-full blur-3xl" />
        <div className="absolute top-1/3 -right-40 w-[42rem] h-[42rem] bg-navy/10 rounded-full blur-3xl" />
        <motion.div
          className="absolute top-1/4 left-1/3 w-64 h-64 bg-gold/10 rounded-full blur-3xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
      <div className="grain absolute inset-0 pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* LEFT — editorial intro */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="font-mono text-xs sm:text-sm uppercase tracking-[0.2em] text-muted-foreground mb-5"
            >
              Mumbai · Software Engineer @ JPMorgan Chase
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display text-balance font-bold text-foreground leading-[1.02] mb-4"
              style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)" }}
            >
              Sarwesh
              <br />
              Khairnar
            </motion.h1>

            <div className="w-20 h-[3px] bg-gold rounded-full mb-5" />

            {/* Rotating role — typewriter feel */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="min-h-[2.5rem] mb-3"
            >
              <span
                key={roleIndex}
                className="animate-card-lift inline-block text-lg sm:text-xl font-medium text-navy dark:text-gold"
              >
                {roles[roleIndex]}
                <span className="animate-caret ml-1 text-gold">|</span>
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-base sm:text-lg text-muted-foreground max-w-xl mb-8"
            >
              UNESCO Hackathon Winner · Smart India Hackathon Champion ·
              building technology that serves millions.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 mb-8"
            >
              <button
                onClick={() => scrollToSection("contact")}
                className="group inline-flex items-center justify-center gap-2 bg-gold hover:bg-yellow-500 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-[1.03] shadow-lg shadow-gold/25"
              >
                <Mail size={18} />
                Get In Touch
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>
              <button
                onClick={() => scrollToSection("projects")}
                className="inline-flex items-center justify-center border-2 border-navy/20 dark:border-white/20 text-foreground hover:border-gold hover:text-gold px-8 py-3 rounded-full font-semibold transition-all duration-300"
              >
                View My Work
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="flex items-center gap-5 mb-10"
            >
              {[
                { href: "https://linkedin.com/in/sarweshkhairnar", Icon: FaLinkedin, label: "LinkedIn" },
                { href: "https://github.com/Sarwesh2003", Icon: FaGithub, label: "GitHub" },
                { href: "mailto:sarweshkhairnar@gmail.com", Icon: FaEnvelope, label: "Email" },
              ].map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="text-muted-foreground hover:text-gold transition-all duration-300 hover:-translate-y-1 text-xl"
                >
                  <Icon />
                </a>
              ))}
            </motion.div>

            {/* Animated stats strip + #1 badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-border pt-6"
            >
              {/* #1 Best Outgoing Student — static badge */}
              <div className="sm:col-span-1">
                <div className="font-display text-2xl sm:text-3xl font-bold text-navy dark:text-white">
                  #1
                </div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground mt-1">
                  Best Outgoing Student
                </p>
              </div>

              {/* Animated counters */}
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="font-display text-2xl sm:text-3xl font-bold text-navy dark:text-white">
                    <StatCounter
                      end={s.value}
                      suffix={s.suffix}
                      decimals={s.decimals}
                    />
                  </div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground mt-1">
                    {s.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* RIGHT — portrait card with badge stamps */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25 }}
            className="relative mx-auto w-full max-w-sm lg:max-w-md"
          >
            <motion.div
              whileHover={{ rotate: 0, scale: 1.015 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="relative rounded-3xl overflow-hidden shadow-2xl ring-1 ring-navy/10 rotate-2 bg-card"
            >
              <img
                src={professionalPhoto}
                alt="Sarwesh Khairnar - Professional Photo"
                className="w-full aspect-[4/5] object-cover object-top"
              />
              <div className="absolute inset-0 ring-4 ring-inset ring-gold/30 rounded-3xl pointer-events-none" />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-charcoal/80 to-transparent p-5 pt-12">
                <p className="font-mono text-[11px] uppercase tracking-widest text-gold">
                  Developer by passion & profession
                </p>
                <p className="font-display text-lg text-white font-semibold">
                  Innovating for social impact
                </p>
              </div>
            </motion.div>

            {/* Badge stamp — top right */}
            <motion.div
              initial={{ opacity: 0, scale: 0.6, rotate: -12 }}
              animate={{ opacity: 1, scale: 1, rotate: 6 }}
              transition={{ duration: 0.6, delay: 0.8, type: "spring" }}
              className="absolute -top-5 -right-3 sm:-right-6 bg-charcoal text-white rounded-2xl px-4 py-3 shadow-xl border border-gold/40"
            >
              <p className="font-mono text-[10px] uppercase tracking-widest text-gold">
                SIH &rsquo;22
              </p>
              <p className="font-display font-bold text-sm leading-tight">
                National
                <br />
                Winner
              </p>
            </motion.div>

            {/* Badge stamp — top left (symmetric with top-right badge, clear of bottom caption) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.6, rotate: 12 }}
              animate={{ opacity: 1, scale: 1, rotate: -6 }}
              transition={{ duration: 0.6, delay: 1, type: "spring" }}
              className="absolute -top-5 -left-3 sm:-left-6 bg-gold text-white rounded-2xl px-4 py-3 shadow-xl"
            >
              <p className="font-mono text-[10px] uppercase tracking-widest text-white/90">
                Honoured by
              </p>
              <p className="font-display font-bold text-sm leading-tight">
                Vice President
                <br />
                of India
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={28} className="text-muted-foreground" />
        </motion.div>
      </motion.div>
    </section>
  );
}