import React, { useState } from "react";
import {
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  ChevronRight,
  CircleCheck,
  GraduationCap,
  Landmark,
  ReceiptText,
  Sparkles,
  Wallet,
} from "lucide-react";
import {
  getPath,
  paths,
  sources,
  incomeBridges,
  bridgeResult,
} from "./paths.js";
import "./paths.css";
import { fmt } from "./lesson.js";
const icons = [
  GraduationCap,
  BookOpen,
  BriefcaseBusiness,
  ReceiptText,
  Sparkles,
  Wallet,
];
const labels = [
  ["Payment & TDS", "भुगतान और TDS"],
  ["GST inside a bill", "बिल में GST"],
  ["Annual income bands", "सालाना आय स्लैब"],
];
const refLabels = {
  salary: ["Salary & returns", "वेतन और रिटर्न"],
  business: ["Business / profession", "व्यापार / पेशा"],
  credits: ["TDS & credits", "TDS और क्रेडिट"],
  returns: ["Tax-year & returns", "कर वर्ष और रिटर्न"],
  gst: ["GST · Rule 35", "GST · नियम 35"],
};
function IncomeBridge({ path, t, disabled }) {
  const spec = incomeBridges[path.id];
  const [values, setValues] = useState(spec.values);
  const result = bridgeResult(path.id, values);
  const tr = (pair) => t(...pair);
  return (
    <section
      className="path-bridge"
      aria-label={t("Income composition practice", "आय के हिस्सों का अभ्यास")}
    >
      <div>
        <small>{t("INCOME COMPOSITION · PRACTICE", "आय के हिस्से · अभ्यास")}</small>
        <h3>
          {t(
            "Receipts are not always taxable income",
            "प्राप्त रकम हमेशा कर योग्य आय नहीं होती",
          )}
        </h3>
        <p>{tr(spec.note)}</p>
      </div>
      <div className="path-bridge-calc">
        {spec.labels.map((label, i) => (
          <label key={i}>
            {tr(label)}
            <input
              disabled={disabled}
              type="number"
              inputMode="decimal"
              min="0"
              max="10000000"
              step=".01"
              value={values[i]}
              onChange={(e) =>
                setValues((current) =>
                  current.map((v, j) =>
                    j === i
                      ? Math.max(
                          0,
                          Math.min(10000000, Number(e.target.value) || 0),
                        )
                      : v,
                  ),
                )
              }
            />
          </label>
        ))}
        <div role="status" className="path-bridge-result">
          {result === null ? (
            <p>
              {t(
                "Costs exceed the related receipts. This simple example does not model losses; review the figures.",
                "खर्च संबंधित प्राप्त रकम से ज़्यादा हैं। यह सरल उदाहरण नुकसान का हिसाब नहीं लगाता; रकम जाँचें।",
              )}
            </p>
          ) : (
            <>
              <small>{tr(spec.result)}</small>
              <strong>{fmt(result)}</strong>
              <span>
                {path.id === "mixed"
                  ? `${fmt(values[0])} + ${fmt(values[1])} − ${fmt(values[2])}`
                  : values.map(fmt).join(" − ")}
              </span>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
export function Paths({ t, selected, choose, start, disabled }) {
  const [answers, setAnswers] = useState({});
  const path = getPath(selected);
  const tr = (pair) => t(...pair);
  const answer = path ? answers[path.id] : undefined;
  return (
    <section
      className="path-section wrap"
      id="paths"
      aria-labelledby="path-heading"
    >
      <div className="path-intro">
        <small>
          {t("02 / CHOOSE · YOUR LEARNING PATH", "02 / चुनें · आपका सीखने का रास्ता")}
        </small>
        <h2 id="path-heading">
          {t("How do you earn?", "आपकी कमाई कैसे होती है?")}
        </h2>
        <p>
          {t(
            "Choose the situation closest to yours. The same tax concepts, different examples and records. No login, real income or personal data needed.",
            "अपनी स्थिति चुनें। कर के वही विचार, अलग उदाहरण और रिकॉर्ड। लॉगिन, असली आय या निजी जानकारी की ज़रूरत नहीं।",
          )}
        </p>
      </div>
      <div
        className="path-grid"
        role="group"
        aria-label={t("Choose an income situation", "आय की स्थिति चुनें")}
      >
        {paths.map((p, i) => {
          const Icon = icons[i];
          return (
            <button
              key={p.id}
              className="path-option"
              aria-pressed={selected === p.id}
              disabled={disabled}
              onClick={() => choose(p.id)}
            >
              <span className="path-icon">
                <Icon aria-hidden="true" />
              </span>
              <span className="path-option-copy">
                <strong>{tr(p.label)}</strong>
                <small>{tr(p.summary)}</small>
              </span>
              {selected === p.id ? (
                <CircleCheck aria-hidden="true" />
              ) : (
                <ChevronRight aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>
      {path && (
        <article className="path-detail">
          <div className="path-info">
            <small>{t("YOUR STARTING POINT", "आपकी शुरुआत")}</small>
            <h3>{tr(path.label)}</h3>
            <p>{tr(path.focus)}</p>
            <ol
              className="path-route"
              aria-label={t("Recommended lesson order", "पाठों का सुझाया क्रम")}
            >
              {path.order.map((lesson, i) => (
                <li key={lesson}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {tr(labels[lesson])}
                </li>
              ))}
            </ol>
            <button
              className="pill"
              disabled={disabled}
              onClick={() => start(path.id)}
            >
              {t("Start my practice", "मेरा अभ्यास शुरू करें")}{" "}
              <ArrowRight aria-hidden="true" />
            </button>
          </div>
          <div className="path-records">
            <h3>
              <Landmark aria-hidden="true" />
              {t("What to keep handy", "कौन से रिकॉर्ड रखें")}
            </h3>
            <ul>
              {path.records.map((r, i) => (
                <li key={i}>{tr(r)}</li>
              ))}
            </ul>
            <h4>{t("One thing to check", "एक बात जाँचें")}</h4>
            <p>{tr(path.question)}</p>
            <div className="path-answers">
              {path.options.map((o, i) => (
                <button
                  key={i}
                  disabled={disabled}
                  aria-pressed={answer === i}
                  onClick={() => setAnswers((a) => ({ ...a, [path.id]: i }))}
                >
                  {tr(o)}
                </button>
              ))}
            </div>
            {answer !== undefined && (
              <p role="status" className="path-feedback">
                {answer === path.correct
                  ? t("Correct. ", "सही। ")
                  : t("Not quite. ", "फिर सोचें। ")}
                {tr(path.explanation)}
              </p>
            )}
            <div className="path-refs">
              {path.refs.map((r) => (
                <a key={r} href={sources[r]} target="_blank" rel="noreferrer">
                  {tr(refLabels[r])} ↗
                </a>
              ))}
            </div>
          </div>
        </article>
      )}
      {path && incomeBridges[path.id] && (
        <IncomeBridge key={path.id} path={path} t={t} disabled={disabled} />
      )}
      <p className="path-note">
        {t(
          "Educational examples only · FY 2025–26 / AY 2026–27 · Role alone does not determine tax category, rate, GST registration, filing obligation or refund. For another year or real decisions, check current official rules.",
          "केवल सीखने के उदाहरण · वित्त वर्ष 2025–26 / निर्धारण वर्ष 2026–27 · सिर्फ काम से कर श्रेणी, दर, GST पंजीकरण, रिटर्न या रिफंड तय नहीं होते। दूसरे वर्ष या वास्तविक निर्णय के लिए आधिकारिक नियम जाँचें।",
        )}
      </p>
    </section>
  );
}
