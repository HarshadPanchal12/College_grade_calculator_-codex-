import { useMemo, useState } from "react";
import heroImage from "./assets/hero.png";

const gradeBands = [
  { min: 88, grade: "A+", title: "Elite reputation", note: "Strong outcomes, trust signals, and national-level visibility." },
  { min: 76, grade: "A", title: "Highly reputed", note: "Reliable placements and a healthy academic profile." },
  { min: 64, grade: "B+", title: "Promising reputation", note: "Good foundation with a few areas to strengthen." },
  { min: 50, grade: "B", title: "Average reputation", note: "Acceptable, but proof of outcomes needs careful checking." },
  { min: 0, grade: "C", title: "Needs verification", note: "Visit, compare, and validate claims before deciding." },
];

const questions = [
  {
    id: "placementPackage",
    label: "Average placement package",
    help: "Use the latest official average or median CTC in LPA.",
    type: "number",
    min: 0,
    max: 40,
    unit: "LPA",
    weight: 18,
    score: (value) => Math.min(Number(value) / 18, 1),
  },
  {
    id: "placementRate",
    label: "Placement rate",
    help: "Percentage of eligible students placed through campus drives.",
    type: "range",
    min: 0,
    max: 100,
    unit: "%",
    weight: 14,
    score: (value) => Number(value) / 100,
  },
  {
    id: "accreditation",
    label: "Accreditation and approvals",
    help: "NAAC/NBA/UGC/AICTE or equivalent recognized validation.",
    type: "select",
    weight: 13,
    options: [
      { label: "Top accreditations", value: 1 },
      { label: "Recognized approvals", value: 0.72 },
      { label: "Limited proof", value: 0.38 },
      { label: "Not sure", value: 0.18 },
    ],
  },
  {
    id: "rankings",
    label: "Rankings and public recognition",
    help: "NIRF, QS, THE, state rankings, or trusted media rankings.",
    type: "select",
    weight: 11,
    options: [
      { label: "National or global rank", value: 1 },
      { label: "State or regional rank", value: 0.72 },
      { label: "Occasional mentions", value: 0.42 },
      { label: "No visible ranking", value: 0.12 },
    ],
  },
  {
    id: "awards",
    label: "Awards and student achievements",
    help: "Hackathons, research prizes, sports, cultural, startup, or innovation awards.",
    type: "select",
    weight: 9,
    options: [
      { label: "Frequent national awards", value: 1 },
      { label: "Regular state awards", value: 0.72 },
      { label: "Few local awards", value: 0.44 },
      { label: "Rare achievements", value: 0.18 },
    ],
  },
  {
    id: "faculty",
    label: "Faculty quality",
    help: "Doctorates, industry experience, publications, mentoring, and stability.",
    type: "range",
    min: 1,
    max: 10,
    unit: "/10",
    weight: 10,
    score: (value) => Number(value) / 10,
  },
  {
    id: "industry",
    label: "Industry partnerships",
    help: "MoUs, internships, live projects, recruiters, labs, and guest lectures.",
    type: "range",
    min: 1,
    max: 10,
    unit: "/10",
    weight: 9,
    score: (value) => Number(value) / 10,
  },
  {
    id: "research",
    label: "Research and innovation culture",
    help: "Patents, papers, funded projects, incubation, and startup support.",
    type: "range",
    min: 1,
    max: 10,
    unit: "/10",
    weight: 8,
    score: (value) => Number(value) / 10,
  },
  {
    id: "alumni",
    label: "Alumni network strength",
    help: "Notable alumni, mentorship, referrals, and active chapters.",
    type: "range",
    min: 1,
    max: 10,
    unit: "/10",
    weight: 8,
    score: (value) => Number(value) / 10,
  },
];

const initialAnswers = questions.reduce((answers, question) => {
  if (question.type === "range") answers[question.id] = question.max >= 100 ? 72 : 7;
  else if (question.type === "number") answers[question.id] = 8;
  else answers[question.id] = question.options[1].value;
  return answers;
}, {});

function App() {
  const [collegeName, setCollegeName] = useState("Your College");
  const [answers, setAnswers] = useState(initialAnswers);

  const result = useMemo(() => {
    const totalWeight = questions.reduce((sum, question) => sum + question.weight, 0);
    const earned = questions.reduce((sum, question) => {
      const rawScore = question.score ? question.score(answers[question.id]) : Number(answers[question.id]);
      return sum + Math.max(0, Math.min(rawScore, 1)) * question.weight;
    }, 0);
    const score = Math.round((earned / totalWeight) * 100);
    const band = gradeBands.find((item) => score >= item.min);
    return { score, ...band };
  }, [answers]);

  const topFactors = useMemo(() => {
    return [...questions]
      .map((question) => {
        const rawScore = question.score ? question.score(answers[question.id]) : Number(answers[question.id]);
        const percent = Math.round(Math.max(0, Math.min(rawScore, 1)) * 100);
        return { ...question, percent };
      })
      .sort((a, b) => b.percent - a.percent)
      .slice(0, 3);
  }, [answers]);

  function updateAnswer(id, value) {
    setAnswers((current) => ({ ...current, [id]: value }));
  }

  return (
    <main className="app-shell">
      <section className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow">College reputation grade calculator</p>
          <h1>Judge a college with clearer signals, not guesswork.</h1>
          <p className="hero-text">
            Enter placement, awards, accreditation, faculty, research, and industry details to estimate a reputation grade instantly.
          </p>
          <div className="hero-metrics" aria-label="Calculator factors">
            <span>Placements</span>
            <span>Awards</span>
            <span>Accreditation</span>
            <span>Research</span>
          </div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <img src={heroImage} alt="" />
          <div className="floating-badge badge-one">Live score</div>
          <div className="floating-badge badge-two">Grade insight</div>
        </div>
      </section>

      <section className="calculator-layout" aria-label="College reputation form">
        <form className="question-panel">
          <label className="college-name">
            <span>College name</span>
            <input
              value={collegeName}
              onChange={(event) => setCollegeName(event.target.value)}
              placeholder="Enter college name"
            />
          </label>

          <div className="question-grid">
            {questions.map((question) => (
              <label className="question-card" key={question.id}>
                <span className="question-heading">
                  <span>{question.label}</span>
                  {question.type !== "select" && (
                    <strong>
                      {answers[question.id]}
                      {question.unit}
                    </strong>
                  )}
                </span>
                <small>{question.help}</small>
                {question.type === "select" ? (
                  <select
                    value={answers[question.id]}
                    onChange={(event) => updateAnswer(question.id, event.target.value)}
                  >
                    {question.options.map((option) => (
                      <option key={option.label} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    type={question.type}
                    min={question.min}
                    max={question.max}
                    step={question.type === "number" ? "0.1" : "1"}
                    value={answers[question.id]}
                    onChange={(event) => updateAnswer(question.id, event.target.value)}
                  />
                )}
              </label>
            ))}
          </div>
        </form>

        <aside className="result-panel" aria-live="polite">
          <div className="score-ring" style={{ "--score": `${result.score}%` }}>
            <div>
              <span>{result.score}</span>
              <small>/100</small>
            </div>
          </div>
          <p className="result-label">{collegeName || "This college"}</p>
          <h2>Grade {result.grade}</h2>
          <h3>{result.title}</h3>
          <p>{result.note}</p>

          <div className="factor-list">
            <span>Best scoring signals</span>
            {topFactors.map((factor) => (
              <div className="factor-row" key={factor.id}>
                <p>{factor.label}</p>
                <div className="mini-bar">
                  <span style={{ width: `${factor.percent}%` }} />
                </div>
                <strong>{factor.percent}%</strong>
              </div>
            ))}
          </div>
        </aside>
      </section>
    </main>
  );
}

export default App;
