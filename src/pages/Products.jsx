import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, MotionConfig } from "framer-motion";
import {
  ArrowRight,
  Check,
  Cpu,
  GraduationCap,
  Layers,
  Minus,
  Plus,
  Receipt,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* DATA                                                                */
/* ------------------------------------------------------------------ */

const products = [
  {
    id: "erp",
    name: "College & Business ERP",
    short: "ERP",
    icon: Cpu,
    accent: "#2EC4B6",
    link: "/products/erp",
    fit: "For schools, colleges and institutes",
    title: "Run the whole institute from one place",
    desc: "Admissions, classes, attendance, fees, exams and payroll share the same records, and each person sees only what their role needs.",
    features: [
      "Admissions to certificates in one system",
      "Separate access for admin, staff, teachers, students and parents",
      "Fees, receipts, payroll and reports included",
      "Turn modules on or off as you need them",
    ],
    hint: "Switch roles to see how the view changes",
    Demo: ErpDemo,
  },
  {
    id: "billing",
    name: "Billing & GST Software",
    short: "Billing",
    icon: Receipt,
    accent: "#818CF8",
    link: "/products/billing",
    fit: "For shops, distributors and service businesses",
    title: "Make a GST invoice in seconds",
    desc: "Add items and the tax works itself out. Stock, party ledgers and GST reports stay up to date with every bill.",
    features: [
      "GST invoices, quotes and purchase bills",
      "Stock levels, reorder alerts and party ledgers",
      "Barcode printing and thermal receipts",
      "Sales, tax and profit reports",
    ],
    hint: "Change a quantity and watch the GST update",
    Demo: BillingDemo,
  },
  {
    id: "test",
    name: "Test Series Platform",
    short: "Test Series",
    icon: GraduationCap,
    accent: "#C084FC",
    link: "/products/mocktest",
    fit: "For coaching centres and test prep",
    title: "Mock tests that feel like the real exam",
    desc: "Timed papers with sections and negative marking. Results, ranks and topic analysis are ready as soon as a student submits.",
    features: [
      "Timed tests with a section and question palette",
      "Automatic evaluation, rank list and topic analysis",
      "Question bank with bilingual support",
      "Works on phones, tablets and desktops",
    ],
    hint: "Answer the question to see it marked",
    Demo: TestDemo,
  },
];

const compare = [
  { label: "Best for", values: ["Schools, colleges, institutes", "Shops, distributors, services", "Coaching and test prep"] },
  { label: "Main job", values: ["Admissions, fees, exams, payroll", "Invoices, stock, GST reports", "Tests, results, ranks"] },
  { label: "Who logs in", values: ["Admin, staff, teachers, students, parents", "Owner, billing staff", "Teachers, students"] },
  { label: "Your branding", values: [true, true, true] },
  { label: "Hosting available", values: [true, true, true] },
  { label: "Custom modules", values: [true, true, true] },
];

const customWork = [
  "Web dashboards, admin panels and APIs",
  "Android and iOS apps",
  "Payments, notifications and integrations",
  "Hosting, backups and ongoing support",
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.5 },
};

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500";

/* ------------------------------------------------------------------ */
/* PRODUCT DEMOS (sample data)                                         */
/* ------------------------------------------------------------------ */

function Window({ title, children }) {
  return (
    <div className="rounded-2xl bg-slate-900 text-white border border-white/10 shadow-2xl overflow-hidden">
      <div className="flex items-center justify-between gap-3 px-5 py-3 border-b border-white/10 text-xs text-slate-400">
        <span className="truncate">{title}</span>
        <span className="shrink-0">Sample data</span>
      </div>
      <div className="p-5 min-h-[340px]">{children}</div>
    </div>
  );
}

const roles = {
  Admin: {
    heading: "Today at the institute",
    rows: [
      ["New admissions", "14"],
      ["Fees collected", "₹4,20,000"],
      ["Staff present", "46 of 48"],
      ["Certificates to approve", "3"],
    ],
  },
  Teacher: {
    heading: "Your classes",
    rows: [
      ["BCA 2nd year, 9:00", "Attendance done"],
      ["BCA 3rd year, 11:00", "Mark attendance"],
      ["Internal marks", "12 left to enter"],
      ["Leave balance", "6 days"],
    ],
  },
  Parent: {
    heading: "Riya, BCA 2nd year",
    rows: [
      ["Attendance this month", "92%"],
      ["Next fee due", "₹18,500 on 10 Jan"],
      ["Last exam", "78 of 100"],
      ["New notices", "2"],
    ],
  },
};

function ErpDemo({ accent }) {
  const [role, setRole] = useState("Admin");
  const view = roles[role];
  return (
    <Window title="Institute ERP">
      <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-white/5" role="group" aria-label="View as">
        {Object.keys(roles).map((r) => (
          <button
            key={r}
            type="button"
            aria-pressed={r === role}
            onClick={() => setRole(r)}
            className={`py-2 rounded-lg text-sm font-semibold transition-colors ${focusRing} ${
              r === role ? "text-slate-900" : "text-slate-300 hover:text-white"
            }`}
            style={r === role ? { background: accent } : undefined}
          >
            {r}
          </button>
        ))}
      </div>
      <h3 className="mt-6 text-lg font-bold">{view.heading}</h3>
      <dl className="mt-2 divide-y divide-white/10">
        {view.rows.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4 py-3 text-sm">
            <dt className="text-slate-400">{k}</dt>
            <dd className="font-semibold text-right tabular-nums">{v}</dd>
          </div>
        ))}
      </dl>
    </Window>
  );
}

const rupees = (n) =>
  "₹" + n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function BillingDemo({ accent }) {
  const [items, setItems] = useState([
    { name: "Wireless keyboard", price: 850, qty: 2 },
    { name: "USB-C cable", price: 240, qty: 5 },
  ]);
  const change = (i, by) =>
    setItems((list) =>
      list.map((x, n) => (n === i ? { ...x, qty: Math.min(99, Math.max(0, x.qty + by)) } : x))
    );
  const subtotal = items.reduce((sum, x) => sum + x.price * x.qty, 0);
  const halfTax = subtotal * 0.09;

  const stepBtn = `w-8 h-8 grid place-items-center rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-40 transition-colors ${focusRing}`;

  return (
    <Window title="New tax invoice">
      <ul className="divide-y divide-white/10">
        {items.map((x, i) => (
          <li key={x.name} className="flex items-center justify-between gap-4 pb-4 pt-4 first:pt-0">
            <div className="min-w-0">
              <div className="font-semibold text-sm">{x.name}</div>
              <div className="text-xs text-slate-400 mt-0.5 tabular-nums">{rupees(x.price)} each</div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button type="button" className={stepBtn} disabled={x.qty === 0} onClick={() => change(i, -1)} aria-label={`Remove one ${x.name}`}>
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-8 text-center text-sm font-bold tabular-nums">{x.qty}</span>
              <button type="button" className={stepBtn} disabled={x.qty === 99} onClick={() => change(i, 1)} aria-label={`Add one ${x.name}`}>
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </li>
        ))}
      </ul>
      <dl className="mt-2 pt-4 border-t border-white/10 space-y-2 text-sm tabular-nums" aria-live="polite">
        {[
          ["Subtotal", subtotal],
          ["CGST 9%", halfTax],
          ["SGST 9%", halfTax],
        ].map(([k, v]) => (
          <div key={k} className="flex justify-between">
            <dt className="text-slate-400">{k}</dt>
            <dd>{rupees(v)}</dd>
          </div>
        ))}
        <div className="flex justify-between items-center !mt-4 rounded-xl px-4 py-3 text-slate-900 font-bold" style={{ background: accent }}>
          <dt>Total</dt>
          <dd className="text-lg">{rupees(subtotal + halfTax * 2)}</dd>
        </div>
      </dl>
    </Window>
  );
}

const options = ["40 km/h", "48 km/h", "50 km/h", "60 km/h"];
const answer = 1;

function TestDemo({ accent }) {
  const [picked, setPicked] = useState(null);
  const done = picked !== null;
  const right = picked === answer;

  return (
    <Window title="Quantitative aptitude, question 4 of 10">
      <p className="font-semibold leading-relaxed">
        A bus goes to a town at 40 km/h and returns by the same road at 60 km/h. What is its
        average speed?
      </p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        {options.map((o, i) => {
          let look = "border-white/15 hover:bg-white/10";
          if (done && i === answer) look = "border-emerald-400 bg-emerald-400/15";
          else if (done && i === picked) look = "border-red-400 bg-red-400/15";
          else if (done) look = "border-white/10 text-slate-400";
          return (
            <button
              key={o}
              type="button"
              disabled={done}
              onClick={() => setPicked(i)}
              className={`text-left px-4 py-3 rounded-xl border text-sm font-medium transition-colors ${focusRing} ${look}`}
            >
              {o}
            </button>
          );
        })}
      </div>
      <div className="mt-4 min-h-[44px] flex items-center justify-between gap-4 text-sm" aria-live="polite">
        {done ? (
          <>
            <span className="text-slate-300">
              <strong className="text-white">{right ? "Correct, +4." : "Not quite, −1."}</strong>{" "}
              2 × 40 × 60 ÷ 100 = 48
            </span>
            <button type="button" onClick={() => setPicked(null)} className={`shrink-0 underline underline-offset-4 rounded ${focusRing}`}>
              Try again
            </button>
          </>
        ) : (
          <span className="text-slate-400">+4 for a right answer, −1 for a wrong one</span>
        )}
      </div>
      <div className="mt-4 pt-4 border-t border-white/10 grid grid-cols-10 gap-1.5" aria-hidden="true">
        {Array.from({ length: 10 }, (_, i) => {
          const filled = i < 3 || (i === 3 && done);
          return (
            <span
              key={i}
              className={`h-7 grid place-items-center rounded-md text-xs font-semibold ${
                filled ? "text-slate-900" : "bg-white/10 text-slate-300"
              } ${i === 3 ? "ring-2 ring-white" : ""}`}
              style={filled ? { background: accent } : undefined}
            >
              {i + 1}
            </span>
          );
        })}
      </div>
    </Window>
  );
}

/* ------------------------------------------------------------------ */
/* PAGE                                                                */
/* ------------------------------------------------------------------ */

function ProductSection({ p, flip }) {
  const { Demo } = p;
  return (
    <section id={p.id} className={`scroll-mt-16 px-6 md:px-12 py-20 md:py-24 ${flip ? "bg-white" : ""}`}>
      <motion.div {...fadeUp} className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className={`min-w-0 ${flip ? "lg:order-2" : ""}`}>
          <div className="flex items-center gap-3">
            <span className="w-11 h-11 shrink-0 rounded-xl grid place-items-center text-[#06243A]" style={{ background: p.accent }}>
              <p.icon className="w-5 h-5" />
            </span>
            <div>
              <div className="font-bold">{p.name}</div>
              <div className="text-sm text-slate-600">{p.fit}</div>
            </div>
          </div>
          <h2 className="mt-6 text-3xl md:text-4xl font-extrabold tracking-tight text-balance">{p.title}</h2>
          <p className="mt-4 text-slate-600 leading-relaxed max-w-xl">{p.desc}</p>
          <ul className="mt-6 space-y-3">
            {p.features.map((f) => (
              <li key={f} className="flex gap-3 text-slate-700">
                <Check className="w-5 h-5 mt-0.5 shrink-0 text-[#0E7490]" />
                {f}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to={p.link}
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0B3C5D] text-white font-semibold hover:bg-[#0E4D75] transition-colors ${focusRing}`}
            >
              See {p.short} details <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className={`px-6 py-3 rounded-xl border border-slate-300 font-semibold text-slate-700 hover:bg-slate-100 transition-colors ${focusRing}`}
            >
              Request a demo
            </Link>
          </div>
        </div>

        <div className="min-w-0">
          <Demo accent={p.accent} />
          <p className="mt-4 text-center text-sm text-slate-600">{p.hint}</p>
        </div>
      </motion.div>
    </section>
  );
}

export default function Products() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-[#F7FAFF] text-[#0F172A] overflow-x-clip">
        {/* HERO */}
        <section className="px-6 md:px-12 pt-32 pb-32 text-white bg-gradient-to-br from-[#06243A] via-[#0B3C5D] to-[#0E7490]">
          <div className="max-w-7xl mx-auto">
            <h1 className="max-w-3xl text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight text-balance">
              Software you can start using now
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-white/80 leading-relaxed">
              Three ready products for institutes, shops and coaching centres. Try a small piece of
              each one below, or ask us to build something of your own.
            </p>
          </div>
        </section>

        {/* JUMP LINKS */}
        <nav aria-label="Products on this page" className="relative z-10 px-6 md:px-12 -mt-16">
          <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-px rounded-2xl overflow-hidden bg-slate-200 shadow-xl shadow-blue-900/10">
            {[...products, { id: "custom", short: "Custom build", icon: Layers, fit: "For everything else" }].map((x) => (
              <a
                key={x.id}
                href={`#${x.id}`}
                className="bg-white p-5 md:p-6 hover:bg-cyan-50 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-cyan-500"
              >
                <x.icon className="w-6 h-6 text-[#0E7490]" />
                <div className="mt-3 font-bold">{x.short}</div>
                <div className="mt-1 text-sm text-slate-600">{x.fit}</div>
              </a>
            ))}
          </div>
        </nav>

        {products.map((p, i) => (
          <ProductSection key={p.id} p={p} flip={i % 2 === 1} />
        ))}

        {/* COMPARE */}
        <section className="px-6 md:px-12 py-20 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">Which one fits you?</h2>
            <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200" tabIndex={0} role="region" aria-label="Product comparison">
              <table className="w-full min-w-[720px] text-left text-sm">
                <thead className="bg-[#0B3C5D] text-white">
                  <tr>
                    <td className="px-5 py-4 w-1/5" />
                    {products.map((p) => (
                      <th key={p.id} scope="col" className="px-5 py-4 text-base font-bold">{p.short}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {compare.map((row) => (
                    <tr key={row.label}>
                      <th scope="row" className="px-5 py-4 font-semibold align-top">{row.label}</th>
                      {row.values.map((v, i) => (
                        <td key={i} className="px-5 py-4 text-slate-600 align-top">
                          {v === true ? <Check className="w-5 h-5 text-[#0E7490]" role="img" aria-label="Yes" /> : v}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* CUSTOM BUILD */}
        <section id="custom" className="scroll-mt-16 px-6 md:px-12 py-20 md:py-24 text-white bg-gradient-to-br from-[#06243A] via-[#0B3C5D] to-[#0E7490]">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-balance">
                Need something these don’t cover?
              </h2>
              <p className="mt-4 text-lg text-white/80 leading-relaxed max-w-xl">
                We can add modules to a ready product, or design and build a new one around the way
                you work.
              </p>
              <Link
                to="/contact"
                className={`mt-8 inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white text-[#0B3C5D] font-semibold hover:bg-cyan-50 transition-colors ${focusRing}`}
              >
                Tell us what you need <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <ul className="divide-y divide-white/15 border-y border-white/15">
              {customWork.map((c) => (
                <li key={c} className="flex gap-3 py-4 font-medium">
                  <Check className="w-5 h-5 mt-0.5 shrink-0 text-cyan-300" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </MotionConfig>
  );
}
