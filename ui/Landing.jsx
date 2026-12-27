import React from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  Play,
  AudioLines,
  Wallet,
  Volume2,
  Square,
} from "lucide-react";
export function Seal() {
  return (
    <svg
      viewBox="0 0 88 70"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path d="M8 66H80M12 63h19m26 0h19M14 60h15m30 0h15M16 59V25h11v34m34 0V25h11v34M20 56V29m4 0v27m41 0V29m4 0v27M12 25h19v-4H12zm45 0h19v-4H57zM15 20Q44 -13 73 20M25 21Q44 2 63 21M9 21h24m22 0h24M44 6v8M33 8l3 7m19-7-3 7M24 13l5 5m35-5-5 5M11 66h18v-3m30 0v3h18" />
      <path d="M36 21q8-8 16 0m-21 5h26M13 28h17m28 0h17M41 4h6l-1 11h-4z" />
    </svg>
  );
}
export function Landing({ t, begin, disabled, live, speak, player }) {
  const reduced = useReducedMotion(),
    [tds, setTds] = React.useState(1500);
  const money = (v) => "₹" + v.toLocaleString("en-IN");
  const dialog = React.useRef(null);
  const { scrollY } = useScroll();
  const drift = useTransform(scrollY, [0, 800], [0, 36]);
  const [voice, status] = React.useState("idle");
  const stop = () => {
    player.current?.pause();
    status("idle");
  };
  async function narrate() {
    if (voice === "playing") {
      stop();
      return;
    }
    status("loading");
    const clip = await speak(tds);
    if (!clip) {
      status("failed");
      return;
    }
    status("playing");
    const reset = () => status("idle");
    clip.addEventListener("pause", reset, { once: true });
    clip.addEventListener("ended", reset, { once: true });
  }
  const enter = (delay) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { delay, duration: 0.65, ease: [0.2, 0.7, 0.2, 1] },
        };
  return (
    <div className="stage">
      <motion.div
        aria-hidden="true"
        className="panorama"
        style={{ y: reduced ? 0 : drift }}
      />
      <div className="cover wrap">
        <div className="pitch">
          <motion.div className="eyebrow" {...enter(0)}>
            <AudioLines size={18} />
            {t(
              "Taxshila  ·  A tax school for students and early earners",
              "Taxshila  ·  छात्रों और नई कमाई करने वालों की टैक्स पाठशाला",
            )}
          </motion.div>
          <motion.h1 {...enter(0.07)}>
            {t(
              <>
                Learn tax <em>by doing.</em>
              </>,
              <>
                खुद करके <em>टैक्स सीखें।</em>
              </>,
            )}
          </motion.h1>
          <motion.p {...enter(0.14)}>
            {t(
              "Student, intern, employee or independent earner? Find your own learning path, then practise payment deductions, GST and income tax with fictional examples.",
              "छात्र, इंटर्न, कर्मचारी या स्वतंत्र काम करने वाले? अपना रास्ता चुनें और काल्पनिक उदाहरणों से कटौती, GST और आयकर समझें।",
            )}
          </motion.p>
        </div>
        <motion.div className="vista" {...enter(0.18)}>
          <motion.div
            className="sunburst"
            aria-hidden="true"
            animate={reduced ? {} : { y: [0, -7, 0], rotate: [14, 23, 14] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
          >
            ₹
          </motion.div>
          <div className="slip">
            <div className="row sliphead">
              <Wallet size={19} />
              {t("Sample stipend", "स्टाइपेंड का उदाहरण")}
              {live && (
                <button className="speak" disabled={disabled} onClick={narrate}>
                  {voice === "playing" ? (
                    <Square size={15} />
                  ) : (
                    <Volume2 size={16} />
                  )}
                  {voice === "playing"
                    ? t("Stop", "रोकें")
                    : voice === "loading"
                      ? t("Loading…", "लोड हो रहा है…")
                      : t("Listen", "सुनें")}
                </button>
              )}
            </div>
            {voice === "failed" && (
              <small role="status">
                {t(
                  "Audio unavailable. Try again later.",
                  "आवाज़ अभी उपलब्ध नहीं है।",
                )}
              </small>
            )}
            <div className="ledger">
              <span>
                {t("Offered", "तय रकम")}
                <b>₹20,000</b>
              </span>
              <span>
                {t("Received", "बैंक में")}
                <b>₹18,000</b>
              </span>
              <span aria-live="polite">
                {t("Unexplained", "बाकी अंतर")}
                <b>{money(2000 - tds)}</b>
              </span>
            </div>
            <label htmlFor="deduction" className="row">
              {t("TDS (tax deducted at source)", "TDS (स्रोत पर कटा कर)")}
              <b>{money(tds)}</b>
            </label>
            <input
              id="deduction"
              disabled={disabled}
              type="range"
              min="0"
              max="2000"
              step="100"
              value={tds}
              aria-valuetext={money(tds)}
              onChange={(e) => {
                stop();
                setTds(+e.target.value);
              }}
            />
          </div>
        </motion.div>
        <motion.div className="actions" {...enter(0.22)}>
          <button
            className="pill"
            disabled={disabled}
            onClick={() => {
              stop();
              if (tds === 1500)
                document.getElementById("case").scrollIntoView();
              else begin(tds);
            }}
          >
            {tds === 1500
              ? t("Solve the ₹500 mystery", "₹500 की पहेली सुलझाएँ")
              : t("Explore this payslip", "हिसाब देखें")}
            <ArrowRight />
          </button>
          <button
            className="watch"
            disabled={disabled}
            onClick={() => {
              stop();
              dialog.current.showModal();
              dialog.current
                .querySelector("video")
                .play()
                .catch(() => {});
            }}
          >
            <Play size={15} fill="currentColor" />
            {t("Watch demo", "डेमो देखें")}
          </button>
        </motion.div>
      </div>
      <motion.div className="bubble pupil" {...enter(0.4)}>
        {t("Where did ₹2,000 go?", "₹2,000 कहाँ गए?")}
      </motion.div>
      <motion.div className="bubble guide" {...enter(0.55)}>
        {tds === 2000
          ? t("TDS explains the full gap.", "पूरा अंतर TDS है।")
          : tds === 0
            ? t("Check the payment statement.", "भुगतान का विवरण देखें।")
            : t(
                money(tds) +
                  " was withheld. Check the other " +
                  money(2000 - tds) +
                  ".",
                money(tds) + " का TDS कटा। बाकी " + money(2000 - tds) + " जाँचें।",
              )}
      </motion.div>
      <dialog
        ref={dialog}
        aria-label="Taxshila demo"
        onClose={() => dialog.current.querySelector("video").pause()}
      >
        <button onClick={() => dialog.current.close()}>
          {t("Close", "बंद करें")} ×
        </button>
        <video src="/mystery.mp4" controls playsInline preload="none" />
      </dialog>
    </div>
  );
}
