import "./ui/csp-config.js";
import { Paths } from "./ui/Paths.jsx";
import { getPath, pathPreset, nextPathLesson } from "./ui/paths.js";
import { Detective } from "./ui/Detective.jsx";
import { Challenge } from "./ui/Challenge.jsx";
import { Landing, Seal } from "./ui/Landing.jsx";
import { Translate } from "./ui/Translate.jsx";
import { motion, MotionConfig } from "framer-motion";
import React, {
  useState,
  useRef,
  useContext,
  createContext,
  useEffect,
} from "react";
import { createRoot } from "react-dom/client";
import {
  Renderer,
  defineComponent,
  createLibrary,
} from "@openuidev/react-lang";
import { z } from "zod/v4";
import {
  AudioLines,
  Mic,
  ArrowRight,
  BookOpen,
  ReceiptText,
  CalendarDays,
  RotateCcw,
  Volume2,
  Square,
  Check,
  ChartNoAxesCombined,
} from "lucide-react";
import { compute, presets, examples } from "./math.js";
import "./style.css";
import "./cover.css";
import "./launch.css";
import { SarvamEvidence } from "./ui/SarvamEvidence.jsx";
import { Studio } from "./ui/Studio.jsx";
import { parseRoute, practicePath, browserHref } from "./ui/routes.js";
import { programForExercise, componentNames } from "./ui/openui.js";
import "./multipage.css";
import { lesson, fmt } from "./ui/lesson.js";
import {
  Languages,
  ArrowUpRight,
  Lightbulb,
  CircleCheck,
  GraduationCap,
  Wallet,
  SlidersHorizontal,
  X,
} from "lucide-react";

const Lab = createContext(null);
const kinds = ["tds", "gst", "slabs"];
const hindi = [
  "इंटर्नशिप के ₹20,000 में से ₹18,000 मिले। स्टेटमेंट में ₹2,000 TDS है। क्या यही मेरा अंतिम टैक्स है?",
  "₹1,180 में 18% GST शामिल है। असली कीमत कितनी थी?",
  "मेरी कर योग्य आय ₹9 लाख है। क्या पूरी आय पर 10% टैक्स लगेगा?",
];
function Worksheet({ kind }) {
  const { x, update, t, answer, pick, next, live, listen, busy } =
    useContext(Lab);
  const { a, b, c, d } = x;
  const { result, delta, credit, bands } = compute(x);
  const income =
    "https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/itr-2/itr-2-faqs";
  const data = lesson(x, t);
  const { reset, done, preferred } = useContext(Lab);
  const lines =
    kind === "tds"
      ? [
          [t("Deposited", "बैंक में"), b],
          [t("Verified TDS", "सत्यापित TDS"), c],
          [t("Unexplained", "बाकी"), Math.max(0, delta)],
        ]
      : kind === "gst"
        ? [
            [t("Base price", "मूल कीमत"), delta],
            [t("GST", "जीएसटी"), result],
          ]
        : bands.map((v, i) => [i * 5 + "%", v]);
  return (
    <>
      <div className="workspace">
        <section className="paper">
          <div className="row">
            <h2>
              <SlidersHorizontal />
              {t("Try the numbers", "रकम बदलें")}
            </h2>
            <button className="link" onClick={reset} disabled={busy}>
              <RotateCcw />
              {t("Reset", "फिर से")}
            </button>
          </div>
          <p className="hint">
            {t(
              "Edit a figure to see the breakdown change.",
              "रकम बदलें और उसका असर देखें।",
            )}
          </p>
          <div className="fields">
            {data.fields.map((label, i) => {
              const k = "abcd"[i],
                rate = kind === "gst" && i === 1;
              return (
                <label key={k}>
                  {label}
                  <div className="box">
                    {rate ? "%" : "₹"}
                    <input
                      aria-label={label}
                      type="number"
                      min="0"
                      step=".01"
                      max={rate ? 100 : 1200000}
                      disabled={busy}
                      value={x[k]}
                      onFocus={(e) => e.target.select()}
                      onChange={(e) =>
                        update({
                          ...x,
                          [k]: Math.min(
                            rate ? 100 : 1200000,
                            Math.max(
                              0,
                              Number(Number(e.target.value).toFixed(2)),
                            ),
                          ),
                        })
                      }
                    />
                  </div>
                </label>
              );
            })}
          </div>
          {kind === "slabs" && (
            <input
              aria-label={t("Income slider", "आय")}
              type="range"
              min="0"
              max="1200000"
              step="10000"
              value={a}
              disabled={busy}
              onChange={(e) => update({ ...x, a: +e.target.value })}
            />
          )}
          <div className="tip">
            <Lightbulb />
            <span>
              {kind === "tds"
                ? Math.abs(delta) < 0.005
                  ? t(
                      "The deposit and TDS match the gross payment. Try lowering the TDS.",
                      "जमा और TDS का जोड़ सही है। TDS कम करके देखें।",
                    )
                  : delta > 0
                    ? t(
                        fmt(delta) +
                          " is still unexplained. Check the payment statement for other deductions.",
                        fmt(delta) + " का अंतर बाकी है। दूसरी कटौती जाँचें।",
                      )
                    : t(
                        "The deposit and TDS exceed the gross amount. Check your figures.",
                        "जमा और TDS का जोड़ कुल रकम से अधिक है।",
                      )
                : kind === "gst"
                  ? t(
                      "GST is already included. Adding it again counts the same tax twice.",
                      "GST पहले से शामिल है। इसे दोबारा मत जोड़ें।",
                    )
                  : t(
                      "Move from ₹8 lakh to ₹9 lakh. Watch which slice changes.",
                      "आय ₹8 लाख से ₹9 लाख करें। कौन सा हिस्सा बदला?",
                    )}
            </span>
          </div>
        </section>
        <motion.section
          initial={{ rotate: -2, opacity: 0 }}
          whileInView={{ rotate: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="receipt"
          aria-live="polite"
        >
          <div className="row">
            <h2>{t("Your breakdown", "आपका हिसाब")}</h2>
            {live ? (
              <button className="link" disabled={busy} onClick={listen}>
                <Volume2 />
                {t("Listen", "सुनें")}
              </button>
            ) : (
              <small>{t("Practice", "अभ्यास")}</small>
            )}
          </div>
          <div className="row amount">
            <strong>{fmt(result)}</strong>
            <span>
              {data.title}
              <br />
              <small>{data.line}</small>
            </span>
          </div>
          <div className="stack">
            {lines.map(([name, v], i) => (
              <div key={i} className={"color" + i} style={{ flexGrow: v }} />
            ))}
          </div>
          <div className="legend">
            {lines.map(([name, v], i) => (
              <span key={i}>
                <i className={"color" + i} />
                {name} <b>{fmt(v)}</b>
              </span>
            ))}
          </div>
          {bands &&
            bands.map((v, i) => (
              <div key={i} className="row band">
                {fmt(v)} × {i * 5}% <b>{fmt(v * i * 0.05)}</b>
              </div>
            ))}
          <div className="row subtotal">
            {kind === "tds" && delta < 0
              ? t("Deposit + TDS above gross", "कुल से अधिक")
              : data.note}
            <b>{fmt(Math.abs(data.value))}</b>
          </div>
          {kind === "tds" && (
            <>
              <div className="row credit">
                {credit > 0
                  ? t("Possible excess credit", "संभावित अतिरिक्त क्रेडिट")
                  : t("Tax still due in example", "उदाहरण में बकाया कर")}
                <b>{fmt(Math.abs(credit))}</b>
              </div>
              <small>
                {t(
                  "Verified TDS less assumed annual tax",
                  "TDS में से सालाना कर घटाएँ",
                )}{" "}
                · {fmt(c)} − {fmt(d)} = {fmt(credit)}
              </small>
            </>
          )}
        </motion.section>
      </div>
      <div className="study" id="how">
        <section className="explain">
          <h2>
            <BookOpen />
            {t("How it works", "यह कैसे काम करता है")}
          </h2>
          <p>{data.why}</p>
          <a
            href={
              kind === "gst"
                ? "https://cbic-gst.gov.in/pdf/amended-01012022-CGST-Rules-2017-Part-A.pdf#page=34"
                : income
            }
            target="_blank"
            rel="noreferrer"
          >
            {kind === "gst"
              ? "CBIC · CGST Rule 35"
              : "Income Tax Department · AY 2026–27"}{" "}
            <ArrowUpRight />
          </a>
          {live && (
            <Translate
              key={kind + preferred}
              preferred={preferred}
              kind={kind}
              t={t}
              request={request}
            />
          )}
        </section>
        <section className="quiz">
          <small>{t("QUICK CHECK", "खुद जाँचें")}</small>
          <h3>{data.q}</h3>
          {data.options.map((v, i) => (
            <button
              key={i}
              disabled={busy}
              aria-pressed={answer === i}
              className={
                answer === i ? (i === data.correct ? "right" : "wrong") : ""
              }
              onClick={() => {
                pick(i);
                if (i === data.correct) done();
              }}
            >
              {v}
            </button>
          ))}
          {answer !== null &&
            (answer === data.correct ? (
              <div className="row good">
                <Check />
                {t("Correct", "सही")}
                <button disabled={busy} onClick={next}>
                  {t("Next case", "अगला सवाल")}
                  <ArrowRight />
                </button>
              </div>
            ) : (
              <p>
                {t(
                  "Try again. Read the explanation for a clue.",
                  "समझने के लिए विवरण पढ़ें और फिर कोशिश करें।",
                )}
              </p>
            ))}
        </section>
      </div>
    </>
  );
}
const components = ["TdsLedger", "GstSplit", "TaxBands"].map((name, i) =>
  defineComponent({
    name,
    description: "Editable " + name,
    props: z.object({
      a: z.number(),
      b: z.number(),
      c: z.number(),
      d: z.number(),
    }),
    component: ({ props }) => <Sheet kind={kinds[i]} values={props} />,
  }),
);
function Sheet({ kind, values }) {
  const ctx = useContext(Lab);
  return (
    <Lab.Provider value={{ ...ctx, x: { kind, ...values } }}>
      <Worksheet kind={kind} />
    </Lab.Provider>
  );
}
const library = createLibrary({ components });
async function request(path, body) {
  const form = body instanceof FormData;
  const res = await fetch("/api/" + path, {
    method: "POST",
    headers: form ? {} : { "Content-Type": "application/json" },
    body: form ? body : JSON.stringify(body),
  });
  if (!res.ok) {
    if ([429, 503].includes(res.status))
      window.dispatchEvent(new Event("check-service"));
    throw Error();
  }
  return res.json();
}
function RouteLink({ to, navigate, children, ...props }) {
  return <a {...props} href={browserHref(to, location.protocol)} onClick={event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigate(to);
  }}>{children}</a>;
}
function App() {
  const [route, setRoute] = useState(() => parseRoute(location));
  const validSaved = (saved, current) => programForExercise(saved) && saved.kind === kinds[current.index] ? saved : null;
  const [hi, setHi] = useState(false),
    [x, set] = useState(() => validSaved(history.state?.taxshilaExercise, route) ?? pathPreset(route.role, route.index, presets)),
    [answer, pick] = useState(null),
    [text, write] = useState(examples[route.index]),
    [msg, say] = useState(""),
    [live, online] = useState(false),
    [busy, wait] = useState(false),
    [recording, record] = useState(false);
  const [completed, complete] = useState(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("taxshila-progress") || "[]",
      );
      return presets.map((_, i) => saved?.[i] === true);
    } catch {
      return [false, false, false];
    }
  });
  const [preferred, prefer] = useState(null);
  const [selectedPath, selectPath] = useState(route.role);
  const [activePath, setActivePath] = useState(route.role);
  const [origin, setOrigin] = useState(history.state?.taxshilaOrigin === "sarvam" ? "sarvam" : "template");
  const profile = getPath(activePath);
  const [dictating, dictate] = useState(false);
  const [asking, ask] = useState(false);
  function done() {
    complete((previous) => {
      const updated = previous.map((v, i) => i === index || v);
      try {
        localStorage.setItem("taxshila-progress", JSON.stringify(updated));
      } catch {}
      return updated;
    });
  }
  const recorder = useRef(),
    player = useRef();
  const t = (a, b) => (hi ? b : a);
  const index = kinds.indexOf(x.kind);
  const names = profile
    ? t(
        ["Payment & TDS", "GST on a bill", "Annual tax bands"],
        ["भुगतान और TDS", "बिल पर GST", "सालाना कर स्लैब"],
      )
    : t(
        ["My first stipend", "GST on my bill", "My first tax slab"],
        ["पहला स्टाइपेंड", "बिल पर GST", "टैक्स स्लैब"],
      );
  useEffect(() => {
    function refresh() {
      if (location.protocol !== "file:" && !import.meta.env.VITE_PRACTICE_ONLY)
        fetch("/api/status")
          .then((r) => r.json())
          .then((r) => online(r.live))
          .catch(() => {});
    }
    refresh();
    window.addEventListener("check-service", refresh);
    return () => window.removeEventListener("check-service", refresh);
  }, []);
  function update(v) {
    if (!programForExercise(v)) return;
    set(v);
    pick(null);
    say("");
    player.current?.pause();
    if (parseRoute(location).page === "/practice") {
      history.replaceState({ ...history.state, taxshilaExercise: v, taxshilaOrigin: origin }, "");
    }
  }
  function setView(next, saved, source = "template", shouldFocus = true) {
    setRoute(next);
    player.current?.pause();
    ask(false);
    say("");
    if (next.page === "/practice") {
      const values = validSaved(saved, next) ?? pathPreset(next.role, next.index, presets);
      setActivePath(next.role);
      if (next.role) selectPath(next.role);
      set(values);
      pick(null);
      write(samplePrompt(next.index, next.role));
      setOrigin(source === "sarvam" ? "sarvam" : "template");
    }
    if (shouldFocus) requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: "instant" });
      document.getElementById("view-content")?.focus({ preventScroll: true });
    });
  }
  function go(target, { values = null, source = "template", replace = false } = {}) {
    // Keep the active recorder attached until the user stops it.
    if (recording) return;
    const href = browserHref(target, location.protocol);
    const state = values ? { taxshilaExercise: values, taxshilaOrigin: source } : {};
    history[replace ? "replaceState" : "pushState"](state, "", href);
    setView(parseRoute(location), values, source);
  }
  useEffect(() => {
    function restore() {
      const next = parseRoute(location);
      setView(next, history.state?.taxshilaExercise, history.state?.taxshilaOrigin);
    }
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, [hi]);
  useEffect(() => {
    if (location.protocol !== "file:" && location.hash && route.page !== "/") {
      const target = route.page === "/practice" ? practicePath(route.role,route.index) : route.page;
      history.replaceState(history.state, "", target);
    }
    if (route.page === "/practice") write(samplePrompt(route.index,route.role));
  }, []);
  useEffect(() => {
    const titles = {"/":"Learn tax by doing","/case":"Stipend detective","/paths":"Choose your learning path","/practice":"Practice lab","/studio":"OpenUI studio","/technology":"Sarvam and evidence"};
    document.title = titles[route.page] + " · Taxshila";
  }, [route.page]);
  function samplePrompt(i, id, language = hi) {
    if (!id) return (language ? hindi : examples)[i];
    const v = pathPreset(id, i, presets);
    const english = [
      `A fictional payment of ₹${v.a} yields a bank deposit of ₹${v.b}, with verified TDS of ₹${v.c}. What is unexplained?`,
      `A fictional bill of ₹${v.a} includes ${v.b}% GST. What was the original price?`,
      `Assume fictional taxable income of ₹${v.a}, how do the FY 2025–26 new-regime slabs work?`,
    ];
    const translated = [
      `काल्पनिक भुगतान ₹${v.a}, बैंक में ₹${v.b} और सत्यापित TDS ₹${v.c}। कितना अंतर बाकी है?`,
      `काल्पनिक बिल ₹${v.a} में ${v.b}% GST शामिल है। मूल कीमत क्या थी?`,
      `काल्पनिक कर योग्य आय ₹${v.a} है। वित्त वर्ष 2025–26 की नई व्यवस्था के स्लैब कैसे काम करते हैं?`,
    ];
    return (language ? translated : english)[i];
  }
  function choose(i, id = activePath, replace = false) {
    go(practicePath(id,i), { values: pathPreset(id,i,presets), replace });
  }
  function startPath(id) {
    const path = getPath(id);
    if (!path) return;
    selectPath(id);
    choose(path.order[0], id);
  }
  function openGeneralPractice() {
    selectPath(null);
    choose(0, null);
  }
  async function parse() {
    wait(true);
    try {
      const values = await request("list", { text });
      if (!programForExercise(values)) throw Error("Invalid exercise");
      go(practicePath(selectedPath ?? activePath, kinds.indexOf(values.kind)), { values, source: "sarvam" });
      say(t("Verify the extracted figures before practising.", "पहले रकम जाँच लें।"));
    } catch {
      say(
        t(
          "Could not match this case. Check the figures or use an example.",
          "उदाहरण चुनें या रकम जाँचें।",
        ),
      );
    } finally {
      wait(false);
    }
  }
  async function mic(answerCallback = null) {
    if (recording) {
      if (recorder.current.state === "recording") recorder.current.stop();
      return;
    }
    let stream;
    const feedback = (message) =>
      answerCallback ? answerCallback(null, message) : say(message);
    dictate(Boolean(answerCallback));
    try {
      player.current?.pause();
      document.querySelector(".det-audio audio")?.pause();
      wait(true);
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const rec = (recorder.current = new MediaRecorder(stream)),
        chunks = [];
      rec.ondataavailable = (e) => chunks.push(e.data);
      rec.onstop = async () => {
        clearTimeout(timer);
        stream.getTracks().forEach((t) => t.stop());
        record(false);
        wait(true);
        const form = new FormData();
        form.append(
          "file",
          new Blob(chunks, { type: rec.mimeType.split(";")[0] }),
          "list",
        );
        try {
          const transcript = (await request("hear", form)).text;
          if (answerCallback) {
            answerCallback(transcript);
            return;
          }
          write(transcript);
          say(
            t(
              "Check the transcript before continuing.",
              "आगे बढ़ने से पहले शब्द जाँचें।",
            ),
          );
        } catch {
          feedback(
            t(
              "Could not transcribe. Type instead or try again.",
              "आवाज़ समझ नहीं आई। लिखें या दोबारा बोलें।",
            ),
          );
        } finally {
          dictate(false);
          wait(false);
        }
      };
      rec.start();
      record(true);
      feedback(t("Listening…", "सुन रहे हैं…"));
      const timer = setTimeout(
        () => {
          if (rec.state === "recording") rec.stop();
        },
        answerCallback ? 8000 : 20000,
      );
    } catch {
      stream?.getTracks().forEach((t) => t.stop());
      dictate(false);
      feedback(t("Microphone unavailable.", "माइक्रोफ़ोन उपलब्ध नहीं है।"));
    } finally {
      wait(false);
    }
  }
  async function playSummary(values) {
    wait(true);
    try {
      player.current?.pause();
      const { audio } = await request("speak", {
        ...values,
        lang: t("en", "hi"),
      });
      document.querySelector(".det-audio audio")?.pause();
      player.current = new Audio("data:audio/wav;base64," + audio);
      await player.current.play();
      return player.current;
    } catch {
      say(t("Could not play audio.", "ऑडियो नहीं चला।"));
    } finally {
      wait(false);
    }
  }
  useEffect(() => {
    function pauseOtherAudio(e) {
      if (e.target instanceof HTMLMediaElement) player.current?.pause();
    }
    document.addEventListener("play", pauseOtherAudio, true);
    return () => document.removeEventListener("play", pauseOtherAudio, true);
  }, []);
  const response = programForExercise(x);
  const blocked = busy || recording;
  const headings = t(
    [
      "Does the payment add up?",
      "How much GST did I pay?",
      "Is all my income taxed at 10%?",
    ],
    ["क्या पूरा भुगतान मिला?", "मैंने कितना GST दिया?", "क्या पूरी आय पर 10% कर है?"],
  );
  return (
    <>
      <header id="top" className="site-header">
        <div className="wrap row">
          <div className="brand"><RouteLink to="/" navigate={go}><Seal />Taxshila</RouteLink></div>
          <nav className="site-nav" aria-label={t("Main navigation", "मुख्य नेविगेशन")}>
            {[
              ["/case",t("Case","केस")],
              ["/paths",t("Courses","रास्ते")],
              [practicePath(activePath,index),t("Practice","अभ्यास")],
              ["/studio",t("AI Studio","AI स्टूडियो")],
              ["/technology",t("Technology","तकनीक")],
            ].map(([to,label])=><RouteLink key={to.split("?")[0]} to={to} navigate={go} className="site-tab" aria-current={route.page===to.split("?")[0]?"page":undefined}>{label}</RouteLink>)}
          </nav>
          <button
            className="language"
            disabled={blocked}
            onClick={() => {
              document.documentElement.lang = hi ? "en" : "hi";
              setHi(!hi);
              if (
                [
                  ...examples,
                  ...hindi,
                  ...kinds.map((_, i) => samplePrompt(i, activePath, hi)),
                ].includes(text)
              )
                write(samplePrompt(index, activePath, !hi));
              say("");
              player.current?.pause();
            }}
          >
            <Languages />
            {t("हिन्दी", "English")}
          </button>
          {route.page === "/" && <RouteLink className="pill" to="/case" navigate={go}>{t("Get started", "शुरू करें")} <ArrowUpRight /></RouteLink>}
        </div>
      </header>
      <div id="view-content" tabIndex={-1} className={"view-content view-"+(route.page.slice(1)||"home")}>
      {route.page === "/" && <>
      <Landing
        live={live}
        speak={(c) => playSummary({ ...presets[0], c })}
        player={player}
        t={t}
        disabled={blocked}
        navigate={go}
        begin={(c) => {
          selectPath(null);
          go(practicePath(null,0), { values: { ...presets[0], c } });
        }}
      />
      <section className="home-next wrap" aria-label={t("Choose how to learn", "कैसे सीखें चुनें")}>
        <h2>{t("Start anywhere. Learn at your pace.", "कहीं से शुरू करें। अपनी गति से सीखें।")}</h2>
        <div className="home-route-grid">
          {[
            ["/case","01",t("Solve a mystery","पहेली सुलझाएँ"),t("Three records. One missing amount.","तीन रिकॉर्ड। एक बाकी रकम।")],
            ["/paths","02",t("Find your learning path","अपना रास्ता चुनें"),t("Six kinds of income, distinct examples.","छह तरह की कमाई, अलग उदाहरण।")],
            [practicePath(activePath,index),"03",t("Practise the numbers","रकम से अभ्यास करें"),t("Interactive TDS, GST and tax bands.","इंटरैक्टिव TDS, GST और टैक्स स्लैब।")],
            ["/studio","04",t("Build an OpenUI case","OpenUI केस बनाएँ"),t("A typed program becomes a real worksheet.","टाइप किया प्रोग्राम असली अभ्यास बनता है।")],
          ].map(([to,n,title,copy])=><RouteLink key={n} to={to} navigate={go}><small>{n}</small><strong>{title}</strong><span>{copy}</span><ArrowRight aria-hidden="true"/></RouteLink>)}
        </div>
      </section></>}
      {route.page === "/case" && <div className="wrap" id="case" tabIndex={-1}>
        <Detective
          t={t}
          onContinue={() =>
            activePath || selectedPath
              ? startPath(activePath || selectedPath)
              : openGeneralPractice()
          }
          onChoosePath={() => go("/paths")}
          disabled={blocked}
        />
      </div>}
      {route.page === "/paths" && <Paths
        t={t}
        selected={selectedPath}
        choose={selectPath}
        start={startPath}
        disabled={blocked}
      />}
      {route.page === "/practice" && <main className="wrap" id="lessons">
        {profile && (
          <div className="path-current">
            <span>
              {t("Learning path", "सीखने का रास्ता")} · {t(...profile.label)}
            </span>
            <RouteLink to="/paths" navigate={go}>{t("Change path", "रास्ता बदलें")}</RouteLink>
            <button
              className="link"
              disabled={blocked}
              onClick={openGeneralPractice}
            >
              {t("General examples", "सामान्य उदाहरण")}
            </button>
          </div>
        )}
        {completed.every(Boolean) && <div className="completion-banner" role="status"><CircleCheck aria-hidden="true"/><div><strong>{t("Three core skills unlocked!", "तीन मुख्य कौशल पूरे हुए!")}</strong><span>{t("Revisit a worksheet or try another learning path; your learning progress is saved on this device.", "अभ्यास या नया रास्ता चुनें। आपकी प्रगति इसी डिवाइस में सुरक्षित है।")}</span></div><RouteLink to="/paths" navigate={go}>{t("Choose a new path", "नया रास्ता चुनें")} <ArrowRight aria-hidden="true"/></RouteLink></div>}
        <div className="row lessonhead">
          <h2>{t("Practice lab", "अभ्यास")}</h2>
          <div className="progress">
            <div>
              {completed.map((v, i) => (
                <i key={i} className={v ? "passed" : ""} />
              ))}
            </div>
            {completed.filter(Boolean).length}/3 {t("complete", "पूरे")}
          </div>
        </div>
        <nav>
          {(profile?.order ?? [0, 1, 2]).map((i) => {
            const name = names[i];
            const Icon = completed[i]
              ? CircleCheck
              : [Wallet, ReceiptText, ChartNoAxesCombined][i];
            return (
              <button
                disabled={blocked}
                key={i}
                aria-pressed={index === i}
                onClick={() => choose(i)}
              >
                <Icon />
                {name}
              </button>
            );
          })}
        </nav>
        <div className="hero">
          <div>
            <small>
              {t("LESSON", "पाठ")} 0
              {(profile?.order ?? [0, 1, 2]).indexOf(index) + 1} / 03 <i />{" "}
              {["TDS", "GST", t("INCOME TAX", "आयकर")][index]}
            </small>
            <h1>{headings[index]}</h1>
            <span className="path-scenario-label">
              {t(
                "Separate fictional practice example · not the detective case",
                "अलग काल्पनिक अभ्यास · पड़ताल वाला केस नहीं",
              )}
            </span>
            <p>
              {
                [
                  t(
                    `You earned ${fmt(x.a)} and received ${fmt(x.b)}. Your statement shows ${fmt(x.c)} in TDS. Does that explain the difference?`,
                    `कमाई ${fmt(x.a)}, बैंक में जमा ${fmt(x.b)}, सत्यापित TDS ${fmt(x.c)}। क्या पूरा अंतर समझ आया?`,
                  ),
                  t(
                    `The bill is ${fmt(x.a)} including ${x.b}% GST. What was the original price?`,
                    `${x.b}% GST सहित बिल ${fmt(x.a)} है। मूल कीमत क्या थी?`,
                  ),
                  t(
                    `Taxable income is ${fmt(x.a)}. Which part falls into each band?`,
                    `कर योग्य आय ${fmt(x.a)} है। हर स्लैब में कितनी रकम आती है?`,
                  ),
                ][index]
              }
            </p>
          </div>
          <div className="lessonIcon">
            {React.createElement(
              [Wallet, ReceiptText, ChartNoAxesCombined][index],
              { size: 50 },
            )}
          </div>
        </div>
        <details className="openui-inspect">
          <summary><span><AudioLines aria-hidden="true"/>{t("Rendered by OpenUI", "OpenUI से रेंडर")} · {componentNames[x.kind]}</span><strong>{origin === "sarvam" ? t("Sarvam 105B input", "Sarvam 105B इनपुट") : t("Deterministic practice", "तय अभ्यास")}</strong></summary>
          <p>{t("This exact schema-validated program selects and parameterizes the interactive worksheet below. Edits update the program; arithmetic stays local.", "यही स्कीमा से जाँचा प्रोग्राम नीचे का अभ्यास चुनता और रकम देता है। बदलाव प्रोग्राम में आते हैं; गणना स्थानीय रहती है।")}</p>
          <pre><code data-testid="openui-program">{response}</code></pre>
          <RouteLink to="/studio" navigate={go}>{t("Open the AI Studio", "AI स्टूडियो खोलें")} <ArrowRight aria-hidden="true"/></RouteLink>
        </details>
        {!live && <div className="practice-mode-note">{t("Practice mode: no model requests are being made. The interactive OpenUI worksheet works offline.", "अभ्यास मोड: मॉडल को अनुरोध नहीं भेजे जा रहे। इंटरैक्टिव OpenUI अभ्यास ऑफलाइन चलता है।")}</div>}
        {live && (
          <section className="voice" id="voice">
            <div className="row">
              <h2>
                <AudioLines />
                {t("Try your own example", "अपना उदाहरण दें")}
              </h2>
              <button disabled={blocked} onClick={() => ask(!asking)}>
                {asking ? <X /> : <Mic />}
                {asking
                  ? t("Close", "बंद करें")
                  : t("Ask by voice or text", "बोलें या लिखें")}
              </button>
            </div>
            {asking && (
              <>
                <p>
                  {t(
                    "Use fictional figures only. Audio and text go to Sarvam. Review the transcript before opening a worksheet.",
                    "केवल काल्पनिक रकम दें। ऑडियो और टेक्स्ट Sarvam को भेजे जाते हैं।",
                  )}
                </p>
                <textarea
                  aria-label="Question"
                  disabled={blocked}
                  value={text}
                  maxLength={600}
                  onChange={(e) => write(e.target.value)}
                />
                <div className="row">
                  <button disabled={busy || dictating} onClick={() => mic()}>
                    {recording && !dictating ? <Square /> : <Mic />}
                    {recording && !dictating
                      ? t("Stop", "रोकें")
                      : t("Speak", "बोलें")}
                  </button>
                  <button
                    disabled={blocked || !text.trim()}
                    onClick={async () => {
                      wait(true);
                      try {
                        const { language } = await request("language", {
                          text,
                        });
                        prefer(language);
                        say(
                          language
                            ? t("Reading language detected · ", "भाषा · ") +
                                language
                            : t(
                                "Choose a reading language manually.",
                                "भाषा चुनें।",
                              ),
                        );
                      } catch {
                        say(
                          t("Could not detect language.", "भाषा पहचान विफल।"),
                        );
                      } finally {
                        wait(false);
                      }
                    }}
                  >
                    {t("Detect language", "भाषा पहचानें")}
                  </button>
                  <button disabled={blocked || !text.trim()} onClick={parse}>
                    {busy ? "…" : t("Open worksheet", "अभ्यास खोलें")}
                    <ArrowRight />
                  </button>
                </div>
              </>
            )}
            <div role="status">{msg}</div>
          </section>
        )}
        <Lab.Provider
          value={{
            x,
            t,
            update,
            answer,
            pick,
            preferred,
            busy: blocked,
            live,
            listen: () => playSummary(x),
            done,
            reset: () => choose(index, activePath, true),
            next: () => choose(nextPathLesson(activePath, index)),
          }}
        >
          <Renderer library={library} response={response} isStreaming={false} />
        </Lab.Provider>
        <Challenge
          key={`${x.kind}:${activePath ?? "general"}`}
          kind={x.kind}
          pathId={activePath}
          t={t}
          mic={mic}
          live={live}
          recording={recording && dictating}
          blocked={blocked}
        />
      </main>}
      {route.page === "/studio" && <Studio t={t} profile={selectedPath ?? activePath} live={live} blocked={blocked} recording={recording} text={text} setText={write} exampleText={samplePrompt} mic={mic} parse={parse} openTemplate={choose} status={msg}/>}
      {route.page === "/technology" && <SarvamEvidence t={t} live={live} />}
      </div>
      <footer className="wrap row">
        <span>
          {t(
            "Fictional figures for learning only · India · FY 2025–26",
            "केवल काल्पनिक उदाहरण · भारत · वित्त वर्ष 2025–26",
          )}
        </span>
        <span>
          {live
            ? t("Sarvam voice available", "Sarvam सक्रिय")
            : t(
                "Practice mode · Recorded case audio",
                "अभ्यास · रिकॉर्ड किया गया सवाल",
              )}
        </span>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")).render(
  <MotionConfig reducedMotion="user">
    <App />
  </MotionConfig>,
);
