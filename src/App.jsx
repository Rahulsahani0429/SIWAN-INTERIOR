import { useState, useEffect, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import "./index.css";
import "./App.css";

/* ─────────────── DATA ─────────────── */
const heroSlides = [
  { url: "/hero1.png", label: "Premium Interiors" },
  { url: "/hero2.png", label: "Modern Wallpapers" },
  { url: "/hero3.png", label: "Elegant Ceilings" },
];

const trustItems = [
  "Premium Wallpaper Designs",
  "Modern Interior Solutions",
  "Elegant Decorative Finishing",
  "Home & Office Interior Work",
  "Trusted Local Interior Store",
];

const services = [
  {
    num: "01",
    name: "Wallpaper Installation",
    icon: "📜",
    img: "/hero1.png",
  },
  {
    num: "02",
    name: "PVC Wall Panel Design",
    icon: "🧱",
    img: "/proj-residential.png",
  },
  {
    num: "03",
    name: "Decorative Wall Solutions",
    icon: "✨",
    img: "/hero2.png",
  },
  {
    num: "04",
    name: "Modern Ceiling Design",
    icon: "🎯",
    img: "/proj-commercial.png",
  },
  { num: "05", name: "Wooden Interior Work", icon: "🪵", img: "/hero3.png" },
  {
    num: "06",
    name: "Office Interior Design",
    icon: "🏢",
    img: "/proj-residential.png",
  },
  { num: "07", name: "Home Interior Design", icon: "🏠", img: "/proj-kitchen.png" },
  { num: "08", name: "Decorative Frames & Panels", icon: "🖼️", img: "/hero1.png" },
  {
    num: "09",
    name: "Luxury Interior Finishing",
    icon: "💎",
    img: "/proj-commercial.png",
  },
];

const allServicesList = [
  "Wallpaper Installation",
  "PVC Wall Panel Design",
  "Decorative Wall Solutions",
  "Modern Ceiling Design",
  "Wooden Interior Work",
  "Office Interior Design",
  "Home Interior Design",
  "Decorative Frames & Panels",
  "Luxury Interior Finishing",
  "Elegant design",
  "Modern aesthetics",
  "Premium quality",
  "Professional finishing",
  "Stylish interiors"
];

const projects = [
  {
    title: "Modern Wallpapers",
    cat: "Wallpaper",
    img: "/proj-residential.png",
  },
  {
    title: "PVC Wall Panels",
    cat: "Interior",
    img: "/proj-villa.png",
  },
  {
    title: "Luxury Wall Textures",
    cat: "Design",
    img: "/proj-kitchen.png",
  },
  {
    title: "Decorative Interiors",
    cat: "Decorative",
    img: "/proj-commercial.png",
  },
  { title: "Ceiling Concepts", cat: "Ceiling", img: "/about.png" },
  { title: "Stylish Home Interiors", cat: "Residential", img: "/hero1.png" },
];

const steps = [
  {
    num: "01",
    title: "Consultation",
    desc: "Understand your requirements, space condition and budget.",
  },
  {
    num: "02",
    title: "Concept Planning",
    desc: "Create layout, moodboard and interior design direction.",
  },
  {
    num: "03",
    title: "Material Selection",
    desc: "Choose premium wallpapers, PVC panels, and decorative elements.",
  },
  {
    num: "04",
    title: "Design Approval",
    desc: "Finalize the decorative wall solutions and ceiling concepts.",
  },
  {
    num: "05",
    title: "Execution & Installation",
    desc: "Professional installation with elegant finishing and quality control.",
  },
  {
    num: "06",
    title: "Final Handover",
    desc: "Deliver a polished and stylish space ready for living or business.",
  },
];

const galleryItems = [
  { img: "/proj-residential.png", label: "Modern Wallpapers" },
  { img: "/hero1.png", label: "PVC Wall Panels" },
  { img: "/proj-kitchen.png", label: "Luxury Wall Textures" },
  { img: "/proj-commercial.png", label: "Decorative Interiors" },
  { img: "/proj-villa.png", label: "Ceiling Concepts" },
  { img: "/about.png", label: "Elegant Office Interiors" },
  { img: "/hero3.png", label: "Stylish Home Interiors" },
  { img: "/hero2.png", label: "Premium Finishing" },
];

const testimonials = [
  {
    text: '“Excellent work and best quality frames 👍”',
    name: "Kaushal Yadav",
    role: "Customer",
  },
  {
    text: '“Good service, Superb finishing”',
    name: "Rohit Kumar",
    role: "Customer",
  },
  {
    text: '“Modern design with premium finishing quality.”',
    name: "Aman Singh",
    role: "Customer",
  },
  {
    text: '“Professional interior work and good customer support.”',
    name: "Neha Sharma",
    role: "Customer",
  },
];

const navLinks = [
  "Home",
  "About",
  "Services",
  "Projects",
  "Gallery",
  "Reviews",
  "Contact",
];

/* ─────────────── REVEAL WRAPPER ─────────────── */
function Reveal({ children, delay = 0, y = 40 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ─────────────── NAVBAR ─────────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : "top"}`}>
      <div className="nav-logo">SIWAN INTERIOR</div>
      <ul className="nav-links">
        {navLinks.map((link) => (
          <li key={link}>
            <a
              href={`#${link.toLowerCase()}`}
              onClick={(e) => {
                e.preventDefault();
                scrollTo(link.toLowerCase());
              }}
            >
              {link}
            </a>
          </li>
        ))}
        <li>
          <a
            href="#contact"
            className="nav-cta"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("contact");
            }}
          >
            Contact Us
          </a>
        </li>
      </ul>
      <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        <span />
        <span />
        <span />
      </div>
      {menuOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(10,26,21,.97)",
            zIndex: 999,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "2rem",
          }}
        >
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={(e) => {
                e.preventDefault();
                scrollTo(link.toLowerCase());
              }}
              style={{
                fontFamily: "var(--font-head)",
                fontSize: "2rem",
                color: "var(--white)",
                letterSpacing: ".04em",
              }}
            >
              {link}
            </a>
          ))}
          <button
            onClick={() => setMenuOpen(false)}
            style={{
              position: "absolute",
              top: "2rem",
              right: "2rem",
              background: "none",
              border: "none",
              color: "white",
              fontSize: "2rem",
              cursor: "pointer",
            }}
          >
            ✕
          </button>
        </div>
      )}
    </nav>
  );
}

/* ─────────────── HERO ─────────────── */
function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(
      () => setCurrent((c) => (c + 1) % heroSlides.length),
      4000,
    );
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="hero">
      {heroSlides.map((s, i) => (
        <div
          key={i}
          className={`hero-slide ${i === current ? "active" : ""}`}
          style={{ backgroundImage: `url(${s.url})` }}
        />
      ))}
      <div className="hero-overlay" />
      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="hero-badge">
          <span className="star">★</span> 5.0 Rating &nbsp;|&nbsp; 7+ Reviews
        </div>
        <h1 className="hero-title">
          Transform Your Space With <em>Premium</em> Interior Designs
        </h1>
        <p className="hero-sub">
          SIWAN INTERIOR provides modern wallpaper designs, decorative wall interiors, premium PVC panel work, elegant ceiling concepts, and stylish finishing solutions for homes, offices, and commercial spaces in Siwan.
        </p>
        <div className="hero-btns">
          <a href="tel:08437467458" className="btn-primary">
            Call Now
          </a>
          <a
            href="#contact"
            className="btn-outline"
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Free Consultation
          </a>
          <a
            href="#contact"
            className="btn-outline"
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Visit Store
          </a>
        </div>
      </motion.div>

      <div className="hero-dots">
        {heroSlides.map((_, i) => (
          <div
            key={i}
            className={`hero-dot ${i === current ? "active" : ""}`}
            onClick={() => setCurrent(i)}
          />
        ))}
      </div>
    </section>
  );
}

/* ─────────────── TRUST STRIP ─────────────── */
function TrustStrip() {
  const doubled = [...trustItems, ...trustItems];
  return (
    <div className="trust-strip">
      <div className="trust-track">
        {doubled.map((item, i) => (
          <span key={i} className="trust-item">
            — {item}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ─────────────── ABOUT ─────────────── */
function About() {
  return (
    <section id="about" className="section about">
      <div className="about-grid">
        <div>
          <Reveal>
            <div className="section-tag">About Us</div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="section-title">
              Crafting Inspired Spaces with Premium Interior Excellence
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="about-body">
              SIWAN INTERIOR is a trusted interior and wallpaper design store in Siwan, Bihar, offering stylish and modern interior solutions for homes, offices, shops, and commercial spaces. We focus on premium quality materials, elegant finishing, creative wall designs, and customer satisfaction.<br/><br/>We provide customized interior work that enhances both beauty and functionality while maintaining modern aesthetics and long-lasting quality.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="about-stats">
              {[
                ["5.0", "Google Rating"],
                ["7+", "Happy Reviews"],
                ["100%", "Quality Finishing"],
                ["100+", "Completed Designs"],
              ].map(([num, label]) => (
                <div key={label} className="stat-card">
                  <div className="stat-num">{num}</div>
                  <div className="stat-label">{label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.2}>
          <div className="about-images">
            <div className="about-img">
              <img src="/about.png" alt="Architect at work" />
            </div>
            <div className="about-img">
              <img src="/proj-residential.png" alt="Residential design" />
            </div>
            <div className="about-img">
              <img src="/hero1.png" alt="Interior design" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─────────────── SERVICES ─────────────── */
function Services() {
  const [open, setOpen] = useState(false);
  return (
    <section id="services" className="section services">
      <div style={{ textAlign: "center" }}>
        <Reveal>
          <div className="section-tag">What We Offer</div>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="section-title">
            Our Premium Interior Services
          </h2>
        </Reveal>
      </div>
      <div className="services-grid">
        {services.map((s, i) => (
          <Reveal key={s.num} delay={i * 0.05}>
            <div className="service-card">
              <div className="service-thumb">
                <img src={s.img} alt={s.name} />
              </div>
              <div className="service-body">
                <div className="service-num">{s.num}</div>
                <div className="service-name">{s.name}</div>
                <div className="service-icon-circle">{s.icon}</div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
      <div style={{ textAlign: "center" }}>
        <button className="view-all-btn" onClick={() => setOpen(!open)}>
          {open ? "▲ Show Less" : "▼ View All Services"}
        </button>
      </div>
      <ul className={`all-services-list ${open ? "open" : ""}`}>
        {allServicesList.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
    </section>
  );
}

/* ─────────────── PROJECTS ─────────────── */
function Projects() {
  return (
    <section id="projects" className="section projects">
      <div style={{ textAlign: "center" }}>
        <Reveal>
          <div className="section-tag">Portfolio</div>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="section-title">Featured Design Showcase</h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="section-sub" style={{ margin: "0 auto 1rem" }}>
            Discover how we turn visions into captivating realities, one space
            at a time.
          </p>
        </Reveal>
      </div>
      <div className="projects-grid">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.08}>
            <div className="project-card">
              <img src={p.img} alt={p.title} className="project-img" />
              <div className="project-overlay" />
              <div className="project-info">
                <span className="project-tag">{p.cat}</span>
                <div className="project-title">{p.title}</div>
                <a href="#contact" className="project-btn">
                  View Project →
                </a>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ─────────────── PROCESS ─────────────── */
function Process() {
  return (
    <section id="process" className="process">
      <div style={{ textAlign: "center" }}>
        <Reveal>
          <div className="section-tag" style={{ color: "#c8ddd9" }}>
            Our Workflow
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="section-title" style={{ color: "white" }}>
            From Idea To Reality
          </h2>
        </Reveal>
      </div>
      <div className="process-track">
        {steps.map((s, i) => (
          <Reveal key={s.num} delay={i * 0.1}>
            <div className="process-step">
              <div className="step-num">{s.num}</div>
              <div className="step-title">{s.title}</div>
              <div className="step-desc">{s.desc}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ─────────────── GALLERY ─────────────── */
function Gallery() {
  return (
    <section id="gallery" className="section gallery">
      <div style={{ textAlign: "center" }}>
        <Reveal>
          <div className="section-tag">Inspiration</div>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="section-title">Explore Our Design Mood</h2>
        </Reveal>
      </div>
      <div className="gallery-grid">
        {galleryItems.map((item, i) => (
          <Reveal key={i} delay={i * 0.06}>
            <div className="gallery-item">
              <img src={item.img} alt={item.label} className="gallery-img" />
              <div className="gallery-overlay">
                <span className="gallery-label">{item.label}</span>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ─────────────── REVIEWS ─────────────── */
function Reviews() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(
      () => setIdx((c) => (c + 1) % testimonials.length),
      4000,
    );
    return () => clearInterval(t);
  }, []);

  const t = testimonials[idx];

  return (
    <section id="reviews" className="section reviews">
      <div className="reviews-header">
        <Reveal>
          <div className="rating-badge">
            <span className="stars">★★★★★</span>
            <span className="score">5.0</span>
            <span className="count">| 7 Google Reviews</span>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="section-tag">Testimonials</div>
        </Reveal>
        <Reveal delay={0.15}>
          <h2 className="section-title">Trusted by Clients</h2>
        </Reveal>
      </div>
      <div className="testimonial-slider">
        <AnimatePresence mode="wait">
          <motion.div
            key={idx}
            className="testimonial-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <p className="testimonial-text">{t.text}</p>
            <div className="testimonial-author">
              <div className="author-avatar">{t.name[0]}</div>
              <div>
                <div className="author-name">{t.name}</div>
                <div className="author-role">{t.role}</div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
        <button
          className="arrow-btn arrow-prev"
          onClick={() =>
            setIdx((i) => (i - 1 + testimonials.length) % testimonials.length)
          }
        >
          ←
        </button>
        <button
          className="arrow-btn arrow-next"
          onClick={() => setIdx((i) => (i + 1) % testimonials.length)}
        >
          →
        </button>
        <div className="slider-nav">
          {testimonials.map((_, i) => (
            <div
              key={i}
              className={`slider-dot ${i === idx ? "active" : ""}`}
              onClick={() => setIdx(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────── CTA BANNER PREMIUM ─────────────── */
const ctaFeatures = [
  { icon: "📜", label: "Wallpapers" },
  { icon: "🧱", label: "PVC Panels" },
  { icon: "✨", label: "Decorative Interiors" },
  { icon: "🎯", label: "Ceiling Design" },
];
const ctaTrust = [
  { icon: "🏆", title: "Expert Team", sub: "Experienced Professionals" },
  {
    icon: "💎",
    title: "Quality & Innovation",
    sub: "Creative, Durable Designs",
  },
  { icon: "⚡", title: "On-Time Delivery", sub: "From Concept to Completion" },
];
const particles = Array.from({ length: 18 }, (_, i) => ({
  left: `${5 + ((i * 5.2) % 90)}%`,
  dur: `${7 + (i % 5)}s`,
  delay: `${(i * 0.7) % 6}s`,
  top: `${10 + ((i * 7) % 80)}%`,
}));

function CTABanner() {
  return (
    <section className="cta-banner">
      <Reveal y={30}>
        <div className="cta-wrap">
          {/* Floating particles */}
          <div className="cta-particles">
            {particles.map((p, i) => (
              <div
                key={i}
                className="particle"
                style={{
                  left: p.left,
                  top: p.top,
                  "--dur": p.dur,
                  "--delay": p.delay,
                }}
              />
            ))}
          </div>

          {/* LEFT */}
          <div className="cta-left">
            <div>
              <div className="cta-brand-label">
                <div className="cta-brand-icon">SI</div>
                <div className="cta-brand-text">
                  <span>SIWAN INTERIOR</span>
                  <span>Premium Interior & Wallpaper Solutions</span>
                </div>
              </div>
              <h2 className="cta-heading">
                Ready to Design Your
                <br />
                <span className="gold">Dream Space?</span>
              </h2>
              <div className="cta-divider" />
              <p className="cta-para">
                Connect with SIWAN INTERIOR for premium wallpapers, decorative wall solutions, ceiling concepts, and elegant finishing services.
              </p>
              <div className="cta-features">
                {ctaFeatures.map((f) => (
                  <div key={f.label} className="cta-feat">
                    <div className="cta-feat-icon">{f.icon}</div>
                    <span>{f.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="cta-btns">
              <a
                href="#contact"
                className="btn-emerald"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                📅 Book Consultation
              </a>
              <a href="tel:08437467458" className="btn-glass">
                📞 Call 084374 67458
              </a>
            </div>
          </div>

          {/* RIGHT */}
          <div className="cta-right">
            <img
              src="/cta-villa.png"
              alt="Luxury Villa"
              className="cta-right-img"
            />
          </div>

          {/* TRUST STRIP */}
          <div className="cta-trust">
            {ctaTrust.map((t) => (
              <div key={t.title} className="cta-trust-item">
                <div className="cta-trust-icon">{t.icon}</div>
                <div className="cta-trust-text">
                  <strong>{t.title}</strong>
                  <span>{t.sub}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ─────────────── CONTACT PREMIUM ─────────────── */
function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    type: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  const infoItems = [
    { icon: "📞", label: "Phone", val: "084374 67458" },
    {
      icon: "📍",
      label: "Location",
      val: "Siwan Basantpur Road, Opposite Nursary Near Baishakhi Bypass, Basantpur Rd, Siwan, Bihar 841226",
    },
    { icon: "🕐", label: "Opening Hours", val: "Opens 9 AM" },
    { icon: "⭐", label: "Rating", val: "5.0 | 7 Google Reviews" },
  ];

  return (
    <section id="contact" className="contact">
      <Reveal>
        <div className="section-tag" style={{ textAlign: "center" }}>
          Get In Touch
        </div>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="section-title">Start Your Project With Us</h2>
      </Reveal>

      <Reveal delay={0.15} y={30}>
        <div className="contact-3col">
          {/* LEFT GLASS PANEL */}
          <div className="contact-left">
            <div className="cl-bolt tl" />
            <div className="cl-bolt bl" />
            <div className="cl-bolt br" />
            <div className="cl-logo">
              <div className="cl-logo-icon">SI</div>
              <div className="cl-logo-name">
                SIWAN INTERIOR
              </div>
              <div className="cl-logo-sub">
                Premium Interior & Wallpaper Solutions
              </div>
            </div>
            {infoItems.map((item) => (
              <div key={item.label} className="cl-item">
                <div className="cl-icon">{item.icon}</div>
                <div>
                  <div className="cl-label">{item.label}</div>
                  <div className="cl-val">{item.val}</div>
                </div>
              </div>
            ))}
          </div>

          {/* CENTER OFFICE IMAGE */}
          <div className="contact-center">
            <img
              src="/office-center.png"
              alt="FJ Architects Office"
              className="contact-center-img"
            />
            <div className="contact-center-overlay" />
          </div>

          {/* RIGHT FORM PANEL */}
          <div className="contact-right">
            <div>
              <div className="cr-heading">Get In Touch</div>
              <div className="cr-title">
                Start Your Project
                <br />
                With Us
              </div>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    placeholder="Your Name"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    placeholder="Your Phone"
                    required
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="Your Email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Project Type</label>
                <select
                  required
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                >
                  <option value="">Select Project Type</option>
                  <option>Wallpaper Installation</option>
                  <option>PVC Wall Panel</option>
                  <option>Home Interior</option>
                  <option>Office Interior</option>
                  <option>Ceiling Design</option>
                  <option>Decorative Solutions</option>
                </select>
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea
                  placeholder="Tell us about your project..."
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                />
              </div>
              <button type="submit" className="submit-btn">
                {sent ? "✓ Message Sent!" : "Send Message →"}
              </button>
            </form>

            {/* MAP CARD */}
            <div className="map-card">
              <div className="map-placeholder">
                <div className="map-placeholder-inner">
                  <div className="map-dot" />
                  <span>Siwan, Bihar</span>
                </div>
              </div>
              <div className="map-card-label">📍 Siwan, Bihar – 841226</div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ─────────────── FOOTER ─────────────── */
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <div className="logo">SIWAN INTERIOR</div>
          <p>
            SIWAN INTERIOR offers premium wallpaper installation, decorative wall designs, PVC panel work, ceiling concepts, and elegant finishing services in Siwan, Bihar.
          </p>
          <div className="footer-social">
            {["f", "in", "ig", "yt"].map((s) => (
              <a key={s} href="#" className="social-icon">
                {s}
              </a>
            ))}
          </div>
        </div>
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            {navLinks.map((l) => (
              <li key={l}>
                <a href={`#${l.toLowerCase()}`}>{l}</a>
              </li>
            ))}
          </ul>
        </div>
        <div className="footer-col">
          <h4>Services</h4>
          <ul>
            {[
              "Wallpaper Installation",
              "PVC Wall Panels",
              "Decorative Interiors",
              "Ceiling Design",
              "Home Interior",
              "Office Interior",
            ].map((s) => (
              <li key={s}>
                <a href="#services">{s}</a>
              </li>
            ))}
          </ul>
        </div>
        <div className="footer-col">
          <h4>Contact</h4>
          <ul>
            <li>
              <a href="tel:08437467458">📞 084374 67458</a>
            </li>
            <li>
              <a href="#contact">📍 Siwan, Bihar 841226</a>
            </li>
            <li>
              <a href="#contact">⭐ 5.0 | 7 Reviews</a>
            </li>
            <li>
              <a href="#contact">🕐 Opens 9 AM</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2024 SIWAN INTERIOR. All rights reserved.</p>
        <p>Premium Interior & Wallpaper Solutions in Siwan</p>
      </div>
    </footer>
  );
}

/* ─────────────── APP ─────────────── */
export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <TrustStrip />
      <About />
      <Services />
      <Projects />
      <Process />
      <Gallery />
      <Reviews />
      <CTABanner />
      <Contact />
      <a
        className="whatsapp-btn"
        href="https://wa.me/918437467458"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
          <path d="M16 0C7.164 0 0 7.163 0 16c0 2.822.736 5.476 2.027 7.782L0 32l8.455-2.01A15.938 15.938 0 0016 32c8.837 0 16-7.163 16-16S24.837 0 16 0zm0 29.333a13.27 13.27 0 01-6.764-1.847l-.485-.288-5.02 1.194 1.218-4.895-.317-.502A13.267 13.267 0 012.667 16C2.667 8.636 8.636 2.667 16 2.667S29.333 8.636 29.333 16 23.364 29.333 16 29.333zm7.27-9.86c-.398-.2-2.354-1.16-2.72-1.293-.366-.133-.632-.2-.898.2-.266.398-1.03 1.293-1.263 1.56-.233.266-.465.3-.863.1-.398-.2-1.682-.62-3.204-1.977-1.184-1.057-1.983-2.363-2.216-2.761-.233-.398-.025-.613.175-.812.18-.179.398-.465.597-.698.2-.233.266-.398.398-.664.133-.266.067-.499-.033-.698-.1-.2-.898-2.163-1.23-2.96-.324-.778-.653-.672-.898-.685l-.765-.013c-.266 0-.698.1-1.064.499-.366.398-1.396 1.364-1.396 3.327s1.43 3.86 1.63 4.126c.2.266 2.814 4.298 6.82 6.027.953.411 1.697.657 2.277.841.957.305 1.828.262 2.516.159.768-.114 2.354-.962 2.687-1.89.333-.929.333-1.726.233-1.891-.1-.166-.366-.266-.764-.465z" />
        </svg>
      </a>
      <Footer />
    </>
  );
}
