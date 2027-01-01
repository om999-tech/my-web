import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, MotionConfig } from "framer-motion";
import {
  ArrowRight,
  Bell,
  BookOpen,
  Check,
  ChevronDown,
  Clock,
  CreditCard,
  FileSpreadsheet,
  History,
  Languages,
  Layers,
  MessageCircle,
  NotebookPen,
  Palette,
  Target,
  Timer,
  TriangleAlert,
  Trophy,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* DATA                                                                */
/* ------------------------------------------------------------------ */

/* the small exam in the hero: +2 for a right answer, -0.5 for a wrong one */
const RIGHT = 2;
const WRONG = 0.5;
const EXAM_SECONDS = 5 * 60;

const questions = [
  {
    section: "Reasoning",
    en: "Find the next number: 2, 6, 12, 20, ?",
    hi: "अगली संख्या ज्ञात कीजिए: 2, 6, 12, 20, ?",
    options: ["28", "30", "32", "36"],
    answer: 1,
  },
  {
    section: "Reasoning",
    en: "If CAT is written as DBU, how is DOG written?",
    hi: "यदि CAT को DBU लिखा जाता है, तो DOG को क्या लिखा जाएगा?",
    options: ["EPH", "EOH", "CNF", "FQI"],
    answer: 0,
  },
  {
    section: "Maths",
    en: "What is 15% of 240?",
    hi: "240 का 15% कितना है?",
    options: ["32", "34", "36", "40"],
    answer: 2,
  },
  {
    section: "Maths",
    en: "A train covers 180 km in 3 hours. What is its speed?",
    hi: "एक रेलगाड़ी 3 घंटे में 180 किमी चलती है। उसकी चाल क्या है?",
    options: ["45 km/h", "54 km/h", "60 km/h", "72 km/h"],
    answer: 2,
  },
  {
    section: "GK",
    en: "What is the capital of Rajasthan?",
    hi: "राजस्थान की राजधानी क्या है?",
    options: ["Jodhpur", "Jaipur", "Udaipur", "Kota"],
    optionsHi: ["जोधपुर", "जयपुर", "उदयपुर", "कोटा"],
    answer: 1,
  },
];
const examSections = [...new Set(questions.map((q) => q.section))];

const testTypes = [
  { icon: Target, name: "Full mock tests", desc: "The complete paper, timed like exam day" },
  { icon: BookOpen, name: "Subject-wise tests", desc: "One subject at a time" },
  { icon: Layers, name: "Topic-wise tests", desc: "Short tests on a single topic" },
  { icon: History, name: "Previous year papers", desc: "Questions from past exams" },
];

const leaderboard = [
  { rank: 1, name: "Aarav S.", score: "168.5" },
  { rank: 2, name: "Sana J.", score: "161" },
  { rank: 3, name: "Riya V.", score: "154.5", you: true },
  { rank: 4, name: "Kabir K.", score: "149" },
];

const sectionScores = [
  { name: "Reasoning", score: 44, cutoff: 30, cleared: true },
  { name: "General awareness", score: 27.5, cutoff: 25, cleared: true },
  { name: "Quantitative aptitude", score: 41, cutoff: 30, cleared: true },
  { name: "English", score: 42, cutoff: 30, cleared: true },
];

const fairness = [
  { icon: Clock, title: "The clock is on the server", desc: "Changing the phone or computer time makes no difference. At zero, the test ends by itself." },
  { icon: Timer, title: "Each section can have its own time", desc: "When a section’s time is over, the student moves on and can’t go back to it." },
  { icon: Trophy, title: "Only the first attempt is ranked", desc: "Students can retake a test to practise, without changing the rank list." },
];

const manage = [
  { icon: FileSpreadsheet, title: "Import questions from a sheet", desc: "Add a whole paper at once, with answers and explanations." },
  { icon: Languages, title: "English and Hindi", desc: "Keep both versions of every question. Students switch while they read." },
  { icon: CreditCard, title: "Sell test series online", desc: "Take payments with Razorpay and set how long access lasts." },
  { icon: NotebookPen, title: "Share handwritten notes", desc: "Offer notes subject by subject, free or paid." },
  { icon: Bell, title: "Send notifications", desc: "Reach everyone, one exam group or a single student, now or later." },
  { icon: Palette, title: "Use your own brand", desc: "Set your logo and name on the website and in the app, and the app’s colour." },
];

const faqs = [
  { q: "Can we offer some tests for free?", a: "Yes. You can mark any test as free, so students can try it before they buy the full series." },
  { q: "What if the app closes during a test?", a: "Saved answers stay on the phone and the student can resume. The timer keeps running, and if time runs out the saved answers are submitted." },
  { q: "Can we set negative marking?", a: "Yes. You choose the marks for a right answer and the penalty for a wrong one in each test. Sections can also have a cut-off." },
  { q: "Can students see the right answers afterwards?", a: "Yes. After submitting, they can review every question with the correct answer and its explanation." },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.5 },
};

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]";
const violet = "bg-[linear-gradient(135deg,#24106E_0%,#3D20A8_50%,#5C35D9_100%)]";
const section = "px-6 md:px-12 py-12 md:py-16";
const h2 = "text-3xl md:text-4xl font-extrabold tracking-tight text-balance text-[#24106E]";
const primaryBtn = `inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#FBBF24] text-[#24106E] font-bold hover:bg-[#FCD34D] transition-colors ${focusRing}`;

/* ------------------------------------------------------------------ */
/* THE MINI EXAM                                                       */
/* ------------------------------------------------------------------ */

const statusLook = {
  new: "bg-slate-200 text-slate-800 rounded-md",
  skipped: "bg-red-700 text-white rounded-md rounded-b-2xl",
  answered: "bg-emerald-700 text-white rounded-md rounded-t-2xl",
  marked: "bg-[#5C35D9] text-white rounded-full",
};
const statusName = { new: "Not visited", skipped: "Not answered", answered: "Answered", marked: "Marked for review" };

const freshExam = { at: 0, answers: {}, marked: {}, visited: { 0: true }, draft: null };

function Exam() {
  const [exam, setExam] = useState(freshExam);
  const [lang, setLang] = useState("en");
  const [started, setStarted] = useState(false);
  const [left, setLeft] = useState(EXAM_SECONDS);
  const [submitted, setSubmitted] = useState(false);
  const done = submitted || left === 0;

  /* the clock starts with the visitor's first click */
  const running = started && !done;
  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, [running]);

  const { at, answers, marked, visited, draft } = exam;
  const q = questions[at];
  const options = lang === "hi" && q.optionsHi ? q.optionsHi : q.options;

  const goTo = (i) => {
    setStarted(true);
    setExam((e) => ({ ...e, at: i, visited: { ...e.visited, [i]: true }, draft: e.answers[i] ?? null }));
  };
  const save = (mark) => {
    setStarted(true);
    setExam((e) => {
      const next = Math.min(e.at + 1, questions.length - 1);
      const saved = { ...e.answers };
      if (e.draft === null) delete saved[e.at];
      else saved[e.at] = e.draft;
      return {
        at: next,
        answers: saved,
        marked: { ...e.marked, [e.at]: mark },
        visited: { ...e.visited, [next]: true },
        draft: saved[next] ?? null,
      };
    });
  };
  const restart = () => {
    setExam(freshExam);
    setLeft(EXAM_SECONDS);
    setStarted(false);
    setSubmitted(false);
  };

  const statusOf = (i) => {
    if (marked[i]) return "marked";
    if (answers[i] !== undefined) return "answered";
    return visited[i] ? "skipped" : "new";
  };
  const clock = `${String(Math.floor(left / 60)).padStart(2, "0")}:${String(left % 60).padStart(2, "0")}`;

  return (
    <div className="min-w-0">
      <div className="rounded-2xl overflow-hidden bg-white text-[#1A1A2E] shadow-2xl ring-1 ring-white/20 sm:min-h-[360px]">
        <div className="flex items-center justify-between gap-3 px-4 py-2.5 bg-[#1C3F6E] text-white">
          <div className="font-bold truncate">Sample test</div>
          <div className="shrink-0 flex items-center gap-2 text-sm">
            Time left
            <span className="px-2 py-0.5 rounded-md bg-white text-[#1C3F6E] font-bold tabular-nums">{clock}</span>
          </div>
        </div>
        {done ? (
          <ExamResult answers={answers} timeUp={left === 0} onRestart={restart} />
        ) : (
          <>
            <div className="flex items-center justify-between gap-2 px-2 sm:px-3 py-1.5 bg-[#E8F1FB] border-b border-[#C9D6E6] text-[13px] sm:text-sm">
              <div className="flex gap-1" role="group" aria-label="Sections">
                {examSections.map((s) => (
                  <button
                    key={s}
                    type="button"
                    aria-pressed={q.section === s}
                    onClick={() => goTo(questions.findIndex((x) => x.section === s))}
                    className={`px-2 sm:px-2.5 py-1.5 rounded-md font-semibold ${focusRing} ${
                      q.section === s ? "bg-[#1C3F6E] text-white" : "text-[#1C3F6E] hover:bg-white"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setLang(lang === "en" ? "hi" : "en")}
                className={`shrink-0 inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-1.5 rounded-md bg-white border border-[#C9D6E6] font-semibold text-[#1C3F6E] ${focusRing}`}
              >
                <Languages className="w-4 h-4" />
                {lang === "en" ? <span lang="hi">हिंदी</span> : "English"}
              </button>
            </div>

            <div className="grid sm:grid-cols-[1fr_150px]">
              <div className="p-4 min-w-0">
                <div className="flex justify-between gap-3 text-xs font-semibold text-slate-600">
                  <span>Question {at + 1} of {questions.length}</span>
                  <span>+{RIGHT} right, −{WRONG} wrong</span>
                </div>
                <p id="exam-question" lang={lang} className="mt-2 min-h-[48px] font-semibold leading-6">{q[lang]}</p>
                <div className="mt-2 grid grid-cols-2 gap-2" role="radiogroup" aria-labelledby="exam-question">
                  {options.map((o, i) => {
                    const on = draft === i;
                    return (
                      <button
                        key={o}
                        type="button"
                        role="radio"
                        aria-checked={on}
                        lang={q.optionsHi ? lang : undefined}
                        onClick={() => {
                          setStarted(true);
                          setExam((e) => ({ ...e, draft: i }));
                        }}
                        className={`flex items-center gap-2 px-3 py-2.5 rounded-lg border text-left text-sm font-medium transition-colors ${focusRing} ${
                          on ? "border-[#5C35D9] bg-[#EDE9FF]" : "border-slate-300 hover:bg-slate-50"
                        }`}
                      >
                        <span className={`w-4 h-4 shrink-0 rounded-full border-2 ${on ? "border-[5px] border-[#5C35D9]" : "border-slate-400"}`} />
                        {o}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="p-3 bg-[#F5F6FA] border-t sm:border-t-0 sm:border-l border-slate-200">
                <div className="grid grid-cols-5 sm:grid-cols-3 gap-2 justify-items-center">
                  {questions.map((x, i) => (
                    <button
                      key={x.en}
                      type="button"
                      aria-label={`Question ${i + 1}, ${statusName[statusOf(i)].toLowerCase()}`}
                      aria-current={i === at ? "true" : undefined}
                      onClick={() => goTo(i)}
                      className={`w-9 h-9 grid place-items-center text-sm font-bold ${statusLook[statusOf(i)]} ${focusRing} ${
                        i === at ? "ring-2 ring-offset-2 ring-[#1C3F6E]" : ""
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
                <ul className="mt-3 grid grid-cols-2 sm:grid-cols-1 gap-x-3 gap-y-1 text-xs text-slate-700">
                  {Object.keys(statusName).map((k) => (
                    <li key={k} className="flex items-center gap-2">
                      <span className={`w-3.5 h-3.5 shrink-0 ${statusLook[k]}`} /> {statusName[k]}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-2.5 border-t border-slate-200 text-xs sm:text-sm font-semibold whitespace-nowrap">
              <button type="button" onClick={() => save(true)} className={`px-2.5 sm:px-3 py-2.5 sm:py-2 rounded-lg border border-[#5C35D9] text-[#4C1D95] hover:bg-[#EDE9FF] transition-colors ${focusRing}`}>
                Mark for review
              </button>
              <button type="button" onClick={() => save(false)} className={`px-2.5 sm:px-3 py-2.5 sm:py-2 rounded-lg bg-[#5C35D9] text-white hover:bg-[#3D20A8] transition-colors ${focusRing}`}>
                Save & next
              </button>
              <button type="button" onClick={() => setSubmitted(true)} className={`ml-auto px-2.5 sm:px-3 py-2.5 sm:py-2 rounded-lg bg-emerald-700 text-white hover:bg-emerald-800 transition-colors ${focusRing}`}>
                Submit
              </button>
            </div>
          </>
        )}
      </div>
      <p className="mt-2 text-center text-sm text-white/80">{done ? "In a real test, students also see their rank and percentile." : "Go ahead, take it. Answers count once you save them."}</p>
    </div>
  );
}

function ExamResult({ answers, timeUp, onRestart }) {
  const correct = questions.filter((q, i) => answers[i] === q.answer).length;
  const attempted = Object.keys(answers).length;
  const wrong = attempted - correct;
  const score = correct * RIGHT - wrong * WRONG;

  return (
    <div className="p-4" aria-live="polite">
      <div className="flex items-center justify-between gap-4">
        <div>
          <div className="text-sm text-slate-600">{timeUp ? "Time is up. Your score" : "Your score"}</div>
          <div className="text-3xl font-extrabold text-[#24106E] tabular-nums">
            {String(score).replace("-", "−")} <span className="text-lg text-slate-600">of {questions.length * RIGHT}</span>
          </div>
        </div>
        <button type="button" onClick={onRestart} className={`px-4 py-2 rounded-lg bg-[#5C35D9] text-white text-sm font-semibold hover:bg-[#3D20A8] transition-colors ${focusRing}`}>
          Try again
        </button>
      </div>
      <dl className="mt-3 grid grid-cols-3 gap-2 text-center">
        {[
          ["Correct", correct, "bg-emerald-100 text-emerald-900"],
          ["Wrong", wrong, "bg-red-100 text-red-900"],
          ["Skipped", questions.length - attempted, "bg-slate-100 text-slate-800"],
        ].map(([k, v, look]) => (
          <div key={k} className={`flex flex-row-reverse items-center justify-center gap-2 rounded-lg py-1.5 ${look}`}>
            <dt className="text-xs font-semibold">{k}</dt>
            <dd className="text-xl font-extrabold tabular-nums">{v}</dd>
          </div>
        ))}
      </dl>
      <ol className="mt-2 divide-y divide-slate-200 text-sm">
        {questions.map((q, i) => {
          const a = answers[i];
          return (
            <li key={q.en} className="flex justify-between gap-3 py-1.5">
              <span className="truncate text-slate-700">{i + 1}. {q.en}</span>
              <span className={`shrink-0 font-semibold ${a === undefined ? "text-slate-600" : a === q.answer ? "text-emerald-800" : "text-red-800"}`}>
                {a === undefined ? "Skipped" : a === q.answer ? "Correct" : `Answer: ${q.options[q.answer]}`}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* PAGE                                                                */
/* ------------------------------------------------------------------ */

/* sample student: score in the last eight mock tests, in percent */
const trend = [52, 58, 55, 63, 61, 68, 72, 77].map((score, i) => ({ test: i + 5, score }));
const average = Math.round(trend.reduce((sum, t) => sum + t.score, 0) / trend.length);
const bySection = [
  { name: "Reasoning", score: 88 },
  { name: "English", score: 84 },
  { name: "Maths", score: 82 },
  { name: "GK", score: 55 },
];

/* chart geometry, in SVG units */
const CW = 178;
const CH = 88;
const px = (i) => 26 + i * (144 / (trend.length - 1));
const py = (v) => 8 + ((85 - v) / 45) * 72;

function ScoreTrend() {
  const [at, setAt] = useState(trend.length - 1);
  const now = trend[at];
  const change = at > 0 ? now.score - trend[at - 1].score : null;

  return (
    <div className="rounded-xl bg-white border border-slate-200 p-3">
      <div aria-live="polite">
        <div className="text-xs text-slate-600">Score in mock test {now.test}</div>
        <div className="flex items-baseline justify-between gap-2 whitespace-nowrap">
          <span className="text-2xl leading-7 font-extrabold text-[#24106E]">{now.score}%</span>
          {change !== null && (
            <span className="text-xs font-semibold text-slate-700">
              {change > 0 ? "▲" : "▼"} {Math.abs(change)} points
            </span>
          )}
        </div>
      </div>
      <div className="relative mt-2">
        <svg viewBox={`0 0 ${CW} ${CH}`} className="block w-full" aria-hidden="true">
          {[40, 60, 80].map((v) => (
            <g key={v}>
              <line x1="22" x2={CW} y1={py(v)} y2={py(v)} stroke="#E5E7EB" strokeWidth="1" />
              <text x="16" y={py(v) + 3} textAnchor="end" fontSize="9" fill="#475569">{v}</text>
            </g>
          ))}
          <line x1={px(at)} x2={px(at)} y1="4" y2={py(40)} stroke="#94A3B8" strokeWidth="1" />
          <polyline
            points={trend.map((t, i) => `${px(i)},${py(t.score)}`).join(" ")}
            fill="none"
            stroke="#5C35D9"
            strokeWidth="2"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <circle cx={px(at)} cy={py(now.score)} r="5" fill="#5C35D9" stroke="#fff" strokeWidth="2" />
        </svg>
        {/* one full-height target per test, wider than the point itself */}
        <div className="absolute inset-0" role="group" aria-label="Score in the last eight mock tests">
          {trend.map((t, i) => (
            <button
              key={t.test}
              type="button"
              aria-label={`Mock test ${t.test}, ${t.score} percent`}
              aria-pressed={i === at}
              onClick={() => setAt(i)}
              onMouseEnter={() => setAt(i)}
              onFocus={() => setAt(i)}
              className={`absolute inset-y-0 rounded ${focusRing}`}
              style={{ left: `${((px(i) - 10) / CW) * 100}%`, width: `${(20 / CW) * 100}%` }}
            />
          ))}
        </div>
      </div>
      <div className="flex justify-between pl-4 text-[11px] text-slate-600">
        <span>Test {trend[0].test}</span>
        <span>Test {trend[trend.length - 1].test}</span>
      </div>
    </div>
  );
}

function Phone() {
  return (
    <div>
      <div className="mx-auto w-[260px] rounded-[2.5rem] bg-slate-950 p-3 shadow-2xl">
        <div className="rounded-[1.9rem] bg-[#F5F6FA] text-[#1A1A2E] overflow-hidden text-sm">
          <div className={`px-5 pt-5 pb-4 text-white ${violet}`}>
            <div className="text-xs text-white/80">Riya</div>
            <div className="text-lg leading-6 font-bold">My progress</div>
          </div>
          <div className="p-3 space-y-2">
            <ScoreTrend />
            <dl className="grid grid-cols-3 gap-1.5 text-center">
              {[["Rank", "3"], ["Percentile", "98.4"], ["Average", `${average}%`]].map(([k, v]) => (
                <div key={k} className="flex flex-col-reverse rounded-xl bg-[#FEF3C7] py-2">
                  <dt className="text-[11px] text-slate-700">{k}</dt>
                  <dd className="font-extrabold text-[#24106E]">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="rounded-xl bg-white border border-slate-200 p-3">
              <div className="text-xs text-slate-600">Last test by section</div>
              <dl className="mt-1.5 space-y-1.5 text-xs">
                {bySection.map((b) => (
                  <div key={b.name} className="grid grid-cols-[62px_1fr_30px] items-center gap-2">
                    <dt>{b.name}</dt>
                    <dd className="contents">
                      <span className="h-2 bg-[#EDE9FF] rounded-r">
                        <span className="block h-full bg-[#5C35D9] rounded-r" style={{ width: `${b.score}%` }} />
                      </span>
                      <span className="text-right font-semibold tabular-nums">{b.score}%</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
      <p className="mt-3 text-center text-sm text-white/80">Tap the chart to see each test. Sample data.</p>
    </div>
  );
}

export default function MockTest() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-[#F5F6FA] text-[#1A1A2E] overflow-x-clip">
        {/* HERO */}
        <section className={`px-6 md:px-12 pt-24 md:pt-20 pb-20 text-white ${violet}`}>
          <div className="max-w-7xl mx-auto grid lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-14 items-center">
            <div className="min-w-0">
              <p className="font-bold text-[#FCD34D]">Test Series Platform</p>
              <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold leading-[1.1] tracking-tight text-balance">
                Mock tests that feel like exam day
              </h1>
              <p className="mt-4 text-lg text-white/85 leading-relaxed max-w-xl">
                Give students the same screen, timer and marking they’ll face in SSC, banking and
                railway exams, under your own brand.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/contact" className={primaryBtn}>
                  Request a demo <ArrowRight className="w-4 h-4" />
                </Link>
                <a href="#manage" className={`px-6 py-3 rounded-xl border border-white/40 font-semibold hover:bg-white/10 transition-colors ${focusRing}`}>
                  What you can manage
                </a>
              </div>
              <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-white/90">
                {["Website and mobile app", "English and Hindi", "Instant results"].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#FCD34D]" /> {t}
                  </li>
                ))}
              </ul>
            </div>
            <Exam />
          </div>
        </section>

        {/* TEST TYPES */}
        <section aria-label="Types of test" className="relative z-10 px-6 md:px-12 -mt-12">
          <ul className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-px rounded-2xl overflow-hidden bg-slate-200 shadow-xl shadow-[#24106E]/10">
            {testTypes.map((t) => (
              <li key={t.name} className="flex items-center gap-4 bg-white p-4 lg:p-5">
                <span className="w-11 h-11 shrink-0 rounded-xl grid place-items-center bg-[#EDE9FF] text-[#5C35D9]">
                  <t.icon className="w-5 h-5" />
                </span>
                <div>
                  <h2 className="font-bold text-[#24106E]">{t.name}</h2>
                  <p className="text-sm text-slate-600">{t.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* RESULTS */}
        <section className={section}>
          <motion.div {...fadeUp} className="max-w-7xl mx-auto">
            <h2 className={h2}>The moment they submit, they know where they stand</h2>
            <p className="mt-3 text-slate-600 max-w-2xl">Score, rank, percentile and section cut-offs are worked out for them. Sample data.</p>
            <div className="mt-8 grid lg:grid-cols-[280px_1fr_1fr] gap-4">
              <div className={`rounded-2xl p-6 text-white flex flex-col justify-between gap-6 ${violet}`}>
                <div>
                  <div className="text-white/80">Total score</div>
                  <div className="text-4xl font-extrabold text-[#FCD34D] tabular-nums">154.5</div>
                  <div className="text-white/80">of 200 marks</div>
                </div>
                <dl className="grid grid-cols-2 gap-4 pt-5 border-t border-white/20">
                  {[["Rank", "3"], ["Percentile", "98.4"]].map(([k, v]) => (
                    <div key={k} className="flex flex-col-reverse">
                      <dt className="text-sm text-white/80">{k}</dt>
                      <dd className="text-2xl font-extrabold tabular-nums">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="rounded-2xl bg-white border border-slate-200 p-5">
                <h3 className="font-bold text-[#24106E]">Section-wise score</h3>
                <table className="mt-3 w-full text-sm">
                  <thead className="text-left text-slate-600">
                    <tr>
                      <th scope="col" className="pb-2 font-medium">Section</th>
                      <th scope="col" className="pb-2 font-medium text-right">Marks</th>
                      <th scope="col" className="pb-2 pl-3 font-medium text-right">Cut-off</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 tabular-nums">
                    {sectionScores.map((s) => (
                      <tr key={s.name}>
                        <th scope="row" className="py-2.5 text-left font-medium">
                          <span className="flex items-center gap-2">
                            <Check className="w-4 h-4 shrink-0 text-emerald-700" role="img" aria-label="Cleared" /> {s.name}
                          </span>
                        </th>
                        <td className="py-2.5 text-right font-bold">{s.score}</td>
                        <td className="py-2.5 pl-3 text-right text-slate-600">{s.cutoff}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="rounded-2xl bg-white border border-slate-200 p-5">
                <h3 className="font-bold text-[#24106E]">Rank list</h3>
                <ol className="mt-3 space-y-1.5 text-sm">
                  {leaderboard.map((l) => (
                    <li key={l.rank} className={`flex items-center gap-3 px-3 py-2 rounded-xl ${l.you ? "bg-[#FEF3C7] font-bold" : ""}`}>
                      <span className={`w-7 h-7 shrink-0 rounded-full grid place-items-center font-bold ${l.rank === 1 ? "bg-[#FBBF24] text-[#24106E]" : "bg-[#EDE9FF] text-[#4C1D95]"}`}>
                        {l.rank}
                      </span>
                      <span className="flex-1">{l.name}{l.you && " (you)"}</span>
                      <span className="tabular-nums">{l.score}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </motion.div>
        </section>

        {/* FAIR EXAMS */}
        <section className={`bg-white ${section}`}>
          <motion.div {...fadeUp} className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <h2 className={h2}>Fair for every student</h2>
              <ul className="mt-6 space-y-5">
                {fairness.map((f) => (
                  <li key={f.title} className="flex gap-4">
                    <span className="w-10 h-10 shrink-0 rounded-xl grid place-items-center bg-[#EDE9FF] text-[#5C35D9]">
                      <f.icon className="w-5 h-5" />
                    </span>
                    <div>
                      <h3 className="font-bold">{f.title}</h3>
                      <p className="text-slate-600 leading-relaxed">{f.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl bg-[#FEF3C7] p-5 md:p-7">
              <h3 className="text-xl font-extrabold text-[#24106E]">If a student leaves the test window</h3>
              <ol className="mt-5 space-y-2">
                {[1, 2, 3].map((n) => (
                  <li key={n} className="flex items-center gap-3 rounded-xl bg-white px-4 py-3">
                    <TriangleAlert className="w-5 h-5 shrink-0 text-amber-700" />
                    <span className="font-semibold">Warning {n} of 3</span>
                    <span className="ml-auto text-sm text-slate-600">Continue or submit</span>
                  </li>
                ))}
                <li className="flex items-center gap-3 rounded-xl bg-red-800 text-white px-4 py-3">
                  <Check className="w-5 h-5 shrink-0" />
                  <span className="font-semibold">Next time, the test submits itself</span>
                </li>
              </ol>
            </div>
          </motion.div>
        </section>

        {/* MANAGE */}
        <section id="manage" className={`scroll-mt-16 text-white ${violet} ${section}`}>
          <motion.div {...fadeUp} className="max-w-7xl mx-auto grid lg:grid-cols-[1fr_300px] gap-10 lg:gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-balance">You run it all from one admin panel</h2>
              <ul className="mt-8 grid sm:grid-cols-2 gap-x-8 gap-y-6">
                {manage.map((m) => (
                  <li key={m.title} className="flex gap-4">
                    <span className="w-10 h-10 shrink-0 rounded-xl grid place-items-center bg-[#FBBF24] text-[#24106E]">
                      <m.icon className="w-5 h-5" />
                    </span>
                    <div>
                      <h3 className="font-bold">{m.title}</h3>
                      <p className="text-sm text-white/80 leading-relaxed">{m.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <Phone />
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
                    name="test-faq"
                    open={i === 0}
                    className="group rounded-2xl bg-white border border-slate-200 open:border-[#5C35D9] open:shadow-lg open:shadow-[#24106E]/5 transition-shadow"
                  >
                    <summary className={`flex items-center justify-between gap-4 px-5 py-3.5 rounded-2xl cursor-pointer list-none [&::-webkit-details-marker]:hidden font-bold text-[#24106E] ${focusRing}`}>
                      {f.q}
                      <span className="w-8 h-8 shrink-0 rounded-full grid place-items-center bg-slate-100 group-open:bg-[#EDE9FF] transition-colors">
                        <ChevronDown className="w-4 h-4 transition-transform group-open:rotate-180" />
                      </span>
                    </summary>
                    <p className="px-5 pb-5 text-slate-600 leading-relaxed max-w-2xl">{f.a}</p>
                  </details>
                ))}
              </div>
              <div className={`rounded-2xl p-6 text-white ${violet}`}>
                <span className="w-12 h-12 rounded-2xl grid place-items-center bg-[#FBBF24] text-[#24106E]">
                  <MessageCircle className="w-6 h-6" />
                </span>
                <h3 className="mt-4 text-xl font-extrabold">See it with your own questions</h3>
                <p className="mt-2 text-white/85 leading-relaxed">
                  Tell us which exams you teach for, and we’ll show you the platform set up for them.
                </p>
                <Link to="/contact" className={`mt-5 ${primaryBtn}`}>
                  Request a demo <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </section>
      </div>
    </MotionConfig>
  );
}
