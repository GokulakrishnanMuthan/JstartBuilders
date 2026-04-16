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
  X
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
    <div className="w-full h-full relative rounded-3xl overflow-hidden border border-white/20 tech-glow group">
      {/* Background Image - Completed Modern Factory */}
      <img 
        src="https://images.unsplash.com/photo-1536640898363-23910549ba0b?auto=format&fit=crop&q=80&w=1200" 
        alt="Completed Modern Industrial Facility"
        className="w-full h-full object-cover transform transition-transform duration-2000 group-hover:scale-110"
        referrerPolicy="no-referrer"
      />
      
      {/* Dark Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-on-surface/80 via-transparent to-transparent"></div>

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
  const { scrollY } = useScroll();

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
    { name: "Solutions", href: "#solutions" },
    { name: "Process", href: "#process" },
    { name: "Projects", href: "#projects" },
  ];

  return (
    <div className="min-h-screen selection:bg-primary/20 selection:text-primary">
      {/* TopNavBar */}
      <nav 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? "bg-surface/90 backdrop-blur-xl border-b border-on-surface/5 shadow-sm" : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="flex justify-between items-center max-w-7xl mx-auto px-6 h-20">
          <div className="text-xl font-extrabold tracking-tighter text-on-surface">
            Jstart Builders
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-x-8">
            {navLinks.map((link) => (
              <a 
                key={link.name}
                className="text-on-surface-variant font-medium text-sm tracking-tight hover:text-primary transition-colors duration-300" 
                href={link.href}
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <a href="#contact" className="hidden sm:block kinetic-gradient text-white px-6 py-2.5 rounded-lg font-bold text-sm tracking-tight active:scale-95 transition-transform duration-150 cursor-pointer">
              Get Started
            </a>
            
            {/* Mobile Menu Toggle */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-on-surface-variant hover:text-primary transition-colors"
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
                    onClick={() => setIsMenuOpen(false)}
                    className="text-lg font-bold text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                  >
                    {link.name}
                  </a>
                ))}
                <a 
                  href="#contact"
                  onClick={() => setIsMenuOpen(false)}
                  className="kinetic-gradient text-white text-center py-4 rounded-xl font-bold mt-2 cursor-pointer"
                >
                  Get Started
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="pt-20 md:pt-0">
        {/* Hero Section */}
        <section className="relative overflow-hidden mt-12 md:mt-20 px-8 py-20 md:py-32 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="z-10"
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-surface-container-highest text-primary text-xs font-bold tracking-widest uppercase mb-6">
                Engineering Future
              </span>
              <h1 className="text-5xl md:text-7xl font-extrabold text-on-surface leading-[1.1] tracking-tight mb-8">
                The Future of Industry, Built in <span className="text-primary">100 Days</span>
              </h1>
              <p className="text-lg text-on-surface-variant max-w-xl mb-10 leading-relaxed">
                Precision engineering meets rapid execution. We deliver high-tech PEB + Civil turnkey solutions across Tamil Nadu, powering the next generation of manufacturing.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="kinetic-gradient text-white px-8 py-4 rounded-xl font-bold text-lg shadow-xl shadow-primary/20 hover:shadow-2xl hover:shadow-primary/30 transition-all active:scale-95 cursor-pointer">
                  Get Started
                </button>
                <button className="bg-surface-container-highest text-primary px-8 py-4 rounded-xl font-bold text-lg hover:bg-surface-container-high transition-all active:scale-95 border border-primary/10 cursor-pointer">
                  Explore Solutions
                </button>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ 
                opacity: 1, 
                scale: 1,
                y: [0, -10, 0],
              }}
              transition={{ 
                duration: 0.8,
                y: {
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }
              }}
              className="relative group aspect-square"
            >
              <div className="absolute -top-10 -right-10 w-96 h-96 bg-primary/10 rounded-full blur-[80px]"></div>
              <div className="absolute -bottom-10 -left-10 w-80 h-80 bg-secondary/10 rounded-full blur-[80px]"></div>
              
              <div className="relative z-10 w-full h-full">
                <CompletedFactoryVisual />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Stats Grid */}
        <motion.section 
          id="projects"
          variants={scrollVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="px-8 py-16 bg-surface-container-low"
        >
          <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Projects", value: 100, suffix: "+" },
              { label: "Sq.Ft Built", value: 1, suffix: "M+" },
              { label: "Day Delivery", value: 100, suffix: "" },
              { label: "Wide Presence", value: null, text: "TN" },
            ].map((stat, i) => (
              <div 
                key={i}
                className="bg-white p-8 rounded-2xl border-l-4 border-primary shadow-sm hover:shadow-md hover:-translate-y-1 transition-all cursor-pointer"
              >
                <div className="text-4xl font-extrabold text-on-surface mb-2">
                  {stat.value !== null ? (
                    <CountUp to={stat.value} suffix={stat.suffix} />
                  ) : (
                    stat.text
                  )}
                </div>
                <div className="text-sm font-bold text-on-surface-variant uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Services */}
        <motion.section 
          id="solutions"
          variants={scrollVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="px-8 py-24 max-w-7xl mx-auto"
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-on-surface mb-4">Core Industrial Expertise</h2>
            <div className="w-20 h-1.5 kinetic-gradient mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Factory Construction",
                desc: "Turnkey PEB solutions for medium to large-scale industrial plants with heavy machinery foundation support.",
                icon: <Factory className="w-8 h-8" />,
                img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800"
              },
              {
                title: "Warehouse Buildings",
                desc: "Smart storage solutions with high-eave height, ventilation engineering, and multi-bay layouts.",
                icon: <Warehouse className="w-8 h-8" />,
                img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800"
              },
              {
                title: "Manufacturing Units",
                desc: "Customized workflows for assembly lines, textile units, and automotive parts manufacturing zones.",
                icon: <Cpu className="w-8 h-8" />,
                img: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800"
              }
            ].map((service, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="bg-surface-container p-0 rounded-3xl group overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-on-surface/10 cursor-pointer"
              >
                <div className="aspect-video relative overflow-hidden">
                  <img 
                    alt={service.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                    src={service.img}
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 w-12 h-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl flex items-center justify-center text-white">
                    {service.icon}
                  </div>
                </div>
                <div className="p-10">
                  <h3 className="text-2xl font-bold text-on-surface mb-4">{service.title}</h3>
                  <p className="text-on-surface-variant leading-relaxed">{service.desc}</p>
                </div>
              </motion.div>
            ))}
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
                      <span className="font-bold text-primary-container">Jstart Kinetic Method</span>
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
            <div className="md:w-1/2 p-12 lg:p-20 kinetic-gradient text-white">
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
            <div className="md:w-1/2 p-12 lg:p-20 bg-white">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-2">Full Name</label>
                  <input 
                    className="w-full px-4 py-3 bg-surface-container-low rounded-lg focus:ring-2 focus:ring-primary outline-none transition-all border border-on-surface/5" 
                    placeholder="John Doe" 
                    type="text" 
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-2">Phone Number</label>
                  <input 
                    className="w-full px-4 py-3 bg-surface-container-low rounded-lg focus:ring-2 focus:ring-primary outline-none transition-all border border-on-surface/5" 
                    placeholder="+91 98765 43210" 
                    type="tel" 
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-2">Project Type</label>
                  <div className="relative">
                    <select className="w-full px-4 py-3 bg-surface-container-low rounded-lg focus:ring-2 focus:ring-primary outline-none transition-all border border-on-surface/5 appearance-none">
                      <option>Factory Construction</option>
                      <option>Warehouse</option>
                      <option>PEB Modification</option>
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
            <div className="text-lg font-black text-on-surface">Jstart Builders</div>
            <p className="text-on-surface-variant text-sm leading-relaxed">
              © 2024 Jstart Builders. Engineered for Excellence.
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
              <h5 className="text-xs uppercase tracking-widest font-bold text-on-surface mb-6">Solutions</h5>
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
        href="https://wa.me/911234567890" 
        target="_blank"
        rel="noreferrer"
      >
        <MessageSquare className="w-8 h-8" />
      </a>
    </div>
  );
}
