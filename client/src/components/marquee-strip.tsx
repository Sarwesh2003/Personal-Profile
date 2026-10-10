"use client";

import { motion } from "framer-motion";

export default function MarqueeStrip() {
  const content =
    "UNESCO Hackathon Winner · Best Outgoing Student· 3 Research Papers · 2 Copyrights · Smart India Hackathon Winner · JPMorgan Chase & Co. ";

  return (
    <section className="pt-4 pb-6 overflow-hidden">
      <motion.div
        className="flex items-center gap-8 text-sm font-mono text-muted-foreground animate-marquee w-max"
        style={{ willChange: "transform" }}
      >
        {content}
      </motion.div>
    </section>
  );
}