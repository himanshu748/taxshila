import React, { useId, useRef, useState } from "react";
import {
  ArrowRight,
  BookOpenCheck,
  Check,
  CircleCheck,
  FileSearch,
  Headphones,
  Landmark,
  Lightbulb,
  ReceiptText,
  RotateCcw,
  Square,
  Stamp,
} from "lucide-react";
import { caseFile, checkChoice, stipend } from "./detective.js";
import { fmt } from "./lesson.js";
import "./detective.css";

function CaseAudio({ t, lang }) {
  const ref = useRef(null);
  const [state, setState] = useState("idle");
  const playing = state === "playing";
  async function toggle() {
    const audio = ref.current;
    if (!audio.paused) {
      audio.pause();
      audio.currentTime = 0;
      return;
    }
    try {
      await audio.play();
    } catch (error) {
      if (error.name !== "AbortError") setState("error");
    }
  }
  return (
    <div className="det-audio">
      <audio
        ref={ref}
        src={lang === "hi" ? "/case-hi.mp3" : "/case-en.mp3"}
        preload="none"
        onPlaying={() => setState("playing")}
        onPause={() => setState("idle")}
        onEnded={() => setState("idle")}
      />
      <button type="button" onClick={toggle}>
        {playing ? <Square /> : <Headphones />}
        {playing ? t("Stop audio", "आवाज़ रोकें") : t("Listen to case", "सवाल सुनें")}
      </button>
      {state === "error" && (
        <small role="status">
          {t(
            "Audio unavailable. Read the clues below.",
            "आवाज़ उपलब्ध नहीं है। नीचे दिए सुराग पढ़ें।",
          )}
        </small>
      )}
    </div>
  );
}

function Evidence({ record, step, solved, t }) {
  const Icon = [Landmark, Stamp, ReceiptText][step];
  return (
    <div className="det-file">
      <div className="det-records">
        <div className="det-paper" key={step}>
          <div className="det-record-top">
            <Icon aria-hidden="true" />
            {record.title}
            <small>0{step + 1}</small>
          </div>
          <dl>
            {record.rows.map(([label, amount]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{fmt(amount)}</dd>
              </div>
            ))}
          </dl>
          <div className="det-record-foot">
            {t("Fictional record", "काल्पनिक रिकॉर्ड")}
            {solved ? (
              <strong>
                <Check aria-hidden="true" />
                {t("Matched", "मिलान पूरा")}
              </strong>
            ) : (
              <span aria-hidden="true" />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Detective({ t, onContinue, onChoosePath, disabled }) {
  const [step, go] = useState(0);
  const [selection, choose] = useState(null);
  const intro = useId();
  const focus = useRef(null);
  const lang = t("en", "hi");
  const { records, net } = caseFile(t);
  const solved = step === records.length;
  const record = records[solved ? step - 1 : step];
  const result = checkChoice(record, selection);
  function show(index) {
    choose(null);
    go(index);
    requestAnimationFrame(() => focus.current?.focus());
  }
  return (
    <section
      className="detective"
      aria-labelledby={intro}
      data-step={solved ? "solved" : step + 1}
    >
      <div className="det-heading">
        <div>
          <div className="det-eyebrow">
            <FileSearch aria-hidden="true" />
            {t("01 / Investigate · Stipend detective", "01 / पड़ताल · स्टाइपेंड की पड़ताल")}
          </div>
          <h2 id={intro}>{t("Was it all tax?", "क्या पूरा पैसा टैक्स में कटा?")}</h2>
          <p>
            {t(
              "Your offer says ₹20,000. Your bank shows ₹18,000. Follow three fictional records. Each correct answer reveals the next clue.",
              "तय स्टाइपेंड ₹20,000 था। बैंक में ₹18,000 आए। तीन काल्पनिक रिकॉर्ड जाँचें। सही जवाब से अगला सुराग खुलेगा।",
            )}
          </p>
        </div>
        <CaseAudio t={t} key={lang} lang={lang} />
      </div>
      <div
        className="det-board"
        ref={focus}
        tabIndex={-1}
        role="group"
        aria-label={
          solved
            ? t("Case solved", "केस हल हुआ")
            : t(
                `Record ${step + 1} of 3. ${record.title}`,
                `रिकॉर्ड ${step + 1} / 3। ${record.title}`,
              )
        }
      >
        <div className="det-shelf">
          <ol aria-label={t("Evidence trail", "सुराग")}>
            {records.map(({ label }, i) => (
              <li
                key={i}
                aria-current={step === i ? "step" : undefined}
                className={step > i ? "det-done" : ""}
              >
                {step > i ? (
                  <CircleCheck aria-label={t("Checked", "जाँचा")} />
                ) : (
                  <span>{i + 1}</span>
                )}
                {label}
              </li>
            ))}
          </ol>
          <Evidence
            t={t}
            record={record}
            step={solved ? step - 1 : step}
            solved={solved}
          />
        </div>
        {solved ? (
          <div className="det-ask det-solved">
            <div className="det-eyebrow">
              <BookOpenCheck aria-hidden="true" />
              {t("Case solved", "केस हल हुआ")}
            </div>
            <h3>
              {t("Every rupee accounted for.", "हर रुपये का हिसाब मिल गया।")}
            </h3>
            <strong className="det-proof">{net}</strong>
            <p>
              {t(
                `Of the ₹2,000 difference, ${fmt(stipend.tds)} was TDS and ${fmt(stipend.shuttle)} paid for the campus shuttle. Next time, match each deduction to a record before calling it tax.`,
                `₹2,000 के अंतर में ${fmt(stipend.tds)} TDS था और ${fmt(stipend.shuttle)} कैंपस बस का किराया। अगली बार हर कटौती को टैक्स मानने से पहले उसका रिकॉर्ड जाँचें।`,
              )}
            </p>
            <button
              className="det-next"
              type="button"
              disabled={disabled}
              onClick={onContinue}
            >
              {t("Continue to practice", "अभ्यास जारी रखें")}{" "}
              <ArrowRight aria-hidden="true" />
            </button>
            <button className="det-alt" type="button" disabled={disabled} onClick={onChoosePath}>{t("Choose your learning path", "अपना सीखने का रास्ता चुनें")} <ArrowRight aria-hidden="true"/></button>
            <button className="det-reset" type="button" onClick={() => show(0)}>
              <RotateCcw />
              {t("Solve again", "फिर से हल करें")}
            </button>
          </div>
        ) : (
          <div className="det-ask">
            <h3>{record.question}</h3>
            <div className="det-options">
              {record.answers.map(([answer], i) => (
                <button
                  key={i}
                  type="button"
                  data-choice={i}
                  aria-pressed={i === selection}
                  disabled={result?.correct && i !== selection}
                  onClick={() => choose(i)}
                >
                  <span aria-hidden="true">
                    {selection === i && result?.correct ? <Check /> : "ABC"[i]}
                  </span>
                  {answer}
                </button>
              ))}
            </div>
            <div
              role="status"
              aria-live="polite"
              aria-atomic="true"
              className="det-feedback"
            >
              {result?.correct ? (
                <>
                  <strong className="det-proof">{record.proof}</strong>
                  {result.message}
                </>
              ) : result ? (
                <div>
                  <Lightbulb aria-hidden="true" />
                  {result.message}
                </div>
              ) : null}
            </div>
            {result?.correct && (
              <button
                className="det-next"
                type="button"
                onClick={() => show(step + 1)}
              >
                {step === 0
                  ? t("Open tax record", "टैक्स रिकॉर्ड खोलें")
                  : step === 1
                    ? t("Reveal payslip", "पर्ची देखें")
                    : t("Close the case", "नतीजा देखें")}
                <ArrowRight />
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
