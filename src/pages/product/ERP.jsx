import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, MotionConfig } from "framer-motion";
import {
  ArrowRight,
  Award,
  Banknote,
  BarChart3,
  Bell,
  BookOpen,
  Building2,
  Bus,
  CalendarClock,
  CalendarDays,
  CalendarOff,
  Check,
  ChevronDown,
  ClipboardCheck,
  DoorOpen,
  FileQuestionMark,
  FileText,
  Fingerprint,
  Gift,
  GraduationCap,
  House,
  IdCard,
  IndianRupee,
  Library,
  ListChecks,
  Megaphone,
  MessageCircle,
  NotebookPen,
  Package,
  Presentation,
  Send,
  ShieldCheck,
  UserCheck,
  UserPlus,
  Users,
  Video,
  Wallet,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* DATA                                                                */
/* ------------------------------------------------------------------ */

/* live page where visitors request a demo and free trial */
const DEMO_URL = "https://vaida.pythonanywhere.com/erp/demo";

const trial = ["No payment needed", "Up to 100 students", "1000 free SMS / WhatsApp", "Keep all data when you buy"];

const moduleGroups = [
  {
    name: "Students & admissions",
    icon: GraduationCap,
    items: [
      { name: "Admissions & Enquiries", icon: UserPlus },
      { name: "Students", icon: Users },
      { name: "Attendance", icon: ClipboardCheck },
      { name: "Certificates & ID Cards", icon: IdCard },
    ],
  },
  {
    name: "Teaching",
    icon: Presentation,
    items: [
      { name: "Courses & Subjects", icon: BookOpen },
      { name: "Faculty & Assignment", icon: UserCheck },
      { name: "Timetable", icon: CalendarClock },
      { name: "Homework & Assignments", icon: NotebookPen },
      { name: "Online Classes", icon: Video },
    ],
  },
  {
    name: "Exams & reports",
    icon: FileText,
    items: [
      { name: "Question Papers", icon: FileQuestionMark },
      { name: "Examinations & Results", icon: Award },
      { name: "Quizzes", icon: ListChecks },
      { name: "Reports & Analytics", icon: BarChart3 },
    ],
  },
  {
    name: "Fees & staff",
    icon: Wallet,
    items: [
      { name: "Fees", icon: IndianRupee },
      { name: "Payroll & HR", icon: Banknote },
      { name: "Staff Attendance", icon: Fingerprint },
      { name: "Leave Management", icon: CalendarOff },
      { name: "User Access", icon: ShieldCheck },
    ],
  },
  {
    name: "Campus",
    icon: Building2,
    items: [
      { name: "Library", icon: Library },
      { name: "Inventory & Assets", icon: Package },
      { name: "Transport", icon: Bus },
      { name: "Gate Pass", icon: DoorOpen },
    ],
  },
  {
    name: "Communication",
    icon: MessageCircle,
    items: [
      { name: "Parent Portal", icon: House },
      { name: "Notices & Announcements", icon: Megaphone },
      { name: "Events & Calendar", icon: CalendarDays },
      { name: "Messages", icon: Send },
    ],
  },
];

const students = [
  { roll: 21, name: "Aarav Sharma", tint: "bg-violet-200 text-violet-900" },
  { roll: 22, name: "Diya Patel", tint: "bg-amber-200 text-amber-900" },
  { roll: 23, name: "Kabir Khan", tint: "bg-sky-200 text-sky-900" },
  { roll: 24, name: "Riya Verma", tint: "bg-rose-200 text-rose-900" },
  { roll: 25, name: "Sana Joseph", tint: "bg-emerald-200 text-emerald-900" },
];

const journey = [
  {
    step: "Admission",
    icon: UserPlus,
    title: "The form is filled once",
    desc: "Details and documents entered at admission become the student’s record. Nobody types them again.",
    Screen: AdmissionScreen,
  },
  {
    step: "Classes",
    icon: ClipboardCheck,
    title: "Classes and attendance follow",
    desc: "The student appears in the right timetable and register, and teachers mark attendance from there.",
    Screen: ClassesScreen,
  },
  {
    step: "Fees",
    icon: IndianRupee,
    title: "Fees are tracked to the rupee",
    desc: "Collect a payment, issue the receipt and see what is still due, all on the same record.",
    Screen: FeesScreen,
  },
  {
    step: "Exams",
    icon: FileText,
    title: "Marks turn into results",
    desc: "Teachers enter marks, results are generated, and students and parents see them when you publish.",
    Screen: ExamsScreen,
  },
  {
    step: "Certificate",
    icon: Award,
    title: "Certificates are ready to issue",
    desc: "Everything needed is already in the record, so the office only has to check and approve.",
    Screen: CertificateScreen,
  },
];

const people = [
  { icon: Building2, name: "Admin office", desc: "Fees, admissions, staff, reports" },
  { icon: Presentation, name: "Teachers", desc: "Attendance, marks, homework" },
  { icon: GraduationCap, name: "Students", desc: "Results, quizzes, timetable" },
  { icon: House, name: "Parents", desc: "Fees, attendance, notices" },
  { icon: Wallet, name: "HR & Payroll", desc: "Staff attendance, leave, salary slips" },
  { icon: Package, name: "Inventory", desc: "Stock, assets, issue and return" },
  { icon: Video, name: "Online classes", desc: "Zoom, Google Meet and YouTube live" },
  { icon: MessageCircle, name: "Messages", desc: "SMS, WhatsApp and email alerts" },
];

const steps = [
  {
    title: "Book a demo",
    desc: "Tell us your institution and the plan you like. We walk you through it live in 30 minutes.",
    Visual: DemoVisual,
  },
  {
    title: "Try it free for 14 days",
    desc: "We set it up with your classes and fees. Use every module of your plan with up to 100 students.",
    Visual: TrialVisual,
    featured: true,
  },
  {
    title: "Choose a plan",
    desc: "Pay online when you’re ready. Everything you added stays, and the trial limits go away.",
    Visual: PlanVisual,
  },
];

const faqs = [
  { q: "Do you charge per student?", a: "No. One price covers the whole institution, and there is no setup fee. Prices are plus 18% GST." },
  { q: "What happens to our data after the trial?", a: "When you buy a plan, everything you added during the trial stays. You don’t start again." },
  { q: "Will it carry our institute’s name and logo?", a: "Yes. Each institute gets its own branding and its own web address." },
  { q: "Can you add something specific to us?", a: "Yes. We can build extra modules and workflows on top of the ready product." },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.5 },
};

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A73A]";
const navy = "bg-[radial-gradient(120%_140%_at_100%_0%,#4A3D8F_0%,#1B1748_45%,#0F0D2E_100%)]";
const gold = "bg-gradient-to-br from-[#F4DC9B] to-[#D4A73A] text-[#1B1748]";
const section = "px-6 md:px-12 py-12 md:py-16";
const h2 = "text-3xl md:text-4xl font-extrabold tracking-tight text-balance text-[#1B1748]";

function DemoLink({ children, className = "" }) {
  return (
    <a
      href={DEMO_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold hover:brightness-105 transition ${gold} ${focusRing} ${className}`}
    >
      {children}
    </a>
  );
}

/* ------------------------------------------------------------------ */
/* INTERACTIVE PIECES (sample data)                                    */
/* ------------------------------------------------------------------ */

function Register() {
  /* most recently marked student is last, so the message preview follows the click */
  const [absent, setAbsent] = useState([23]);
  const toggle = (roll) =>
    setAbsent((a) => (a.includes(roll) ? a.filter((x) => x !== roll) : [...a, roll]));
  const n = absent.length;
  const present = students.length - n;
  const latest = students.find((s) => s.roll === absent[n - 1]);
  const ring = 2 * Math.PI * 26;

  return (
    <div className="relative">
      <div className="absolute -inset-6 rounded-[40px] bg-[#D4A73A]/20 blur-3xl" aria-hidden="true" />
      <div className="relative rounded-3xl overflow-hidden bg-white text-[#0F172A] shadow-2xl ring-1 ring-[#F4DC9B]/60">
        <div className={`flex items-center justify-between gap-4 px-5 py-2.5 ${gold}`}>
          <div className="min-w-0">
            <div className="font-extrabold leading-snug">BCA 2nd year, section A</div>
            <div className="text-sm font-medium">Attendance, 9:00 class</div>
          </div>
          <div className="relative w-12 h-12 shrink-0" aria-live="polite">
            <svg viewBox="0 0 64 64" className="w-full h-full -rotate-90" aria-hidden="true">
              <circle cx="32" cy="32" r="26" fill="none" stroke="#1B1748" strokeOpacity="0.18" strokeWidth="7" />
              <circle
                cx="32"
                cy="32"
                r="26"
                fill="none"
                stroke="#1B1748"
                strokeWidth="7"
                strokeDasharray={ring}
                strokeDashoffset={ring * (1 - present / students.length)}
                className="transition-[stroke-dashoffset] duration-500 motion-reduce:transition-none"
              />
            </svg>
            <span className="absolute inset-0 grid place-items-center text-xs font-extrabold tabular-nums">
              {present}/{students.length}
              <span className="sr-only"> present</span>
            </span>
          </div>
        </div>

        <ul className="p-1.5">
          {students.map((s) => {
            const away = absent.includes(s.roll);
            return (
              <li key={s.roll}>
                <button
                  type="button"
                  aria-pressed={!away}
                  aria-label={`${s.name}, ${away ? "absent" : "present"}`}
                  onClick={() => toggle(s.roll)}
                  className={`w-full flex items-center gap-3 px-3.5 py-1.5 rounded-xl text-left transition-colors ${focusRing} ${
                    away ? "bg-red-50" : "hover:bg-slate-50"
                  }`}
                >
                  <span className={`w-8 h-8 shrink-0 rounded-full grid place-items-center text-xs font-bold ${s.tint}`}>
                    {s.name.split(" ").map((w) => w[0]).join("")}
                  </span>
                  <span className="flex-1 min-w-0 flex items-baseline gap-2">
                    <span className="truncate text-[15px] sm:text-base font-semibold">{s.name}</span>
                    <span className="shrink-0 text-xs text-slate-600"><span className="hidden sm:inline">Roll </span>{s.roll}</span>
                  </span>
                  <span className="relative grid grid-cols-2 w-[76px] h-8 shrink-0 p-1 rounded-full bg-slate-200 text-sm font-bold">
                    <span
                      className={`absolute top-1 bottom-1 left-1 w-[34px] rounded-full shadow transition-all duration-200 motion-reduce:transition-none ${
                        away ? "translate-x-[34px] bg-red-700" : "bg-emerald-700"
                      }`}
                    />
                    <span className={`relative grid place-items-center ${away ? "text-slate-600" : "text-white"}`}>P</span>
                    <span className={`relative grid place-items-center ${away ? "text-white" : "text-slate-600"}`}>A</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="px-5 py-3 min-h-[124px] sm:min-h-[104px] bg-[#EEF7F0] border-t border-emerald-100" aria-live="polite">
          <div className="flex items-center gap-2 text-sm font-semibold text-emerald-900">
            {n === 0 ? <Check className="w-4 h-4" /> : <Bell className="w-4 h-4" />}
            {n === 0 ? "Everyone is here" : `${n} ${n === 1 ? "parent" : "parents"} will be notified`}
          </div>
          {latest ? (
            <motion.div
              key={latest.roll}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="mt-1.5 w-fit rounded-xl rounded-tl-sm bg-white px-3 py-1.5 text-sm shadow-sm"
            >
              <span className="block text-xs font-bold text-emerald-800">To {latest.name.split(" ")[0]}’s parent</span>
              {latest.name} was marked absent in the 9:00 class today.
            </motion.div>
          ) : (
            <p className="mt-2 text-sm text-slate-700">Full attendance, so no messages to send.</p>
          )}
        </div>
      </div>
      <p className="relative mt-2 text-center text-sm text-white/80">
        Tap a student to switch between present and absent. Sample data.
      </p>
    </div>
  );
}

/* one small screen per stage of the student journey */
function Sheet({ title, status, children }) {
  return (
    <div className="w-full max-w-md rounded-xl bg-white text-[#0F172A] p-5 shadow-xl">
      <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-200">
        <div className="font-bold">{title}</div>
        <span className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-900 text-xs font-bold">
          <Check className="w-3.5 h-3.5" /> {status}
        </span>
      </div>
      {children}
    </div>
  );
}

function AdmissionScreen() {
  return (
    <Sheet title="Admission form" status="Approved">
      <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
        {[["Student", "Riya Verma"], ["Roll number", "24"], ["Course", "BCA"], ["Section", "A"]].map(([k, v]) => (
          <div key={k} className="rounded-lg bg-slate-100 px-3 py-2">
            <dt className="text-xs text-slate-600">{k}</dt>
            <dd className="font-semibold">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-4 text-sm font-semibold">Documents verified</div>
      <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-700">
        {["Photo", "Marksheet", "ID proof"].map((d) => (
          <li key={d} className="flex items-center gap-1.5">
            <Check className="w-4 h-4 text-emerald-700" /> {d}
          </li>
        ))}
      </ul>
    </Sheet>
  );
}

const absentDays = [8, 17];
function ClassesScreen() {
  return (
    <Sheet title="Attendance this month" status="92%">
      <div className="mt-4 grid grid-cols-5 gap-2" role="img" aria-label="Present 23 of 25 days">
        {Array.from({ length: 25 }, (_, i) => (
          <span
            key={i}
            className={`h-7 rounded-md grid place-items-center text-xs font-semibold ${
              absentDays.includes(i) ? "bg-red-100 text-red-800" : "bg-[#F4DC9B] text-[#1B1748]"
            }`}
          >
            {absentDays.includes(i) ? "A" : "P"}
          </span>
        ))}
      </div>
      <p className="mt-3 text-sm text-slate-700">Present 23 of 25 days</p>
    </Sheet>
  );
}

function FeesScreen() {
  return (
    <Sheet title="Fee receipt" status="Paid">
      <dl className="mt-3 text-sm tabular-nums">
        {[["Tuition fee", "₹15,000"], ["Library fee", "₹2,000"], ["Exam fee", "₹1,500"]].map(([k, v]) => (
          <div key={k} className="flex justify-between py-2">
            <dt className="text-slate-600">{k}</dt>
            <dd className="font-semibold">{v}</dd>
          </div>
        ))}
        <div className="mt-2 pt-3 flex justify-between items-baseline border-t-2 border-dashed border-slate-300 font-bold">
          <dt>Total received</dt>
          <dd className="text-xl">₹18,500</dd>
        </div>
      </dl>
      <p className="mt-3 text-sm text-slate-600">Next instalment due 10 Jan</p>
    </Sheet>
  );
}

function ExamsScreen() {
  return (
    <Sheet title="Semester result" status="Published">
      <dl className="mt-4 space-y-4 text-sm">
        {[["Data Structures", 78], ["Database Systems", 84], ["Mathematics", 71]].map(([k, v]) => (
          <div key={k}>
            <div className="flex justify-between">
              <dt>{k}</dt>
              <dd className="font-bold tabular-nums">{v} of 100</dd>
            </div>
            <div className="mt-1.5 h-2.5 rounded-full bg-slate-200">
              <div className="h-full rounded-full bg-[#D4A73A]" style={{ width: `${v}%` }} />
            </div>
          </div>
        ))}
      </dl>
    </Sheet>
  );
}

function CertificateScreen() {
  return (
    <div className="w-full max-w-md rounded-xl bg-[#FDF8EC] text-[#1B1748] p-2 shadow-xl">
      <div className="rounded-lg border-2 border-[#D4A73A] px-5 py-6 text-center">
        <span className={`mx-auto w-12 h-12 rounded-full grid place-items-center ${gold}`}>
          <Award className="w-6 h-6" />
        </span>
        <div className="mt-3 text-xl font-extrabold">Bonafide Certificate</div>
        <p className="mt-2 text-sm leading-relaxed">
          This is to certify that <strong>Riya Verma</strong>, roll number 24, is a student of BCA,
          section A.
        </p>
        <div className="mt-5 pt-3 border-t border-[#D4A73A]/60 flex justify-between text-sm">
          <span>Approved by the office</span>
          <span className="font-bold">Ready to print</span>
        </div>
      </div>
    </div>
  );
}

function Journey() {
  const [at, setAt] = useState(0);
  const now = journey[at];
  const last = at === journey.length - 1;

  return (
    <div className="mt-8">
      <div className="relative grid grid-cols-5" role="group" aria-label="Stages of a student record">
        <div className="absolute top-6 left-[10%] right-[10%] h-1 -translate-y-1/2 rounded-full bg-slate-200">
          <div
            className="h-full rounded-full bg-[#D4A73A] transition-[width] duration-300 motion-reduce:transition-none"
            style={{ width: `${(at / (journey.length - 1)) * 100}%` }}
          />
        </div>
        {journey.map((j, i) => (
          <button
            key={j.step}
            type="button"
            aria-pressed={i === at}
            onClick={() => setAt(i)}
            className={`relative flex flex-col items-center gap-2 rounded-xl text-[11px] sm:text-base font-bold ${focusRing} ${
              i <= at ? "text-[#1B1748]" : "text-slate-600 hover:text-[#1B1748]"
            }`}
          >
            <span
              className={`w-12 h-12 rounded-full grid place-items-center transition-colors ${
                i <= at ? gold : "bg-white border-2 border-slate-200"
              } ${i === at ? "ring-4 ring-[#F4DC9B]/60" : ""}`}
            >
              <j.icon className="w-5 h-5" />
            </span>
            {j.step}
          </button>
        ))}
      </div>

      <div className="mt-8 rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-lg shadow-[#1B1748]/5 grid lg:grid-cols-2">
        <div className="p-6 md:p-10 flex flex-col justify-center" aria-live="polite">
          <h3 className="text-2xl md:text-3xl font-extrabold text-[#1B1748] text-balance">{now.title}</h3>
          <p className="mt-3 text-slate-600 leading-relaxed max-w-md">{now.desc}</p>
          <div className="mt-6 flex gap-3">
            <button
              type="button"
              onClick={() => setAt(last ? 0 : at + 1)}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1B1748] text-white font-semibold hover:bg-[#2A2466] transition-colors ${focusRing}`}
            >
              {last ? "Start again" : `Next: ${journey[at + 1].step}`}
              {!last && <ArrowRight className="w-4 h-4" />}
            </button>
            {at > 0 && !last && (
              <button
                type="button"
                onClick={() => setAt(at - 1)}
                className={`px-5 py-2.5 rounded-xl border border-slate-300 font-semibold text-slate-700 hover:bg-slate-50 transition-colors ${focusRing}`}
              >
                Back
              </button>
            )}
          </div>
        </div>
        <div className={`min-h-[410px] lg:min-h-[400px] p-5 md:p-8 flex flex-col items-center justify-center ${navy}`}>
          <motion.div
            key={at}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full flex justify-center"
          >
            <now.Screen />
          </motion.div>
          <p className="mt-4 text-sm text-white/75">Sample data</p>
        </div>
      </div>
    </div>
  );
}

/* small picture at the top of each "how to get started" card */
function DemoVisual() {
  return (
    <div className="flex items-center gap-4 text-[#1B1748]">
      <span className={`w-14 h-14 shrink-0 rounded-2xl grid place-items-center ${gold}`}>
        <Video className="w-7 h-7" />
      </span>
      <div>
        <div className="font-extrabold">Live walkthrough</div>
        <div className="text-sm text-slate-600">30 minutes, free</div>
      </div>
    </div>
  );
}

function TrialVisual() {
  return (
    <div className="w-full">
      <div className="grid grid-cols-7 gap-1.5" role="img" aria-label="14 free days">
        {Array.from({ length: 14 }, (_, i) => (
          <span key={i} className={`h-7 rounded-md grid place-items-center text-xs font-bold ${gold}`}>
            {i + 1}
          </span>
        ))}
      </div>
    </div>
  );
}

function PlanVisual() {
  return (
    <ul className="space-y-2 text-sm font-semibold text-[#1B1748]">
      {["Your data stays", "Student limit removed"].map((t) => (
        <li key={t} className="flex items-center gap-2.5">
          <span className={`w-6 h-6 shrink-0 rounded-full grid place-items-center ${gold}`}>
            <Check className="w-4 h-4" />
          </span>
          {t}
        </li>
      ))}
    </ul>
  );
}

/* sample student: days present in each month */
const attendance = [
  { short: "Jul", month: "July", present: 21, days: 25 },
  { short: "Aug", month: "August", present: 22, days: 25 },
  { short: "Sep", month: "September", present: 17, days: 21 },
  { short: "Oct", month: "October", present: 18, days: 20 },
  { short: "Nov", month: "November", present: 19, days: 22 },
  { short: "Dec", month: "December", present: 23, days: 25 },
].map((m) => ({ ...m, percent: Math.round((m.present / m.days) * 100) }));

/* four instalments of 18,500; the last one is still due */
const fees = { total: 74000, paid: 55500 };

function FeeChart() {
  const due = fees.total - fees.paid;
  const inr = (n) => "₹" + n.toLocaleString("en-IN");
  const paidShare = fees.paid / fees.total;
  const r = 27;
  const round = 2 * Math.PI * r;
  const gap = 2;
  const slices = [
    { name: "Paid", amount: fees.paid, share: paidShare, start: 0, color: "#5B4BB0" },
    { name: "Due 10 Jan", amount: due, share: 1 - paidShare, start: paidShare, color: "#B7791F" },
  ];

  return (
    <div className="rounded-xl bg-white border border-slate-200 p-3">
      <div className="flex items-baseline justify-between gap-2 text-xs whitespace-nowrap">
        <span className="text-slate-600">Fees this year</span>
        <span className="font-semibold text-slate-700">Total {inr(fees.total)}</span>
      </div>
      <div className="mt-2 flex items-center gap-3">
        <div className="relative w-[88px] h-[88px] shrink-0">
          <svg viewBox="0 0 76 76" className="w-full h-full -rotate-90" role="img" aria-label={`${paidShare * 100} percent of fees paid`}>
            {slices.map((f) => (
              <circle
                key={f.name}
                cx="38"
                cy="38"
                r={r}
                fill="none"
                stroke={f.color}
                strokeWidth="20"
                strokeDasharray={`${f.share * round - gap} ${round}`}
                strokeDashoffset={-(f.start * round + gap / 2)}
              />
            ))}
          </svg>
          <span className="absolute inset-0 grid place-items-center text-xs font-extrabold text-[#1B1748]" aria-hidden="true">
            {paidShare * 100}%
          </span>
        </div>
        <dl className="space-y-1.5">
          {slices.map((f) => (
            <div key={f.name}>
              <dt className="flex items-center gap-1.5 text-xs text-slate-700">
                <span className="w-2.5 h-2.5 rounded-sm" style={{ background: f.color }} />
                {f.name}
              </dt>
              <dd className="pl-4 leading-5 font-extrabold text-[#1B1748] tabular-nums">{inr(f.amount)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

function AttendanceChart() {
  const [at, setAt] = useState(attendance.length - 1);
  const now = attendance[at];

  return (
    <div className="rounded-xl bg-white border border-slate-200 p-3">
      <div aria-live="polite">
        <div className="text-xs text-slate-600">Attendance in {now.month}</div>
        <div className="flex items-baseline justify-between gap-2 whitespace-nowrap">
          <span className="text-2xl leading-7 font-extrabold text-[#1B1748]">{now.percent}%</span>
          <span className="text-xs font-semibold text-slate-700">{now.present} of {now.days} days</span>
        </div>
      </div>
      <div className="relative mt-3 h-[108px] pl-6">
        {[0, 50, 100].map((v) => (
          <div key={v} aria-hidden="true" className="absolute left-0 right-0 flex items-center gap-1.5 h-0" style={{ bottom: `${v}%` }}>
            <span className="w-[18px] text-right text-[9px] text-slate-600">{v}</span>
            <span className="flex-1 h-px bg-slate-200" />
          </div>
        ))}
        <div className="relative h-full grid grid-cols-6" role="group" aria-label="Attendance by month">
          {attendance.map((m, i) => (
            <button
              key={m.short}
              type="button"
              aria-label={`${m.month}, ${m.percent} percent`}
              aria-pressed={i === at}
              onClick={() => setAt(i)}
              onMouseEnter={() => setAt(i)}
              onFocus={() => setAt(i)}
              className={`h-full flex items-end justify-center rounded ${focusRing}`}
            >
              <span
                className={`w-4 rounded-t transition-colors ${i === at ? "bg-[#5B4BB0]" : "bg-[#B9B2DC]"}`}
                style={{ height: `${m.percent}%` }}
              />
            </button>
          ))}
        </div>
      </div>
      <div className="mt-1.5 pl-6 grid grid-cols-6 text-center text-[11px] text-slate-600" aria-hidden="true">
        {attendance.map((m, i) => (
          <span key={m.short} className={i === at ? "font-bold text-[#1B1748]" : ""}>{m.short}</span>
        ))}
      </div>
    </div>
  );
}

function Phone() {
  return (
    <div>
      <div className="mx-auto w-[260px] rounded-[2.5rem] bg-slate-950 p-3 shadow-2xl">
        <div className="rounded-[1.9rem] bg-[#F7F8FC] text-[#0F172A] overflow-hidden text-sm">
          <div className={`px-5 pt-5 pb-4 text-white ${navy}`}>
            <div className="text-xs text-white/80">Student portal</div>
            <div className="text-lg leading-6 font-bold">Riya Verma</div>
          </div>
          <div className="p-3 space-y-2">
            <AttendanceChart />
            <FeeChart />
          </div>
        </div>
      </div>
      <p className="mt-3 text-center text-sm text-white/80">Sample data</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* PAGE                                                                */
/* ------------------------------------------------------------------ */

export default function CollegeERP() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-[#F7F8FC] text-[#0F172A] overflow-x-clip">
        {/* HERO */}
        <section className={`px-6 md:px-12 pt-24 md:pt-20 pb-16 text-white ${navy}`}>
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <p className="flex items-center gap-3 font-bold">
                <span className={`w-9 h-9 rounded-xl grid place-items-center ${gold}`}>
                  <GraduationCap className="w-5 h-5" />
                </span>
                Veda ERP
              </p>
              <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold leading-[1.1] tracking-tight text-balance">
                Run admissions to results <span className="text-[#F4DC9B]">in one place</span>
              </h1>
              <p className="mt-4 text-lg text-white/80 leading-relaxed max-w-xl">
                Students, fees, attendance, exams, staff and parents, all connected. Add a student
                once and they appear everywhere.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <DemoLink>
                  Request a free demo <ArrowRight className="w-4 h-4" />
                </DemoLink>
                <a href="#modules" className={`px-6 py-3 rounded-xl border border-white/40 font-semibold hover:bg-white/10 transition-colors ${focusRing}`}>
                  See all modules
                </a>
              </div>
              <dl className="mt-6 grid grid-cols-3 max-w-md divide-x divide-white/20">
                {[["25+", "modules"], ["₹0", "setup fee"], ["14 days", "free trial"]].map(([v, l]) => (
                  <div key={l} className="flex flex-col-reverse px-4 first:pl-0">
                    <dt className="text-sm text-white/75">{l}</dt>
                    <dd className="text-xl sm:text-2xl font-extrabold text-[#F4DC9B]">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <Register />
          </div>
        </section>

        {/* TRIAL */}
        <section aria-label="Free trial" className="relative z-10 px-6 md:px-12 -mt-10">
          <div className="max-w-7xl mx-auto rounded-2xl bg-[#FDF8EC] border border-[#F4DC9B] shadow-lg shadow-[#1B1748]/10 p-5 flex flex-col lg:flex-row lg:items-center gap-4">
            <div className="flex items-center gap-4">
              <span className={`w-11 h-11 shrink-0 rounded-xl grid place-items-center ${gold}`}>
                <Gift className="w-5 h-5" />
              </span>
              <div>
                <div className="font-extrabold text-[#1B1748]">Try it free for 14 days</div>
                <div className="text-sm text-[#7A5414]">Set up for you. Nothing to pay until you decide.</div>
              </div>
            </div>
            <ul className="lg:ml-auto flex flex-wrap gap-2">
              {trial.map((t) => (
                <li key={t} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#F4DC9B] text-sm font-semibold text-[#1B1748]">
                  <Check className="w-4 h-4 text-emerald-700" /> {t}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* JOURNEY */}
        <section className={section}>
          <motion.div {...fadeUp} className="max-w-7xl mx-auto">
            <h2 className={h2}>Follow one student, start to finish</h2>
            <Journey />
          </motion.div>
        </section>

        {/* MODULES */}
        <section id="modules" className={`scroll-mt-16 bg-white ${section}`}>
          <motion.div {...fadeUp} className="max-w-7xl mx-auto">
            <h2 className={h2}>Every module, already connected</h2>
            <p className="mt-3 text-slate-600">
              26 modules in six areas, all working from the same student and staff records.
            </p>
            <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {moduleGroups.map((g) => (
                <div key={g.name} className="rounded-2xl border border-slate-200 bg-[#F7F8FC] p-5">
                  <h3 className="flex items-center gap-3 font-bold text-lg text-[#1B1748]">
                    <span className={`w-10 h-10 shrink-0 rounded-xl grid place-items-center ${gold}`}>
                      <g.icon className="w-5 h-5" />
                    </span>
                    {g.name}
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {g.items.map((m) => (
                      <li key={m.name} className="flex items-center gap-3 pl-2.5 text-[15px] text-slate-700">
                        <m.icon className="w-5 h-5 shrink-0 text-[#4A3D8F]" />
                        <span className="pl-2">{m.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* PEOPLE */}
        <section className={`text-white ${navy} ${section}`}>
          <motion.div {...fadeUp} className="max-w-7xl mx-auto grid lg:grid-cols-[1fr_300px] gap-10 lg:gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-balance">Made for everyone at your institute</h2>
              <ul className="mt-8 grid sm:grid-cols-2 gap-x-8 gap-y-6">
                {people.map((x) => (
                  <li key={x.name} className="flex gap-4">
                    <span className={`w-10 h-10 shrink-0 rounded-xl grid place-items-center ${gold}`}>
                      <x.icon className="w-5 h-5" />
                    </span>
                    <div>
                      <h3 className="font-bold">{x.name}</h3>
                      <p className="text-sm text-white/75">{x.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <Phone />
          </motion.div>
        </section>

        {/* STEPS */}
        <section className={`bg-white ${section}`}>
          <motion.div {...fadeUp} className="max-w-7xl mx-auto">
            <h2 className={h2}>How to get started</h2>
            <ol className="mt-8 grid md:grid-cols-3 gap-4 lg:gap-8">
              {steps.map((s, i) => (
                <li
                  key={s.title}
                  className={`relative rounded-2xl border p-5 lg:p-6 ${
                    s.featured ? `${navy} border-transparent text-white shadow-xl shadow-[#1B1748]/20` : "bg-[#F7F8FC] border-slate-200"
                  }`}
                >
                  <div className="min-h-[64px] flex items-center">
                    <s.Visual />
                  </div>
                  <h3 className={`mt-5 text-xl font-extrabold ${s.featured ? "text-[#F4DC9B]" : "text-[#1B1748]"}`}>
                    {i + 1}. {s.title}
                  </h3>
                  <p className={`mt-2 leading-relaxed ${s.featured ? "text-white/80" : "text-slate-600"}`}>{s.desc}</p>
                  {i < steps.length - 1 && (
                    <span
                      aria-hidden="true"
                      className={`absolute z-10 left-1/2 -bottom-[26px] -translate-x-1/2 rotate-90 md:rotate-0 md:translate-x-0 md:left-auto md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:-right-[26px] lg:-right-[34px] w-9 h-9 rounded-full border-4 border-white grid place-items-center ${gold}`}
                    >
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </motion.div>
        </section>

        {/* FAQ */}
        <section className={section}>
          <motion.div {...fadeUp} className="max-w-7xl mx-auto">
            <h2 className={h2}>Common questions</h2>
            <div className="mt-8 grid lg:grid-cols-[1fr_340px] gap-4 lg:gap-8 items-start">
              <div className="space-y-3">
                {faqs.map((f, i) => (
                  <details
                    key={f.q}
                    name="erp-faq"
                    open={i === 0}
                    className="group rounded-2xl bg-white border border-slate-200 open:border-[#D4A73A] open:shadow-lg open:shadow-[#1B1748]/5 transition-shadow"
                  >
                    <summary className={`flex items-center justify-between gap-4 px-5 py-3.5 rounded-2xl cursor-pointer list-none [&::-webkit-details-marker]:hidden font-bold text-[#1B1748] ${focusRing}`}>
                      {f.q}
                      <span className="w-8 h-8 shrink-0 rounded-full grid place-items-center bg-slate-100 group-open:bg-[#F4DC9B] transition-colors">
                        <ChevronDown className="w-4 h-4 transition-transform group-open:rotate-180" />
                      </span>
                    </summary>
                    <p className="px-5 pb-5 text-slate-600 leading-relaxed max-w-2xl">{f.a}</p>
                  </details>
                ))}
              </div>
              <div className="rounded-2xl bg-[#FDF8EC] border border-[#F4DC9B] p-6">
                <span className={`w-12 h-12 rounded-2xl grid place-items-center ${gold}`}>
                  <MessageCircle className="w-6 h-6" />
                </span>
                <h3 className="mt-4 text-xl font-extrabold text-[#1B1748]">Still have a question?</h3>
                <p className="mt-2 text-slate-700 leading-relaxed">
                  Tell us about your institute and what you need the ERP to do.
                </p>
                <Link
                  to="/contact"
                  className={`mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1B1748] text-white font-semibold hover:bg-[#2A2466] transition-colors ${focusRing}`}
                >
                  Ask us <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </section>

        {/* CTA */}
        <section className={`px-6 md:px-12 py-12 text-white ${navy}`}>
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-balance">See it with your own classes and fees</h2>
              <p className="mt-3 text-white/80">
                A free 30-minute walkthrough, with no commitment. Need something custom?{" "}
                <Link to="/contact" className={`underline underline-offset-4 rounded ${focusRing}`}>Contact us</Link>.
              </p>
            </div>
            <DemoLink className="shrink-0">
              Request a free demo <ArrowRight className="w-4 h-4" />
            </DemoLink>
          </div>
        </section>
      </div>
    </MotionConfig>
  );
}
