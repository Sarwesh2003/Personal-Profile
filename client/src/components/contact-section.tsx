import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, Download, Twitter, Instagram } from "lucide-react";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import resumePdf from "@assets/Sarwes-Khairnar-Resume.pdf";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";

const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  message: z.string().min(10, "Message must be at least 10 characters")
});

type ContactFormData = z.infer<typeof contactFormSchema>;

export default function ContactSection() {
  const { toast } = useToast();

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: ""
    }
  });

  const onSubmit = (data: ContactFormData) => {
    const emailSubject = encodeURIComponent(data.subject);
    const emailBody = encodeURIComponent(
      `Hi Sarwesh,\n\nName: ${data.name}\nEmail: ${data.email}\n\nMessage:\n${data.message}\n\nBest regards,\n${data.name}`
    );
    const mailtoLink = `mailto:sarweshkhairnar@gmail.com?subject=${emailSubject}&body=${emailBody}`;

    window.location.href = mailtoLink;

    toast({
      title: "Opening email client...",
      description: "Your email client will open with the message pre-filled.",
    });

    form.reset();
  };

  return (
    <section id="contact" className="py-24 lg:py-32 bg-light-gray">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 lg:mb-16"
        >
          <span className="font-mono text-xs uppercase tracking-[0.15em] text-gold mb-3 block">Let&rsquo;s Connect</span>
          <h2 className="font-display font-bold text-foreground leading-[1.05] mb-2" style={{ fontSize: "clamp(2rem, 4.5vw, 3rem)" }}>
            <span className="text-navy">Get In</span>
            <br />
            <span className="text-charcoal">Touch</span>
          </h2>
          <div className="w-20 h-[3px] bg-gold mx-auto mb-8" />
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Let&rsquo;s collaborate on technology and innovation to create a brighter and smarter world
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left — ink card with contact info */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="space-y-6"
          >
            <Card className="relative overflow-hidden bg-gradient-to-br from-navy via-[#1a2b4a] to-[#0f1b33] text-white border-0 shadow-2xl rounded-3xl">
              <div className="absolute -top-16 -right-16 w-48 h-48 bg-gold/15 rounded-full blur-2xl" />
              <CardContent className="relative p-8 lg:p-10">
                <span className="font-mono text-[11px] uppercase tracking-widest text-gold/90 block mb-2">Contact Information</span>
                <h3 className="font-display font-bold text-2xl mb-8">Reach me directly</h3>
                <div className="space-y-5">
                  <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-gold/40 transition-colors">
                    <div className="w-11 h-11 rounded-xl bg-gold/15 border border-gold/30 flex items-center justify-center flex-shrink-0">
                      <Mail className="text-gold" size={20} />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-blue-200">Email</p>
                      <p className="text-white font-medium truncate">sarweshkhairnar@gmail.com</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-gold/40 transition-colors">
                    <div className="w-11 h-11 rounded-xl bg-gold/15 border border-gold/30 flex items-center justify-center flex-shrink-0">
                      <Phone className="text-gold" size={20} />
                    </div>
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-blue-200">Phone</p>
                      <p className="text-white font-medium">+91 7709436123</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-gold/40 transition-colors">
                    <div className="w-11 h-11 rounded-xl bg-gold/15 border border-gold/30 flex items-center justify-center flex-shrink-0">
                      <MapPin className="text-gold" size={20} />
                    </div>
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-blue-200">Location</p>
                      <p className="text-white font-medium">Mumbai, Maharashtra, India</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Professional + social links */}
            <Card className="bg-white rounded-3xl border border-border shadow-lg">
              <CardContent className="p-8">
                <h3 className="font-display font-semibold text-navy text-xl mb-6">Professional Links</h3>
                <div className="space-y-3">
                  <a
                    href="https://linkedin.com/in/sarweshkhairnar"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 p-4 bg-light-gray rounded-xl border border-border hover:border-gold/40 hover:shadow-md transition-all"
                  >
                    <FaLinkedin className="text-blue-600 text-2xl" />
                    <div className="flex-1">
                      <p className="font-medium text-navy">LinkedIn</p>
                      <p className="text-muted-foreground text-sm">Connect professionally</p>
                    </div>
                    <span className="font-mono text-[11px] uppercase tracking-widest text-gold opacity-0 group-hover:opacity-100 transition-opacity">Open →</span>
                  </a>
                  <a
                    href="https://github.com/Sarwesh2003"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 p-4 bg-light-gray rounded-xl border border-border hover:border-gold/40 hover:shadow-md transition-all"
                  >
                    <FaGithub className="text-gray-800 text-2xl" />
                    <div className="flex-1">
                      <p className="font-medium text-navy">GitHub</p>
                      <p className="text-muted-foreground text-sm">View my projects</p>
                    </div>
                    <span className="font-mono text-[11px] uppercase tracking-widest text-gold opacity-0 group-hover:opacity-100 transition-opacity">Open →</span>
                  </a>
                  <a
                    href={resumePdf}
                    download="Sarwesh_Khairnar_Resume.pdf"
                    className="group flex items-center gap-4 p-4 bg-light-gray rounded-xl border border-border hover:border-gold/40 hover:shadow-md transition-all"
                  >
                    <Download className="text-gold text-2xl" />
                    <div className="flex-1">
                      <p className="font-medium text-navy">Download Resume</p>
                      <p className="text-muted-foreground text-sm">PDF format</p>
                    </div>
                    <span className="font-mono text-[11px] uppercase tracking-widest text-gold opacity-0 group-hover:opacity-100 transition-opacity">Save ↓</span>
                  </a>
                  <a
                    href="https://x.com/_int_32"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 p-4 bg-light-gray rounded-xl border border-border hover:border-gold/40 hover:shadow-md transition-all"
                  >
                    <Twitter className="text-blue-500 text-2xl" />
                    <div className="flex-1">
                      <p className="font-medium text-navy">Follow on X</p>
                      <p className="text-muted-foreground text-sm">@_int_32</p>
                    </div>
                    <span className="font-mono text-[11px] uppercase tracking-widest text-gold opacity-0 group-hover:opacity-100 transition-opacity">Open →</span>
                  </a>
                  <a
                    href="https://www.instagram.com/sarweshk_10/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 p-4 bg-light-gray rounded-xl border border-border hover:border-gold/40 hover:shadow-md transition-all"
                  >
                    <Instagram className="text-pink-500 text-2xl" />
                    <div className="flex-1">
                      <p className="font-medium text-navy">Follow on Instagram</p>
                      <p className="text-muted-foreground text-sm">@sarweshk_10</p>
                    </div>
                    <span className="font-mono text-[11px] uppercase tracking-widest text-gold opacity-0 group-hover:opacity-100 transition-opacity">Open →</span>
                  </a>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Right — glass form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <Card className="bg-white/80 backdrop-blur-md rounded-3xl border border-border shadow-xl">
              <CardContent className="p-8 lg:p-10">
                <span className="font-mono text-[11px] uppercase tracking-widest text-gold/90 block mb-2">Send a Message</span>
                <h3 className="font-display font-bold text-navy text-2xl mb-8">Start a conversation</h3>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-charcoal mb-2">
                      Full Name
                    </label>
                    <Input
                      id="name"
                      {...form.register("name")}
                      placeholder="Your Name"
                      className="rounded-xl border-border focus-visible:ring-gold focus-visible:border-gold py-3"
                    />
                    {form.formState.errors.name && (
                      <p className="text-red-500 text-sm mt-1">{form.formState.errors.name.message}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-charcoal mb-2">
                      Email Address
                    </label>
                    <Input
                      id="email"
                      type="email"
                      {...form.register("email")}
                      placeholder="your.email@example.com"
                      className="rounded-xl border-border focus-visible:ring-gold focus-visible:border-gold py-3"
                    />
                    {form.formState.errors.email && (
                      <p className="text-red-500 text-sm mt-1">{form.formState.errors.email.message}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-charcoal mb-2">
                      Subject
                    </label>
                    <Input
                      id="subject"
                      {...form.register("subject")}
                      placeholder="Subject"
                      className="rounded-xl border-border focus-visible:ring-gold focus-visible:border-gold py-3"
                    />
                    {form.formState.errors.subject && (
                      <p className="text-red-500 text-sm mt-1">{form.formState.errors.subject.message}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-charcoal mb-2">
                      Message
                    </label>
                    <Textarea
                      id="message"
                      {...form.register("message")}
                      rows={5}
                      placeholder="Your message here..."
                      className="resize-none rounded-xl border-border focus-visible:ring-gold focus-visible:border-gold"
                    />
                    {form.formState.errors.message && (
                      <p className="text-red-500 text-sm mt-1">{form.formState.errors.message.message}</p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-navy hover:bg-charcoal text-white font-semibold py-3.5 px-6 rounded-full transition-all hover:scale-[1.01] shadow-lg"
                  >
                    <Send className="mr-2" size={16} />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}