import { motion } from "framer-motion";
import { Code, ArrowRight } from "lucide-react";
import { SiLeetcode, SiGeeksforgeeks, SiCodechef } from "react-icons/si";

// Competitive programming profiles — links from resume where available;
// static platforms shown as such. No invented solve counts or ratings.
const profiles = [
  {
    platform: "LeetCode",
    username: "int32",
    url: "https://leetcode.com/u/int32/",
    icon: SiLeetcode,
    iconColor: "text-orange-500",
    blurb: "Active problem solver — DSA focus",
  },
  {
    platform: "GeeksforGeeks",
    username: "sarweshkhairnar",
    url: "https://www.geeksforgeeks.org/user/sarweshkhairnar/",
    icon: SiGeeksforgeeks,
    iconColor: "text-green-600",
    blurb: "Contributor — Java & Python focus",
  },
  {
    platform: "Code360",
    username: "int32",
    url: "https://www.naukri.com/code360/profile/int32",
    icon: Code,
    iconColor: "text-blue-600",
    blurb: "Regular practice — DSA growth",
  },
  {
    platform: "CodeChef",
    username: "sarwesh2003",
    url: "https://www.codechef.com/users/sarwesh2003",
    icon: SiCodechef,
    iconColor: "text-yellow-600",
    blurb: "Competitive contests participant",
  },
];

export default function CodingProfilesSection() {
  return (
    <section id="coding-profiles" className="py-24 lg:py-32 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 lg:mb-16"
        >
          <span className="font-mono text-xs uppercase tracking-[0.15em] text-navy mb-3 block">Competitive Edge</span>
          <h2 className="font-display font-bold text-foreground leading-[1.05] mb-2" style={{ fontSize: "clamp(2rem, 4.5vw, 3rem)" }}>
            <span className="text-navy">Coding</span>
            <br />
            <span className="text-charcoal">Profiles</span>
          </h2>
          <div className="w-20 h-[3px] bg-gold mx-auto mb-8" />
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Track my coding journey across different platforms
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-2">
          {profiles.map((profile, index) => (
            <motion.div
              key={profile.platform}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.08 }}
              whileHover={{ y: -4, scale: 1.01 }}
              className="relative overflow-hidden rounded-2xl bg-white border border-border p-6 transition-all duration-300 shadow-lg hover:shadow-2xl hover:border-gold/30"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-10 h-10 rounded-full bg-gray-50 border border-border flex items-center justify-center flex-shrink-0">
                  <profile.icon className={`${profile.iconColor} text-2xl`} />
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-display font-semibold text-navy text-lg lg:text-xl truncate">
                    {profile.platform}
                  </h3>
                  <p className="text-xs text-charcoal uppercase tracking-wider mb-2">
                    @{profile.username}
                  </p>
                </div>
              </div>

              <p className="text-sm text-muted-foreground mb-6">{profile.blurb}</p>

              {/* Link Button */}
              <div className="pt-4 border-t border-border">
                <a
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-navy/10 text-navy font-medium rounded-full border border-navy/20 hover:bg-navy hover:text-white transition-all duration-300"
                >
                  View Profile
                  <ArrowRight size={16} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
