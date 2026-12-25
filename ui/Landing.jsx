import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Play,
  AudioLines,
  Wallet,
  CircleCheck,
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
export function Landing({ t, begin, disabled }) {
  const reduced = useReducedMotion(),
    [tds, setTds] = React.useState(1500);
  const money = (v) => "₹" + v.toLocaleString("en-IN");
  const dialog = React.useRef(null);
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
      <div className="cover wrap">
        <div className="pitch">
          <motion.div className="eyebrow" {...enter(0)}>
            <AudioLines size={18} />
            {t("Voice lessons powered by Sarvam", "Sarvam के साथ बोलकर सीखें")}
          </motion.div>
          <motion.h1 {...enter(0.08)}>
            {t(
              <>
                Your first
                <br />
                paycheck,
                <br />
                <em>decoded.</em>
              </>,
              <>
                पहली कमाई,
                <br />
                <em>आसान हिसाब।</em>
              </>,
            )}
          </motion.h1>
          <motion.p {...enter(0.15)}>
            {t(
              "Where did that ₹2,000 go? Make sense of TDS, GST and tax slabs with hands-on lessons for Indian students.",
              "₹2,000 कहाँ गए? खुद रकम बदलकर टीडीएस, जीएसटी और टैक्स स्लैब समझें।",
            )}
          </motion.p>
          <motion.div className="actions" {...enter(0.22)}>
            <button
              className="pill"
              disabled={disabled}
              onClick={() => begin(tds)}
            >
              {t("Try the payslip", "हिसाब देखें")} <ArrowRight />
            </button>
            <button
              className="watch"
              onClick={() => {
                dialog.current.showModal();
                dialog.current
                  .querySelector("video")
                  .play()
                  .catch(() => {});
              }}
            >
              <Play size={16} fill="currentColor" />
              {t("Watch demo", "डेमो देखें")}
            </button>
          </motion.div>
        </div>
        <motion.div className="vista" {...enter(0.18)}>
          <div className="sunburst" aria-hidden="true">
            ₹
          </div>
          <motion.div
            className="slip"
            initial={reduced ? false : { rotate: 7 }}
            animate={{ rotate: 0 }}
            transition={{ duration: 1 }}
          >
            <div className="row sliphead">
              <Wallet /> {t("Internship payslip", "स्टाइपेंड पर्ची")}
              <small>{t("Sample", "उदाहरण")}</small>
            </div>
            <div className="row">
              {t("Promised", "तय रकम")}
              <b>₹20,000</b>
            </div>
            <div className="row">
              {t("In your bank", "बैंक में")}
              <b>₹18,000</b>
            </div>
            <label htmlFor="deduction" className="row">
              {t("Verified TDS", "सत्यापित टीडीएस")}
              <b>{money(tds)}</b>
            </label>
            <input
              id="deduction"
              type="range"
              min="0"
              max="2000"
              step="100"
              value={tds}
              onChange={(e) => setTds(+e.target.value)}
            />
            <div className="balance row" aria-live="polite">
              {tds === 2000 ? (
                <>
                  <CircleCheck />
                  {t("Fully explained", "पूरा हिसाब मिला")}
                </>
              ) : (
                t("Still unexplained", "बाकी अंतर")
              )}
              <strong>{money(2000 - tds)}</strong>
            </div>
          </motion.div>
          <div className="footnote">
            {t("Slide the TDS amount to explore", "टीडीएस बदलकर देखें")}
          </div>
        </motion.div>
      </div>
      <dialog
        ref={dialog}
        aria-label="Taxshila demo"
        onClose={() => dialog.current.querySelector("video").pause()}
      >
        <button onClick={() => dialog.current.close()}>
          {t("Close", "बंद करें")} ×
        </button>
        <video src="/demo.mp4" controls playsInline preload="none" />
      </dialog>
    </div>
  );
}
