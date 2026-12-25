import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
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
export function Landing({ t }) {
  const reduced = useReducedMotion();
  const appear = (delay) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, ease: "easeOut", delay },
        };
  return (
    <div className="landing">
      <div className="intro">
        <motion.div className="crest" {...appear(0)}>
          <Seal />
        </motion.div>
        <motion.h1 {...appear(0.08)}>
          {t(
            <>
              The art of
              <br />
              <em>understanding</em> tax.
            </>,
            <>
              टैक्स समझने
              <br />
              की कला।
            </>,
          )}
        </motion.h1>
        <motion.p {...appear(0.16)}>
          {t(
            "Explore TDS, GST and income tax with examples you can change.",
            "रकम बदलकर टीडीएस, जीएसटी और आयकर समझें।",
          )}
        </motion.p>
        <motion.a
          className="pill"
          href="#lessons"
          {...appear(0.22)}
          whileHover={reduced ? {} : { y: -3 }}
        >
          {t("Start learning", "सीखना शुरू करें")}
          <ArrowRight />
        </motion.a>
      </div>
    </div>
  );
}
