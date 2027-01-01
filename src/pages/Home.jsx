"use client";

import {
  motion,
  AnimatePresence,
  useInView,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import home1 from "../assets/images/home1.png";
import home2 from "../assets/images/home2.jpg";
import {
  Cpu,
  Smartphone,
  Globe,
  ShieldCheck,
  BarChart3,
  Code2,
  GraduationCap,
  Receipt,
  ArrowRight,
  Check,
  Plus,
  Minus,
  Sparkles,
  Zap,
  Headphones,
  Layers,
  Rocket,
  Lightbulb,
  ClipboardList,
  PenTool,
  Play,
  School,
  Store,
  Truck,
  BookOpen,
  Building2,
  Users,
  Cloud,
  Lock,
  Bell,
  Send,
  Mail,
  Phone,
  MapPin,
  ChevronDown,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* DATA                                                                */
/* ------------------------------------------------------------------ */

const dashboardImages = [
  home1,
  "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
  home2,
];

const heroWords = ["ERP Systems", "Billing Software", "Test Series Apps", "SaaS Products", "Mobile Apps"];

const products = [
  {
    id: "erp",
    name: "College & Business ERP",
    short: "ERP",
    icon: Cpu,
    tag: "Most popular",
    accent: "#2EC4B6",
    desc: "One multi-tenant platform for admissions, classes, attendance, fees, exams, payroll and parent portals. Every institute gets its own branded address.",
    features: [
      "Admissions to certificates in one place",
      "Role-based access for admin, staff, teacher, student and parent",
      "Fees, receipts, payroll and reports out of the box",
      "Switch modules on or off per customer",
    ],
    bars: [48, 62, 55, 78, 70, 92, 84],
    rows: ["Students", "Attendance", "Fees collected"],
  },
  {
    id: "billing",
    name: "Billing & GST Software",
    short: "Billing",
    icon: Receipt,
    tag: "GST ready",
    accent: "#818CF8",
    desc: "Fast invoicing, inventory and accounting for shops, distributors and service businesses, with GST reports ready for filing.",
    features: [
      "GST invoices, quotes and purchase bills",
      "Stock, reorder alerts and party ledgers",
      "Barcode printing and thermal receipts",
      "Sales, tax and profit reports",
    ],
    bars: [30, 45, 40, 66, 58, 74, 88],
    rows: ["Invoices today", "Stock value", "GST payable"],
  },
  {
    id: "test",
    name: "Test Series Platform",
    short: "Test Series",
    icon: GraduationCap,
    tag: "Exam prep",
    accent: "#C084FC",
    desc: "Run mock tests and quizzes with timers, negative marking, instant results, ranks and detailed analysis for every student.",
    features: [
      "Timed tests with section and question palette",
      "Auto-evaluation, rank list and topic analysis",
      "Question bank with bilingual support",
      "Works on phones, tablets and desktops",
    ],
    bars: [55, 40, 68, 60, 82, 76, 95],
    rows: ["Tests live", "Attempts", "Average score"],
  },
  {
    id: "custom",
    name: "Custom SaaS & Apps",
    short: "Custom",
    icon: Layers,
    tag: "Built for you",
    accent: "#FBBF24",
    desc: "Have a different idea? We design, build and host web and mobile products tailored to your workflow and ready to scale.",
    features: [
      "Web dashboards, admin panels and APIs",
      "Android and iOS apps",
      "Payments, notifications and integrations",
      "Hosting, backups and ongoing support",
    ],
    bars: [20, 38, 52, 49, 70, 81, 90],
    rows: ["Active users", "API calls", "Uptime"],
  },
];

const bento = [
  { icon: Lock, title: "Role-based security", desc: "Fine-grained access for every user type.", span: "md:col-span-2" },
  { icon: Bell, title: "Email & WhatsApp alerts", desc: "Notices, reminders and receipts sent automatically.", span: "md:col-span-2" },
  { icon: BarChart3, title: "Reports & analytics", desc: "Live dashboards, Excel and PDF exports.", span: "md:col-span-2" },
  {
    icon: Users,
    title: "Multi-tenant by design",
    desc: "Serve many customers from one system. Each gets its own address, branding and data.",
    span: "md:col-span-3",
    big: true,
  },
  {
    icon: Cloud,
    title: "Cloud, backups & support",
    desc: "We host, back up and update your software so you can focus on your business.",
    span: "md:col-span-3",
    big: true,
  },
];

const industries = [
  { icon: School, title: "Schools & Colleges", desc: "Admissions, fees, exams, attendance." },
  { icon: BookOpen, title: "Coaching & Test Prep", desc: "Mock tests, ranks, analysis." },
  { icon: Store, title: "Retail & Shops", desc: "GST billing, stock, barcodes." },
  { icon: Truck, title: "Distributors", desc: "Orders, ledgers, reorder alerts." },
  { icon: Building2, title: "Small Businesses", desc: "HR, accounts and inventory." },
  { icon: Globe, title: "Startups", desc: "MVPs and SaaS products, fast." },
];

const services = [
  { icon: Cpu, title: "ERP Systems", desc: "HR, inventory & accounting automation" },
  { icon: BarChart3, title: "Billing Software", desc: "GST billing & financial reports" },
  { icon: Globe, title: "SaaS Platforms", desc: "Cloud-based scalable apps" },
  { icon: Code2, title: "Web Applications", desc: "Dashboards & admin panels" },
  { icon: Smartphone, title: "Mobile Apps", desc: "Android & iOS development" },
  { icon: ShieldCheck, title: "Secure Systems", desc: "Enterprise-grade security" },
];

const why = [
  { icon: Sparkles, title: "Modern Tech Stack", desc: "Latest tools for speed & performance." },
  { icon: Layers, title: "Scalable Architecture", desc: "Built to grow without breaking." },
  { icon: PenTool, title: "Clean UI/UX Design", desc: "User-focused, conversion-driven design." },
  { icon: Zap, title: "Fast Delivery", desc: "Agile workflow for quick results." },
  { icon: ShieldCheck, title: "Secure Systems", desc: "Enterprise-grade protection." },
  { icon: Headphones, title: "Ongoing Support", desc: "We stay with you after launch." },
];

const steps = [
  { icon: Lightbulb, title: "Idea", desc: "We listen and define the goal." },
  { icon: ClipboardList, title: "Planning", desc: "Scope, timeline and roadmap." },
  { icon: PenTool, title: "Design", desc: "Screens and flows you can approve." },
  { icon: Code2, title: "Development", desc: "Weekly builds you can test." },
  { icon: Rocket, title: "Launch", desc: "Go live, train and support." },
];

const models = [
  {
    title: "Ready Product",
    desc: "Start using our ERP, billing or test series software right away.",
    points: ["Live in days", "Your branding", "Hosting included"],
    cta: "Get a demo",
  },
  {
    title: "Product + Custom",
    desc: "A ready product, extended with your own modules and workflows.",
    points: ["Extra modules", "Integrations", "Priority support"],
    cta: "Talk to us",
    featured: true,
  },
  {
    title: "Fully Custom Build",
    desc: "A new product designed and built from your idea.",
    points: ["Discovery & design", "Web and mobile", "You own the code"],
    cta: "Share your idea",
  },
];

const stack = [
  "Django",
  "Flask",
  "React",
  "Next.js",
  "Tailwind CSS",
  "REST APIs",
  "PostgreSQL",
  "MySQL",
  "Redis",
  "Celery",
  "Docker",
  "Android",
  "iOS",
];

const stats = [
  { value: 50, suffix: "+", label: "Projects" },
  { value: 20, suffix: "+", label: "Clients" },
  { value: 5, suffix: "+", label: "Years Experience" },
  { value: 99, suffix: "%", label: "Client Satisfaction" },
];

const faqs = [
  {
    q: "Can I buy a ready product and customise it?",
    a: "Yes. Our ERP, billing and test series products work out of the box, and we can add your branding, modules and workflows on top.",
  },
  {
    q: "Do you host the software for us?",
    a: "We can host it, back it up and keep it updated, or deliver it to your own server. You choose.",
  },
  {
    q: "How long does a custom project take?",
    a: "Most projects ship a first version in weeks, not months. We share a plan after the first discovery call.",
  },
  {
    q: "Will you support us after launch?",
    a: "Yes. We stay with you after launch with fixes, updates and training for your team.",
  },
];

const marqueeA = [
  "ERP Systems",
  "Billing Software",
  "Test Series Platforms",
  "SaaS Products",
  "Mobile Apps",
  "Web Dashboards",
];
const marqueeB = [
  "Admissions",
  "Fee Management",
  "GST Invoicing",
  "Mock Tests",
  "Payroll",
  "Inventory",
  "Reports",
];

/* ------------------------------------------------------------------ */
/* HOOKS & SMALL COMPONENTS                                            */
/* ------------------------------------------------------------------ */

function useTypewriter(words, speed = 70, hold = 1400) {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [del, setDel] = useState(false);

  useEffect(() => {
    const word = words[i % words.length];
    let t;
    if (!del && text === word) {
      t = setTimeout(() => setDel(true), hold);
    } else if (del && text === "") {
      setDel(false);
      setI((n) => n + 1);
    } else {
      t = setTimeout(
        () => setText(del ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)),
        del ? speed / 2 : speed
      );
    }
    return () => clearTimeout(t);
  }, [text, del, i, words, speed, hold]);

  return text;
}

function Counter({ value, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf;
    const start = performance.now();
    const dur = 1400;
    const tick = (t) => {
      const p = Math.min((t - start) / dur, 1);
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

/* card with a soft spotlight that follows the cursor */
function Spot({ children, className = "", color = "rgba(46,196,182,0.18)" }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <div onMouseMove={onMove} className={`group relative overflow-hidden ${className}`}>
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(320px circle at var(--mx,50%) var(--my,50%), ${color}, transparent 70%)`,
        }}
      />
      <div className="relative h-full">{children}</div>
    </div>
  );
}

/* 3D tilt wrapper */
function Tilt({ children, className = "" }) {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const sx = useSpring(rx, { stiffness: 150, damping: 15 });
  const sy = useSpring(ry, { stiffness: 150, damping: 15 });

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 10);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 10);
  };
  const reset = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <div style={{ perspective: 1000 }} className={className}>
      <motion.div
        onMouseMove={onMove}
        onMouseLeave={reset}
        style={{ rotateX: sx, rotateY: sy, transformStyle: "preserve-3d" }}
      >
        {children}
      </motion.div>
    </div>
  );
}

function SectionHead({ eyebrow, title, sub, light }) {
  return (
    <div className="text-center max-w-2xl mx-auto mb-8 md:mb-10">
      <span
        className={`inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase border ${
          light
            ? "bg-white/15 border-white/25 text-white"
            : "bg-blue-50 border-blue-100 text-blue-700"
        }`}
      >
        {eyebrow}
      </span>
      <h2
        className={`mt-4 text-3xl md:text-4xl font-extrabold tracking-tight ${
          light ? "text-white" : "text-[#0F172A]"
        }`}
      >
        {title}
      </h2>
      {sub && <p className={`mt-3 ${light ? "text-white/80" : "text-slate-600"}`}>{sub}</p>}
    </div>
  );
}

function Mock({ p }) {
  return (
    <div className="rounded-2xl bg-slate-900 p-4 shadow-2xl border border-white/10">
      <div className="flex items-center gap-1.5 mb-4">
        <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
        <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
        <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
        <span className="ml-3 text-[11px] text-slate-400 truncate">{p.name}</span>
      </div>

      <div className="grid grid-cols-3 gap-2 mb-4">
        {p.rows.map((r, i) => (
          <div key={r} className="rounded-xl bg-white/5 p-3 min-w-0">
            <div className="text-[10px] text-slate-400 truncate">{r}</div>
            <div className="mt-1 text-lg font-bold text-white">
              {[128, 94, 76][i]}
              <span className="text-xs" style={{ color: p.accent }}>
                {["", "%", "%"][i]}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-xl bg-white/5 p-3">
        <div className="flex items-end gap-2 h-32">
          {p.bars.map((h, i) => (
            <motion.div
              key={p.id + i}
              initial={{ height: 0 }}
              animate={{ height: `${h}%` }}
              transition={{ delay: i * 0.06, duration: 0.6 }}
              className="flex-1 rounded-t-md"
              style={{ background: `linear-gradient(to top, ${p.accent}55, ${p.accent})` }}
            />
          ))}
        </div>
        <div className="mt-2 flex justify-between text-[10px] text-slate-500">
          {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
            <span key={i} className="flex-1 text-center">
              {d}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.6 },
};

/* ------------------------------------------------------------------ */
/* PAGE                                                                */
/* ------------------------------------------------------------------ */

export default function Home() {
  const [index, setIndex] = useState(0);
  const [tab, setTab] = useState(0);
  const [open, setOpen] = useState(0);
  const [sent, setSent] = useState(false);
  const word = useTypewriter(heroWords);

  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });

  const heroRef = useRef(null);
  const { scrollYProgress: heroP } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(heroP, [0, 1], [0, 90]);
  const blobY = useTransform(heroP, [0, 1], [0, -60]);

  const procRef = useRef(null);
  const procIn = useInView(procRef, { once: true, margin: "-120px" });

  useEffect(() => {
    const t = setInterval(() => setIndex((p) => (p + 1) % dashboardImages.length), 3000);
    return () => clearInterval(t);
  }, []);

  /* auto-advance product tabs until the visitor picks one */
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!auto) return;
    const t = setInterval(() => setTab((p) => (p + 1) % products.length), 7000);
    return () => clearInterval(t);
  }, [auto]);

  const p = products[tab];

  const submit = (e) => {
    e.preventDefault();
    /* TODO: send e.target values to your API / email service here */
    setSent(true);
  };

  return (
    <div className="bg-[#F7FAFF] text-[#0F172A] overflow-x-hidden relative">
      <style>{`
        @keyframes hm-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes hm-marquee-r { from { transform: translateX(-50%); } to { transform: translateX(0); } }
        @keyframes hm-float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }
        @keyframes hm-aurora { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(40px,-30px) scale(1.15); } }
        @keyframes hm-spin { to { transform: rotate(360deg); } }
        @keyframes hm-blink { 50% { opacity: 0; } }
        @keyframes hm-bounce { 0%,100% { transform: translateY(0); } 50% { transform: translateY(8px); } }
        .hm-marquee { animation: hm-marquee 32s linear infinite; }
        .hm-marquee-r { animation: hm-marquee-r 38s linear infinite; }
        .hm-marquee:hover, .hm-marquee-r:hover { animation-play-state: paused; }
        .hm-float { animation: hm-float 6s ease-in-out infinite; }
        .hm-float2 { animation: hm-float 8s ease-in-out infinite; animation-delay: -3s; }
        .hm-aurora { animation: hm-aurora 14s ease-in-out infinite; }
        .hm-aurora2 { animation: hm-aurora 18s ease-in-out infinite reverse; }
        .hm-ring { animation: hm-spin 18s linear infinite; }
        .hm-caret { animation: hm-blink 1s steps(1) infinite; }
        .hm-bounce { animation: hm-bounce 1.8s ease-in-out infinite; }
        .hm-shine { background-size: 200% auto; animation: hm-shine 6s linear infinite; }
        @keyframes hm-shine { to { background-position: 200% center; } }
        html { scroll-behavior: smooth; }
        @media (prefers-reduced-motion: reduce) {
          .hm-marquee,.hm-marquee-r,.hm-float,.hm-float2,.hm-aurora,.hm-aurora2,.hm-ring,.hm-caret,.hm-bounce,.hm-shine { animation: none; }
        }
      `}</style>

      {/* scroll progress */}
      <motion.div
        style={{ scaleX: bar }}
        className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[60] bg-gradient-to-r from-cyan-400 via-purple-400 to-yellow-300"
      />

      {/* ================= HERO ================= */}
      <section
        ref={heroRef}
        className="relative px-6 md:px-12 pt-24 md:pt-28 pb-28 md:pb-32 text-white overflow-hidden
        bg-gradient-to-br from-[#06243A] via-[#0B3C5D] to-[#0E7490]"
      >
        <div className="absolute inset-0 opacity-[0.06] bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-[size:40px_40px]" />
        <motion.div style={{ y: blobY }} className="absolute inset-0 pointer-events-none">
          <div className="hm-aurora absolute w-[520px] h-[520px] bg-cyan-400/30 blur-[140px] rounded-full -top-32 -left-32" />
          <div className="hm-aurora2 absolute w-[460px] h-[460px] bg-purple-500/30 blur-[140px] rounded-full bottom-0 right-0" />
          <div className="hm-aurora absolute w-[300px] h-[300px] bg-yellow-300/15 blur-[120px] rounded-full top-1/3 left-1/2" />
        </motion.div>

        <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-5 inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 rounded-full text-sm backdrop-blur border border-white/20">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Software products &amp; solutions company
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight">
              We build
              <span className="block mt-1 min-h-[1.2em] bg-gradient-to-r from-yellow-300 via-white to-cyan-200 bg-clip-text text-transparent hm-shine">
                {word}
                <span className="hm-caret inline-block w-[3px] h-[0.9em] ml-1 align-[-0.1em] bg-cyan-200" />
              </span>
              <span className="block mt-1">that grow with you</span>
            </h1>

            <p className="mt-6 text-white/80 text-lg max-w-xl leading-relaxed">
              Ready-made ERP, GST billing and test series products, plus custom SaaS and
              mobile apps. One team, one brand, built to scale.
            </p>

            <div className="mt-8 flex gap-3 flex-wrap">
              <a
                href="#products"
                className="group inline-flex items-center gap-2 px-7 py-3.5 bg-white text-blue-700 rounded-xl font-semibold shadow-2xl hover:scale-105 hover:shadow-white/30 transition"
              >
                Explore Products
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 border border-white/30 rounded-xl hover:bg-white/10 backdrop-blur transition"
              >
                <Play className="w-4 h-4" />
                Book a Demo
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-2">
              {products.map((x, i) => (
                <button
                  key={x.id}
                  onClick={() => {
                    setTab(i);
                    setAuto(false);
                    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-sm hover:bg-white/20 hover:-translate-y-0.5 transition"
                >
                  <x.icon className="w-4 h-4" style={{ color: x.accent }} />
                  {x.short}
                </button>
              ))}
            </div>
          </motion.div>

          {/* HERO IMAGE */}
          <motion.div style={{ y: heroY }} className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Tilt>
                <div className="relative">
                  <div className="absolute -inset-1 rounded-[28px] overflow-hidden opacity-70">
                    <div className="hm-ring absolute left-1/2 top-1/2 w-[150%] aspect-square -ml-[75%] -mt-[75%] bg-[conic-gradient(from_0deg,#22d3ee,#a78bfa,#fde047,#22d3ee)]" />
                  </div>
                  <div className="relative rounded-3xl bg-[#0B3C5D] border border-white/20 p-3 sm:p-4 shadow-2xl">
                    <div className="flex items-center gap-1.5 mb-3 px-1">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                      <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                      <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
                      <span className="ml-3 h-4 flex-1 rounded-full bg-white/10" />
                    </div>
                    <div className="relative h-[240px] sm:h-[340px] rounded-2xl overflow-hidden">
                      <AnimatePresence>
                        <motion.img
                          key={index}
                          src={dashboardImages[index]}
                          alt="Product dashboard preview"
                          className="absolute inset-0 h-full w-full object-cover"
                          initial={{ opacity: 0, scale: 1.06 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.6 }}
                        />
                      </AnimatePresence>
                    </div>
                    <div className="flex justify-center gap-1.5 mt-3">
                      {dashboardImages.map((_, i) => (
                        <button
                          key={i}
                          aria-label={`Show image ${i + 1}`}
                          onClick={() => setIndex(i)}
                          className={`h-1.5 rounded-full transition-all ${
                            i === index ? "w-6 bg-white" : "w-1.5 bg-white/40"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </Tilt>
            </motion.div>

            <div className="hm-float hidden sm:flex absolute -left-8 top-12 items-center gap-3 rounded-2xl bg-white text-slate-800 px-4 py-3 shadow-2xl">
              <span className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-600 grid place-items-center">
                <Check className="w-5 h-5" />
              </span>
              <div>
                <div className="text-xs text-slate-500">Fees collected</div>
                <div className="font-bold">₹4.2L today</div>
              </div>
            </div>

            <div className="hm-float2 hidden sm:flex absolute -right-4 bottom-16 items-center gap-3 rounded-2xl bg-white text-slate-800 px-4 py-3 shadow-2xl">
              <span className="w-9 h-9 rounded-xl bg-purple-100 text-purple-600 grid place-items-center">
                <GraduationCap className="w-5 h-5" />
              </span>
              <div>
                <div className="text-xs text-slate-500">Mock test attempts</div>
                <div className="font-bold">1,280 live</div>
              </div>
            </div>

            <div className="hm-float hidden md:flex absolute left-10 -bottom-6 items-center gap-3 rounded-2xl bg-white text-slate-800 px-4 py-3 shadow-2xl">
              <span className="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-600 grid place-items-center">
                <Receipt className="w-5 h-5" />
              </span>
              <div>
                <div className="text-xs text-slate-500">GST invoices</div>
                <div className="font-bold">312 generated</div>
              </div>
            </div>
          </motion.div>
        </div>

        <a
          href="#products"
          aria-label="Scroll down"
          className="hm-bounce hidden md:grid absolute bottom-20 left-1/2 -translate-x-1/2 w-9 h-9 place-items-center rounded-full border border-white/30 text-white/80 hover:bg-white/10"
        >
          <ChevronDown className="w-5 h-5" />
        </a>
      </section>

      {/* ================= STATS (overlapping hero) ================= */}
      <section className="relative z-20 px-6 md:px-12 -mt-14">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-px rounded-3xl overflow-hidden bg-slate-200/70 shadow-2xl shadow-blue-900/10 border border-white">
          {stats.map((item) => (
            <div key={item.label} className="bg-white/95 backdrop-blur px-4 py-5 text-center">
              <h3 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-[#0B3C5D] to-[#2EC4B6] bg-clip-text text-transparent">
                <Counter value={item.value} suffix={item.suffix} />
              </h3>
              <p className="mt-1 text-sm text-slate-500">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= MARQUEE ================= */}
      <section className="py-8 overflow-hidden space-y-3">
        <div className="flex w-max hm-marquee">
          {[...marqueeA, ...marqueeA, ...marqueeA, ...marqueeA].map((m, i) => (
            <span
              key={i}
              className="mx-3 inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white border border-slate-200 text-sm font-semibold text-slate-600 whitespace-nowrap"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
              {m}
            </span>
          ))}
        </div>
        <div className="flex w-max hm-marquee-r">
          {[...marqueeB, ...marqueeB, ...marqueeB, ...marqueeB].map((m, i) => (
            <span
              key={i}
              className="mx-3 inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#0B3C5D] text-sm font-semibold text-white whitespace-nowrap"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-yellow-300" />
              {m}
            </span>
          ))}
        </div>
      </section>

      {/* ================= PRODUCTS ================= */}
      <section id="products" className="relative px-6 md:px-12 py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeUp}>
            <SectionHead
              eyebrow="Our Products"
              title="One company, many products"
              sub="Pick a ready-to-use product, or ask us to build something new."
            />
          </motion.div>

          <div className="flex gap-2 overflow-x-auto pb-2 md:justify-center [scrollbar-width:none]">
            {products.map((x, i) => (
              <button
                key={x.id}
                onClick={() => {
                  setTab(i);
                  setAuto(false);
                }}
                className={`relative shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold border overflow-hidden transition ${
                  i === tab
                    ? "bg-[#0B3C5D] text-white border-[#0B3C5D] shadow-lg"
                    : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
                }`}
              >
                <x.icon className="w-4 h-4" style={i === tab ? { color: x.accent } : undefined} />
                {x.short}
                {i === tab && auto && (
                  <motion.span
                    key={`pg-${tab}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 7, ease: "linear" }}
                    className="absolute bottom-0 left-0 right-0 h-[3px] origin-left"
                    style={{ background: x.accent }}
                  />
                )}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              className="mt-6 grid lg:grid-cols-2 gap-8 items-center rounded-3xl border border-slate-100 bg-gradient-to-br from-slate-50 to-white p-5 md:p-8 shadow-sm"
            >
              <div>
                <span
                  className="inline-block px-3 py-1 rounded-full text-xs font-bold"
                  style={{ background: `${p.accent}33`, color: "#0F172A" }}
                >
                  {p.tag}
                </span>
                <h3 className="mt-4 text-2xl md:text-3xl font-extrabold">{p.name}</h3>
                <p className="mt-3 text-slate-600 leading-relaxed">{p.desc}</p>

                <ul className="mt-6 space-y-3">
                  {p.features.map((f, i) => (
                    <motion.li
                      key={f}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + i * 0.07 }}
                      className="flex gap-3 text-sm text-slate-700"
                    >
                      <span
                        className="mt-0.5 w-5 h-5 shrink-0 rounded-full grid place-items-center text-white"
                        style={{ background: p.accent }}
                      >
                        <Check className="w-3 h-3" />
                      </span>
                      {f}
                    </motion.li>
                  ))}
                </ul>

                <div className="mt-8 flex gap-3 flex-wrap">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0B3C5D] text-white font-semibold hover:bg-[#0E4D75] hover:shadow-lg transition"
                  >
                    Request Demo <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href="#contact"
                    className="px-6 py-3 rounded-xl border border-slate-200 font-semibold text-slate-700 hover:bg-slate-50 transition"
                  >
                    Get Pricing
                  </a>
                </div>
              </div>

              <div className="relative">
                <div
                  className="absolute -inset-3 rounded-3xl blur-2xl opacity-30"
                  style={{ background: p.accent }}
                />
                <Tilt className="relative">
                  <Mock p={p} />
                </Tilt>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ================= BENTO FEATURES ================= */}
      <section className="px-6 md:px-12 py-12 md:py-16 bg-[#F7FAFF]">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeUp}>
            <SectionHead
              eyebrow="Platform"
              title="Built on a solid foundation"
              sub="Every product we ship shares the same secure, scalable core."
            />
          </motion.div>

          <div className="grid md:grid-cols-6 gap-4">
            {bento.map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className={b.span}
              >
                <Spot
                  className={`h-full rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-shadow ${
                    b.big ? "bg-gradient-to-br from-[#0B3C5D] to-[#0E7490] text-white" : "bg-white"
                  }`}
                  color={b.big ? "rgba(255,255,255,0.14)" : "rgba(46,196,182,0.16)"}
                >
                  <div className="p-5 h-full flex items-start gap-4">
                    <span
                      className={`w-11 h-11 shrink-0 rounded-xl grid place-items-center ${
                        b.big ? "bg-white/15 text-cyan-200" : "bg-cyan-50 text-cyan-600"
                      }`}
                    >
                      <b.icon className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                    <h3 className="font-bold">{b.title}</h3>
                    <p
                      className={`mt-1 text-sm leading-relaxed ${
                        b.big ? "text-white/80" : "text-slate-600"
                      }`}
                    >
                      {b.desc}
                    </p>
                    </div>
                  </div>
                </Spot>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= INDUSTRIES ================= */}
      <section className="px-6 md:px-12 py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeUp}>
            <SectionHead
              eyebrow="Who we serve"
              title="Software for every kind of business"
              sub="From a single shop to a multi-campus institute."
            />
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {industries.map((x, i) => (
              <motion.div
                key={x.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                whileHover={{ y: -6 }}
              >
                <Spot className="rounded-2xl border border-slate-100 bg-slate-50/60 hover:bg-white hover:shadow-xl transition">
                  <div className="p-4 flex items-center gap-4">
                    <span className="w-11 h-11 shrink-0 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 text-white grid place-items-center group-hover:rotate-6 group-hover:scale-110 transition">
                      <x.icon className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-bold">{x.title}</h3>
                      <p className="text-sm text-slate-500 mt-0.5">{x.desc}</p>
                    </div>
                  </div>
                </Spot>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SERVICES ================= */}
      <section className="px-6 md:px-12 py-12 md:py-16 bg-[#F7FAFF]">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeUp}>
            <SectionHead
              eyebrow="Services"
              title="Our Software Solutions"
              sub="Custom-built systems tailored to your business needs"
            />
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                whileHover={{ y: -8 }}
                className="relative rounded-2xl overflow-hidden group bg-white border border-slate-100 shadow-sm hover:shadow-xl transition-shadow"
              >
                <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-purple-400 to-cyan-400 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
                <div className="p-5 flex gap-4 sm:block">
                  <span className="w-11 h-11 shrink-0 rounded-xl bg-purple-50 text-purple-500 grid place-items-center group-hover:bg-purple-500 group-hover:text-white group-hover:rotate-6 transition">
                    <item.icon className="w-5 h-5" />
                  </span>
                  <div className="min-w-0 sm:mt-4">
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="text-slate-600 mt-1 text-sm">{item.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PROCESS ================= */}
      <section className="px-6 md:px-12 py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeUp}>
            <SectionHead eyebrow="How we work" title="Our Development Process" />
          </motion.div>

          <div ref={procRef} className="relative grid md:grid-cols-5 gap-5 md:gap-8">
            <div className="hidden md:block absolute top-8 left-[10%] right-[10%] h-[2px] bg-slate-100 overflow-hidden rounded-full">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={procIn ? { scaleX: 1 } : {}}
                transition={{ duration: 1.6, ease: "easeInOut" }}
                className="h-full origin-left bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-400"
              />
            </div>
            {steps.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                animate={procIn ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.25 }}
                className="relative flex items-center gap-4 md:block md:text-center group"
              >
                <div className="relative shrink-0 md:mx-auto w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-white border border-slate-200 shadow-md grid place-items-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white group-hover:-translate-y-1 transition">
                  <s.icon className="w-7 h-7" />
                  <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-[#0B3C5D] text-white text-xs grid place-items-center">
                    {i + 1}
                  </span>
                </div>
                <div>
                  <div className="md:mt-4 font-semibold">{s.title}</div>
                  <p className="mt-1 text-sm text-slate-500">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= WORK WITH US ================= */}
      <section className="relative px-6 md:px-12 py-12 md:py-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-white via-purple-50 to-blue-50" />
        <div className="hm-aurora absolute w-[500px] h-[500px] bg-purple-300/30 blur-[140px] rounded-full -top-32 -left-32" />
        <div className="hm-aurora2 absolute w-[400px] h-[400px] bg-cyan-300/30 blur-[140px] rounded-full -bottom-32 -right-32" />

        <div className="relative z-10 max-w-6xl mx-auto">
          <motion.div {...fadeUp}>
            <SectionHead
              eyebrow="Ways to work together"
              title="Start the way that suits you"
              sub="Use a ready product, extend it, or build something new."
            />
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 items-stretch">
            {models.map((m, i) => (
              <motion.div
                key={m.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -8 }}
                className={`relative rounded-3xl p-6 flex flex-col ${
                  m.featured
                    ? "bg-gradient-to-br from-[#0B3C5D] to-[#0E7490] text-white shadow-2xl md:scale-105"
                    : "bg-white/80 backdrop-blur border border-white shadow-lg"
                }`}
              >
                {m.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-yellow-300 text-[#0B3C5D] text-xs font-bold">
                    Most chosen
                  </span>
                )}
                <h3 className="text-xl font-extrabold">{m.title}</h3>
                <p className={`mt-2 text-sm ${m.featured ? "text-white/80" : "text-slate-600"}`}>
                  {m.desc}
                </p>
                <ul className="mt-4 space-y-2.5 flex-1">
                  {m.points.map((pt) => (
                    <li key={pt} className="flex items-center gap-3 text-sm">
                      <span
                        className={`w-5 h-5 rounded-full grid place-items-center ${
                          m.featured ? "bg-white/20" : "bg-cyan-100 text-cyan-700"
                        }`}
                      >
                        <Check className="w-3 h-3" />
                      </span>
                      {pt}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className={`mt-6 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold transition ${
                    m.featured
                      ? "bg-white text-blue-700 hover:scale-105"
                      : "bg-[#0B3C5D] text-white hover:bg-[#0E4D75]"
                  }`}
                >
                  {m.cta} <ArrowRight className="w-4 h-4" />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= WHY US ================= */}
      <section className="px-6 md:px-12 py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeUp}>
            <SectionHead
              eyebrow="Why us"
              title="Why Choose Us"
              sub="We build scalable, secure and high-performance software designed for real business growth."
            />
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {why.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
              >
                <Spot
                  className="rounded-2xl border border-slate-100 bg-white shadow-sm hover:shadow-2xl hover:-translate-y-2 transition duration-300"
                  color="rgba(192,132,252,0.16)"
                >
                  <div className="absolute top-0 left-0 w-full h-[3px] bg-[rgb(192,132,252)] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
                  <div className="p-5 flex gap-4 sm:block">
                    <item.icon className="w-6 h-6 shrink-0 text-purple-500" />
                    <div className="min-w-0 sm:mt-3">
                    <h3 className="font-semibold group-hover:text-purple-500 transition">
                      {item.title}
                    </h3>
                    <p className="text-slate-600 mt-1 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </Spot>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TECH STACK ================= */}
      <section className="px-6 md:px-12 py-12 md:py-14 bg-[#06243A] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.05] bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-[size:40px_40px]" />
        <div className="relative max-w-5xl mx-auto">
          <motion.div {...fadeUp}>
            <SectionHead
              light
              eyebrow="Technology"
              title="Tools we trust"
              sub="Proven, modern technologies behind everything we ship."
            />
          </motion.div>
          <div className="flex flex-wrap justify-center gap-3">
            {stack.map((t, i) => (
              <motion.span
                key={t}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                whileHover={{ y: -4, scale: 1.08 }}
                className="px-5 py-2 rounded-full bg-white/10 border border-white/15 text-sm font-medium backdrop-blur hover:bg-white/20 cursor-default"
              >
                {t}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="px-6 md:px-12 py-12 md:py-16 bg-[#F7FAFF]">
        <div className="max-w-3xl mx-auto">
          <motion.div {...fadeUp}>
            <SectionHead eyebrow="FAQ" title="Questions we hear often" />
          </motion.div>

          <div className="space-y-3">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <div
                  key={f.q}
                  className={`rounded-2xl bg-white border transition ${
                    isOpen ? "border-blue-200 shadow-md" : "border-slate-100"
                  }`}
                >
                  <button
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left px-5 py-4 font-semibold"
                  >
                    {f.q}
                    <span className="shrink-0 w-7 h-7 rounded-full bg-blue-50 text-blue-600 grid place-items-center">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 text-sm text-slate-600 leading-relaxed">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <section
        id="contact"
        className="relative px-6 md:px-12 py-14 md:py-20 bg-gradient-to-br from-[#06243A] via-[#0B3C5D] to-[#0E7490] text-white overflow-hidden"
      >
        <div className="absolute inset-0 opacity-[0.06] bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-[size:40px_40px]" />
        <div className="hm-aurora absolute w-[400px] h-[400px] bg-cyan-400/25 blur-[120px] rounded-full -top-24 -right-24" />
        <div className="hm-aurora2 absolute w-[400px] h-[400px] bg-purple-500/25 blur-[120px] rounded-full -bottom-24 -left-24" />

        <div className="relative z-10 max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div {...fadeUp}>
            <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
              Let’s Build Something Amazing
            </h2>
            <p className="mt-4 text-white/85 text-lg">
              Start with a ready product or turn your idea into a powerful, scalable one. Tell
              us what you need and we will get back to you.
            </p>

            <div className="mt-8 space-y-4 text-sm">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-white/10 grid place-items-center">
                  <Mail className="w-5 h-5" />
                </span>
                hello@yourcompany.com
              </div>
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-white/10 grid place-items-center">
                  <Phone className="w-5 h-5" />
                </span>
                +91 00000 00000
              </div>
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-white/10 grid place-items-center">
                  <MapPin className="w-5 h-5" />
                </span>
                Your city, India
              </div>
            </div>
          </motion.div>

          <motion.div {...fadeUp} className="rounded-3xl bg-white text-slate-800 p-5 md:p-7 shadow-2xl">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="ok"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-10"
                >
                  <span className="mx-auto w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 grid place-items-center">
                    <Check className="w-8 h-8" />
                  </span>
                  <h3 className="mt-5 text-xl font-bold">Thank you!</h3>
                  <p className="mt-2 text-slate-600 text-sm">
                    We received your message and will reply soon.
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    className="mt-6 text-sm font-semibold text-blue-600 hover:underline"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={submit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-4"
                >
                  <h3 className="text-xl font-bold">Get a free demo or quote</h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <input
                      required
                      name="name"
                      placeholder="Your name"
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-cyan-500 focus:ring-4 focus:ring-cyan-100 transition"
                    />
                    <input
                      required
                      name="phone"
                      type="tel"
                      placeholder="Phone number"
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-cyan-500 focus:ring-4 focus:ring-cyan-100 transition"
                    />
                  </div>
                  <input
                    name="email"
                    type="email"
                    placeholder="Email address"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-cyan-500 focus:ring-4 focus:ring-cyan-100 transition"
                  />
                  <select
                    name="interest"
                    defaultValue=""
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none bg-white focus:border-cyan-500 focus:ring-4 focus:ring-cyan-100 transition"
                  >
                    <option value="" disabled>
                      I am interested in…
                    </option>
                    {products.map((x) => (
                      <option key={x.id} value={x.id}>
                        {x.name}
                      </option>
                    ))}
                  </select>
                  <textarea
                    name="message"
                    rows={4}
                    placeholder="Tell us about your requirement"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-cyan-500 focus:ring-4 focus:ring-cyan-100 transition resize-none"
                  />
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#0B3C5D] to-[#0E7490] text-white font-semibold hover:shadow-xl hover:scale-[1.02] transition"
                  >
                    Send Message <Send className="w-4 h-4" />
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </div>
  );
}