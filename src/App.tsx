/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, animate, useInView, AnimatePresence, useScroll, useMotionValueEvent } from "motion/react";
import { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  Globe,
  Mail,
  MessageSquare,
  ChevronRight,
  Factory,
  Warehouse,
  Cpu,
  ArrowRight,
  Menu,
  X,
  Briefcase,
  Building,
  Building2,
  Layers,
  Shield,
  Network,
  PenTool,
  Zap,
  CircleDollarSign,
  ShieldCheck,
  Compass,
  Target,
  PencilRuler,
  MapPin,
  Maximize
} from "lucide-react";

function CountUp({ to, duration = 2, suffix = "" }: { to: number; duration?: number; suffix?: string }) {
  const [displayCount, setDisplayCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      const controls = animate(0, to, {
        duration,
        ease: "easeOut",
        onUpdate: (latest) => setDisplayCount(Math.round(latest))
      });
      return controls.stop;
    }
  }, [isInView, to, duration]);

  return <span ref={ref}>{displayCount}{suffix}</span>;
}

function CompletedFactoryVisual() {
  return (
    <div className="w-full h-full relative rounded-3xl overflow-hidden border border-white/20 bg-white/5 backdrop-blur-sm tech-glow group shadow-2xl">
      {/* Dark Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-black/20 to-transparent"></div>

      {/* Blueprint/Tech Overlays */}
      <svg viewBox="0 0 500 500" className="absolute inset-0 w-full h-full pointer-events-none opacity-40">
        <motion.path
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, ease: "easeInOut" }}
          d="M 50 450 L 450 450 M 50 100 L 50 450 M 450 100 L 450 450"
          stroke="var(--color-primary)"
          strokeWidth="1"
          fill="none"
        />
        {/* Measurement Lines */}
        <g className="text-[10px] font-mono fill-primary">
          <text x="230" y="465">420.00m</text>
          <text x="10" y="275" transform="rotate(-90 10 275)">180.00m</text>
        </g>
      </svg>

      {/* Glowing Status Badges */}
      <div className="absolute top-6 left-6 flex flex-col gap-2">
        <div className="px-3 py-1 bg-primary/20 backdrop-blur-md rounded-full border border-primary/40 flex items-center gap-2">
          <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
          <span className="text-[10px] font-bold text-white uppercase tracking-widest">Facility Validated</span>
        </div>
      </div>

      {/* Spec Info Box */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-8 right-8 p-6 bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl"
      >
        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="text-[10px] text-white/50 uppercase font-bold tracking-tighter">Load Capacity</div>
            <div className="text-sm font-mono text-white">450 Tons/Span</div>
          </div>
          <div className="text-right">
            <div className="text-[10px] text-white/50 uppercase font-bold tracking-tighter">Eave Height</div>
            <div className="text-sm font-mono text-white">42ft Clear</div>
          </div>
        </div>
      </motion.div>

      {/* Atmospheric Scanning Line */}
      <motion.div
        animate={{ top: ["0%", "100%", "0%"] }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
        className="absolute left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent opacity-30 shadow-[0_0_15px_var(--color-primary)] shadow-primary"
      ></motion.div>
    </div>
  );
}

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [formData, setFormData] = useState({ name: "", phone: "", projectType: "" });
  const [phoneError, setPhoneError] = useState("");
  const { scrollY } = useScroll();
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(e => console.log("Video autoplay blocked:", e));
    }
  }, []);

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { name, phone, projectType } = formData;

    const cleanPhone = phone.replace(/[\s-]/g, '');
    if (!/^(?:\+91|91|0)?[6-9]\d{9}$/.test(cleanPhone)) {
      setPhoneError("Please enter a valid Indian number");
      return;
    }
    setPhoneError("");

    const message = `Hello JStar Builders,\n\nI would like to request a free site visit.\n\n*Name:* ${name || 'Not provided'}\n*Phone:* ${phone || 'Not provided'}\n*Project Type:* ${projectType || 'Not selected'}`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/919942178983?text=${encodedMessage}`, "_blank");
  };

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 20);
  });

  const scrollVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.8, ease: "backOut" }
    }
  };

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Projects", href: "#projects" },
    { name: "Process", href: "#process" },
  ];

  return (
    <div id="home" className="min-h-screen selection:bg-primary/20 selection:text-primary">
      {/* TopNavBar */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? "bg-surface/90 backdrop-blur-xl border-b border-on-surface/5 shadow-sm" : "bg-transparent border-b border-transparent"
          }`}
      >
        <div className="flex justify-between items-center max-w-7xl mx-auto px-6 h-20">
          <div className={`text-xl font-extrabold tracking-tighter transition-colors duration-300 ${isScrolled ? 'text-on-surface' : 'text-white'}`}>
            JStar Builders
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                className={`font-medium text-sm tracking-tight hover:text-primary transition-colors duration-300 ${isScrolled ? 'text-on-surface-variant' : 'text-white/90'}`}
                href={link.href}
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <a href="#contact" className="hidden sm:block kinetic-gradient text-white px-6 py-2.5 rounded-lg font-bold text-sm tracking-tight active:scale-95 transition-transform duration-150 cursor-pointer shadow-lg shadow-primary/20">
              Get Started
            </a>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`md:hidden p-2 transition-colors ${isScrolled ? 'text-on-surface-variant hover:text-primary' : 'text-white hover:text-primary-container'}`}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-surface border-b border-on-surface/5 overflow-hidden relative z-50"
            >
              <div className="flex flex-col p-6 gap-4 relative z-50">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      setIsMenuOpen(false);

                      setTimeout(() => {
                        const target = document.querySelector(link.href);
                        if (target) {
                          target.scrollIntoView({ behavior: "smooth" });
                        }
                      }, 300); // small delay fixes mobile issue
                    }}
                    className="text-lg font-bold text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                  >
                    {link.name}
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    setIsMenuOpen(false);

                    setTimeout(() => {
                      const target = document.getElementById('contact');
                      if (target) {
                        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }
                    }, 200);
                  }}
                  className="kinetic-gradient text-white text-center py-4 rounded-xl font-bold mt-2 cursor-pointer"
                >
                  Get Started
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="pt-0">
        {/* Hero Section */}
        <section className="relative overflow-hidden w-full min-h-screen flex items-center pt-24 pb-20">
          <video
            autoPlay
            loop
            muted
            playsInline
            onLoadStart={() => console.log("Video: load started")}
            onCanPlay={() => console.log("Video: can play")}
            onPlaying={() => console.log("Video: playing")}
            onError={(e) => console.error("Video error:", e)}
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src="/videos/Hero-Section-Indus-update.mp4" type="video/mp4" />
          </video>

          {/* Dark Overlays for Readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent pointer-events-none"></div>
          <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-black/70 to-transparent pointer-events-none"></div>

          <div className="relative z-10 w-full max-w-7xl mx-auto px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="z-10"
              >

                <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-[1.1] tracking-tight mb-8">
                  The Future of Industry, Built in <span className="text-primary-container">100 Days</span>
                </h1>
                <p className="text-lg text-white/80 max-w-xl mb-10 leading-relaxed font-medium">
                  Precision engineering meets rapid execution. We deliver high-tech PEB + Civil turnkey solutions across Tamil Nadu, powering the next generation of manufacturing.
                </p>
                <div className="flex flex-wrap gap-4">

                  <button
                    onClick={() => {
                      document.getElementById("services")?.scrollIntoView({
                        behavior: "smooth",
                      });
                    }}
                    className="bg-white/10 backdrop-blur-md text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-all active:scale-95 border border-white/20 cursor-pointer shadow-lg"
                  >
                    Explore Services
                  </button>
                </div>
              </motion.div>

            </div>
          </div>
        </section>

        {/* About & Stats */}
        <motion.section
          id="about"
          variants={scrollVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="px-8 py-24 bg-surface-container-low"
        >
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-10">
              <div>
                <h2 className="text-4xl font-extrabold text-on-surface mb-6">About JStar Builders</h2>
                <div className="w-20 h-1.5 kinetic-gradient rounded-full mb-8"></div>
                <div className="space-y-6 text-lg text-on-surface-variant leading-relaxed">
                  <p>
                    JStar Builders is a forward-thinking construction company specializing in industrial infrastructure and steel structure solutions. We focus on delivering high-performance buildings that combine durability, efficiency, and modern engineering standards.
                  </p>
                  <p>
                    With strong expertise in pre-engineered buildings, industrial project execution, and advanced structural systems, we provide end-to-end solutions tailored to meet evolving business needs. Our approach emphasizes precision planning, quality materials, and timely project delivery.
                  </p>
                  <p>
                    We are committed to building long-lasting industrial spaces that support growth, productivity, and operational excellence.
                  </p>
                </div>
              </div>
              <div className="relative aspect-square md:aspect-video lg:aspect-square rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=1200"
                  alt="Industrial Construction"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { label: "Years of Experience", value: 15, suffix: "+" },
                { label: "Projects Completed", value: 150, suffix: "+" },
                { label: "Industrial Clients", value: 50, suffix: "+" },
                { label: "Sq.ft Delivered", value: 2, suffix: "M+" },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="bg-white p-8 rounded-2xl border-l-4 border-primary shadow-sm hover:shadow-md hover:-translate-y-1 transition-all cursor-pointer"
                >
                  <div className="text-4xl md:text-5xl font-extrabold text-on-surface mb-2">
                    <CountUp to={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-sm font-bold text-on-surface-variant uppercase tracking-widest">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Services */}
        <motion.section
          id="services"
          variants={scrollVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="px-8 py-24 max-w-7xl mx-auto"
        >
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-4xl font-extrabold text-on-surface mb-6">Our Industrial Expertise</h2>
            <p className="text-lg text-on-surface-variant mb-6 leading-relaxed">
              Delivering advanced industrial infrastructure with precision engineering, scalable design, and modern construction technologies.
            </p>
            <div className="w-20 h-1.5 kinetic-gradient mx-auto rounded-full"></div>
          </div>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              {
                title: "Industrial Project Development",
                desc: "End-to-end execution of industrial projects, covering planning, design, engineering, and construction. We deliver fully integrated solutions tailored to operational efficiency and long-term scalability.",
                icon: <Briefcase className="w-6 h-6" />,
                img: "https://images.unsplash.com/photo-1561321770-f93b5dea26db?auto=format&fit=crop&q=80&w=800"
              },
              {
                title: "Pre-Engineered Buildings (PEB)",
                desc: "Modern construction solutions using pre-fabricated steel components, enabling faster project delivery, cost efficiency, and superior structural performance.",
                icon: <Building className="w-6 h-6" />,
                img: "https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?auto=format&fit=crop&q=80&w=800"
              },
              {
                title: "PEB Factory Buildings",
                desc: "Specialized factory structures designed with optimized layouts for production workflows, heavy machinery, and industrial operations.",
                icon: <Factory className="w-6 h-6" />,
                img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800"
              },
              {
                title: "PEB Steel Structures",
                desc: "High-strength steel frameworks engineered for durability, flexibility, and rapid installation across industrial and commercial applications.",
                icon: <Layers className="w-6 h-6" />,
                img: "https://images.unsplash.com/photo-1508450859948-4e04fabaa4ea?auto=format&fit=crop&q=80&w=800"
              },
              {
                title: "Industrial Roofing Solutions",
                desc: "Advanced roofing systems including metal sheets, insulation, and weather-resistant designs that ensure durability, thermal efficiency, and long-term protection.",
                icon: <Shield className="w-6 h-6" />,
                img: "https://images.unsplash.com/photo-1602193230480-7840a38eb0c3?auto=format&fit=crop&q=80&w=800"
              },
              {
                title: "Space Frame Structures",
                desc: "Lightweight yet highly rigid structural systems ideal for large-span areas such as warehouses, stadiums, and industrial facilities with minimal column support.",
                icon: <Network className="w-6 h-6" />,
                img: "https://images.unsplash.com/photo-1587582423116-ec07293f0395?auto=format&fit=crop&q=80&w=800"
              },
              {
                title: "Multi-Storey Steel Buildings",
                desc: "Innovative multi-level steel structures offering faster construction, high load-bearing capacity, and efficient space utilization for modern industrial needs.",
                icon: <Building2 className="w-6 h-6" />,
                img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800"
              },
              {
                title: "Architectural Buildings",
                desc: "Custom-designed buildings that combine structural strength with modern architectural aesthetics, suitable for commercial and industrial environments.",
                icon: <PenTool className="w-6 h-6" />,
                img: "https://images.unsplash.com/photo-1551038247-3d9af20df552?auto=format&fit=crop&q=80&w=800"
              }
            ].map((service, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="bg-surface-container p-0 rounded-3xl group overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 cursor-pointer flex flex-col relative"
              >
                <div className="aspect-video relative overflow-hidden shrink-0">
                  <img
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 blur-0 group-hover:blur-sm"
                    src={service.img}
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute bottom-4 left-4 w-12 h-12 bg-white/20 backdrop-blur-md border border-white/30 rounded-xl flex items-center justify-center text-white scale-100 group-hover:scale-110 transition-transform">
                    {service.icon}
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col relative bg-surface group-hover:bg-surface-container-low transition-colors duration-300">
                  <h3 className="text-xl font-bold text-on-surface mb-3 group-hover:text-primary transition-colors">{service.title}</h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed mb-4">{service.desc}</p>
                  <div className="mt-auto flex items-center text-primary font-bold text-sm tracking-widest uppercase opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                    Learn More <ArrowRight className="w-4 h-4 ml-2" />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        {/* Why Choose Us */}
        <motion.section
          variants={scrollVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="px-8 py-24 bg-surface-container-lowest"
        >
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-extrabold text-on-surface mb-6">Why Choose JStar Builders</h2>
              <div className="w-20 h-1.5 kinetic-gradient mx-auto rounded-full"></div>
            </div>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {[
                {
                  title: "End-to-End Project Execution",
                  desc: "From concept to completion, we handle every stage with precision and accountability.",
                  icon: <Target className="w-8 h-8" />
                },
                {
                  title: "Expertise in PEB & Steel Structures",
                  desc: "Strong specialization in pre-engineered buildings and advanced steel construction systems.",
                  icon: <Layers className="w-8 h-8" />
                },
                {
                  title: "Fast-Track Construction",
                  desc: "Optimized processes and modern techniques ensure faster project delivery without compromising quality.",
                  icon: <Zap className="w-8 h-8" />
                },
                {
                  title: "Cost-Effective Solutions",
                  desc: "Efficient design and material optimization to deliver maximum value within budget.",
                  icon: <CircleDollarSign className="w-8 h-8" />
                },
                {
                  title: "Quality & Durability",
                  desc: "Use of high-grade materials and strict quality standards for long-lasting structures.",
                  icon: <ShieldCheck className="w-8 h-8" />
                },
                {
                  title: "Custom Design Approach",
                  desc: "Every project is tailored to meet specific industrial and business requirements.",
                  icon: <PencilRuler className="w-8 h-8" />
                }
              ].map((feature, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  whileHover={{ y: -10 }}
                  className="bg-surface p-8 rounded-3xl border border-on-surface/5 shadow-md hover:shadow-2xl hover:border-primary/20 transition-all duration-500 group relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-500 relative z-10 shadow-inner group-hover:shadow-primary/50 group-hover:-translate-y-1">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-on-surface mb-3 relative z-10 group-hover:text-primary transition-colors duration-300">{feature.title}</h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed relative z-10">{feature.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.section>

        {/* ROI Comparison */}
        <motion.section
          variants={scrollVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="px-8 py-24 bg-on-surface text-white"
        >
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl font-extrabold mb-6 leading-tight">
                  Start Production Earlier.<br />Increase Revenue Faster.
                </h2>
                <p className="text-white/70 text-lg mb-12">
                  Time is money in manufacturing. Our optimized PEB + Civil synchronization cuts project duration by over 60% compared to traditional methods.
                </p>
                <div className="space-y-6">
                  <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                    <div className="flex justify-between items-center mb-4">
                      <span className="font-bold">Traditional Construction</span>
                      <span className="text-error font-extrabold">12 Months</span>
                    </div>
                    <div className="w-full bg-white/10 h-3 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: "100%" }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="bg-error h-full"
                      />
                    </div>
                  </div>
                  <div className="bg-primary/20 p-6 rounded-2xl border border-primary/30">
                    <div className="flex justify-between items-center mb-4">
                      <span className="font-bold text-primary-container">JStar Kinetic Method</span>
                      <span className="text-primary-container font-extrabold">100 Days</span>
                    </div>
                    <div className="w-full bg-white/10 h-3 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: "28%" }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
                        className="bg-primary h-full"
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl">
                <img
                  alt="Fast Construction"
                  className="w-full h-full object-cover opacity-80"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZLGqhNS9KE47sj59iPKNFkjngN3Y7UlIu9cplSQLuRpcTzn-0BdRXEMIICpICDXm7tM1AvGejS36sXgR6iWMkHf7HxT4anrhIWz26PcUVFh7NIb6qIveaMV1k2sSHOAHQy8wsC-VNUYHMlAXRVlKUKlpKlP0MT3seSSopyJg_mRrmNli9iE4BAB_6IfBX3dWDU6SXzEDcaeB4RWYeVCUA3rylBug13oKshKTn9zbBJkUkcMq3nrmGHm22_6xyJFXQZ2u71af8lF29"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </motion.section>

        {/* Process Flow */}
        <section
          id="process"
          className="px-8 py-24 max-w-7xl mx-auto overflow-hidden"
        >
          <motion.div
            variants={scrollVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl font-extrabold text-on-surface mb-4">Our Turnkey Process</h2>
            <p className="text-on-surface-variant">Simplified execution from ground zero to handover.</p>
          </motion.div>
          <div className="relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-surface-container-highest -translate-y-1/2 z-0"></div>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10"
            >
              {[
                { step: "01", title: "Consultation", desc: "Requirement analysis & site feasibility check." },
                { step: "02", title: "Design", desc: "Structural engineering & PEB optimization." },
                { step: "03", title: "Build", desc: "Fast-track fabrication & onsite civil work." },
                { step: "04", title: "Delivery", desc: "Safety audits & final facility handover." },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  className="bg-surface p-6 text-center group cursor-pointer"
                >
                  <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6 outline outline-8 outline-surface shadow-lg group-hover:scale-110 transition-transform">
                    {item.step}
                  </div>
                  <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                  <p className="text-sm text-on-surface-variant">{item.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Recent Projects */}
        <motion.section
          id="projects"
          variants={scrollVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="px-8 py-24 bg-surface"
        >
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16 max-w-3xl mx-auto">
              <h2 className="text-4xl font-extrabold text-on-surface mb-6">Recent Projects</h2>
              <p className="text-lg text-on-surface-variant mb-6 leading-relaxed">
                Showcasing our latest industrial and steel construction projects delivered with precision, speed, and quality.
              </p>
              <div className="w-20 h-1.5 kinetic-gradient mx-auto rounded-full"></div>
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
            >
              {[
                {
                  title: "Modern Warehouse Facility",
                  desc: "Large-scale warehouse construction designed for logistics and storage efficiency.",
                  location: "Tamil Nadu",
                  size: "50,000 sq.ft",
                  type: "Steel Structure",
                  img: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&q=80&w=800"
                },
                {
                  title: "PEB Factory Building",
                  desc: "Pre-engineered building for industrial manufacturing with optimized layout and durability.",
                  location: "Coimbatore",
                  size: "35,000 sq.ft",
                  type: "PEB",
                  img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=800"
                },
                {
                  title: "Industrial Roofing Project",
                  desc: "High-performance roofing installation with weather-resistant metal panels.",
                  location: "Chennai",
                  size: "20,000 sq.ft",
                  type: "Roofing",
                  img: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&q=80&w=800"
                },
                {
                  title: "Space Frame Structure",
                  desc: "Large-span structure with minimal columns for maximum usable space.",
                  location: "Madurai",
                  size: "40,000 sq.ft",
                  type: "Space Frame",
                  img: "https://images.unsplash.com/photo-1481277542470-605612bd2d61?auto=format&fit=crop&q=80&w=800"
                },
                {
                  title: "Multi-Storey Steel Building",
                  desc: "Multi-level industrial building with high load-bearing steel framework.",
                  location: "Trichy",
                  size: "60,000 sq.ft",
                  type: "Steel Structure",
                  img: "https://images.unsplash.com/photo-1508450859948-4e04fabaa4ea?auto=format&fit=crop&q=80&w=800"
                },
                {
                  title: "Architectural Industrial Building",
                  desc: "Modern industrial building combining structural efficiency with aesthetic design.",
                  location: "Salem",
                  size: "30,000 sq.ft",
                  type: "Architectural",
                  img: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800"
                }
              ].map((project, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  whileHover={{ y: -10 }}
                  className="bg-surface-container-low rounded-3xl group overflow-hidden border border-on-surface/5 shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col"
                >
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src={project.img}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                      <button className="bg-primary text-white font-bold py-2 px-6 rounded-full transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 delay-100 shadow-xl cursor-pointer">
                        View Project
                      </button>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col bg-surface">
                    <h3 className="text-xl font-bold text-on-surface mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                    <p className="text-sm text-on-surface-variant leading-relaxed mb-6 flex-1">{project.desc}</p>
                    <div className="flex flex-wrap gap-2 mt-auto">
                      <div className="flex items-center text-xs font-medium text-on-surface-variant bg-surface-container-low px-3 py-1.5 rounded-lg">
                        <MapPin className="w-3.5 h-3.5 mr-1.5 text-primary" /> {project.location}
                      </div>
                      <div className="flex items-center text-xs font-medium text-on-surface-variant bg-surface-container-low px-3 py-1.5 rounded-lg">
                        <Maximize className="w-3.5 h-3.5 mr-1.5 text-primary" /> {project.size}
                      </div>
                      <div className="flex items-center text-xs font-medium text-on-surface-variant bg-surface-container-low px-3 py-1.5 rounded-lg">
                        <Building className="w-3.5 h-3.5 mr-1.5 text-primary" /> {project.type}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <div className="text-center">
              <button className="bg-surface-container border border-on-surface/10 text-on-surface hover:text-primary px-8 py-4 rounded-xl font-bold hover:bg-surface-container-high transition-all shadow-sm hover:shadow-md cursor-pointer">
                View All Projects
              </button>
            </div>
          </div>
        </motion.section>

        {/* Lead Capture */}
        <motion.section
          id="contact"
          variants={scrollVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="px-8 py-24 max-w-7xl mx-auto"
        >
          <div className="bg-surface-container rounded-[2rem] overflow-hidden flex flex-col md:flex-row shadow-2xl shadow-primary/5">
            <div className="md:w-1/2 p-12 lg:p-20 kinetic-gradient text-white relative overflow-hidden">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541888081622-1db1162485eb?auto=format&fit=crop&q=80')] mix-blend-overlay opacity-10 bg-cover bg-center mt-auto"></div>
              <div className="relative z-10">
                <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-xs font-bold uppercase tracking-widest mb-4">Get Started</span>
                <h2 className="text-4xl font-extrabold mb-6">Plan Your Site Visit Today</h2>
                <p className="text-white/80 text-lg mb-10">
                  Our engineering team will visit your site, analyze requirements, and provide a preliminary feasibility report within 48 hours.
                </p>
                <ul className="space-y-4">
                  {[
                    "No-obligation site assessment",
                    "Preliminary budget estimation",
                    "100-day timeline roadmap"
                  ].map((benefit, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <CheckCircle2 className="w-6 h-6 text-white/60" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="md:w-1/2 p-12 lg:p-20 bg-white">
              <form className="space-y-6" onSubmit={handleWhatsAppSubmit}>
                <div>
                  <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-2">Full Name</label>
                  <input
                    className="w-full px-4 py-3 bg-surface-container-low rounded-lg focus:ring-2 focus:ring-primary outline-none transition-all border border-on-surface/5"
                    placeholder="John Doe"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-2 flex justify-between">
                    <span>Phone Number</span>
                    {phoneError && <span className="text-red-500 normal-case">{phoneError}</span>}
                  </label>
                  <input
                    className={`w-full px-4 py-3 bg-surface-container-low rounded-lg outline-none transition-all border ${phoneError ? 'border-red-500 focus:ring-2 focus:ring-red-500' : 'border-on-surface/5 focus:ring-2 focus:ring-primary'}`}
                    placeholder="+91 98765 43210"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => {
                      setFormData({ ...formData, phone: e.target.value });
                      if (phoneError) setPhoneError("");
                    }}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-2">Project Type</label>
                  <div className="relative">
                    <select
                      className="w-full px-4 py-3 bg-surface-container-low rounded-lg focus:ring-2 focus:ring-primary outline-none transition-all border border-on-surface/5 appearance-none"
                      required
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                    >
                      {/* Default */}
                      <option value="">Select Project Type</option>

                      {/* Core Industrial */}
                      <option>Factory Construction</option>
                      <option>Warehouse Buildings</option>
                      <option>Manufacturing Units</option>

                      {/* PEB */}
                      <option>Pre-Engineered Buildings (PEB)</option>
                      <option>PEB Factory Buildings</option>
                      <option>PEB Steel Structures</option>

                      {/* Structural */}
                      <option>Space Frame Structures</option>
                      <option>Multi-Storey Steel Buildings</option>

                      {/* Roofing */}
                      <option>Industrial Roofing Solutions</option>
                      <option>Roof Replacement / Renovation</option>

                      {/* Architectural */}
                      <option>Architectural Buildings</option>


                    </select>
                    <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 rotate-90 w-5 h-5 text-on-surface-variant pointer-events-none" />
                  </div>
                </div>
                <button className="w-full kinetic-gradient text-white font-bold py-4 rounded-xl text-lg shadow-lg hover:shadow-xl transition-all cursor-pointer">
                  Get Free Site Visit
                </button>
              </form>
            </div>
          </div>
        </motion.section>
      </main>

      {/* Footer */}
      <footer className="bg-surface-container-low w-full pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <div className="text-lg font-black text-on-surface">JStar Builders</div>
            <p className="text-on-surface-variant text-sm leading-relaxed">
              © 2026 JStar Builders. Engineered for Excellence.
            </p>
            <div className="flex gap-4">
              <a className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-primary shadow-sm hover:shadow-md transition-all" href="#">
                <Globe className="w-5 h-5" />
              </a>
              <a className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-primary shadow-sm hover:shadow-md transition-all" href="#">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h5 className="text-xs uppercase tracking-widest font-bold text-on-surface mb-6">Services</h5>
              <ul className="space-y-4">
                {["Chennai", "Coimbatore", "Madurai"].map((city) => (
                  <li key={city}>
                    <a className="text-on-surface-variant hover:text-primary transition-all duration-200" href="#">{city}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h5 className="text-xs uppercase tracking-widest font-bold text-on-surface mb-6">Company</h5>
              <ul className="space-y-4">
                {["Privacy Policy", "Terms of Service", "Contact"].map((item) => (
                  <li key={item}>
                    <a className="text-on-surface-variant hover:text-primary transition-all duration-200" href="#">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Action Button */}
      <a
        className="fixed bottom-8 right-8 w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-transform z-50"
        href="https://wa.me/919942178983"
        target="_blank"
        rel="noreferrer"
      >
        <MessageSquare className="w-8 h-8" />
      </a>
    </div>
  );
}
