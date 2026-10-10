import { motion } from "framer-motion";
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-charcoal text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row md:items-center md:justify-between gap-8"
        >
          <div className="flex items-center gap-4">
            <button
              onClick={scrollToTop}
              aria-label="Back to top"
              className="w-12 h-12 rounded-full bg-gold flex items-center justify-center hover:scale-105 transition-transform"
            >
              <span className="font-display font-bold text-white">SK</span>
            </button>
            <div>
              <h3 className="font-display font-bold text-xl">Sarwesh Khairnar</h3>
              <p className="text-white/60 text-sm">Building innovative solutions for a better tomorrow</p>
            </div>
          </div>

          <div className="flex items-center gap-5">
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
                className="text-white/70 hover:text-gold hover:-translate-y-1 transition-all text-xl"
              >
                <Icon />
              </a>
            ))}
          </div>
        </motion.div>

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/50 text-sm">
            © {new Date().getFullYear()} Sarwesh Khairnar. All rights reserved.
          </p>
          <p className="font-mono text-[11px] uppercase tracking-widest text-white/40">
            Designed & built with care
          </p>
        </div>
      </div>
    </footer>
  );
}