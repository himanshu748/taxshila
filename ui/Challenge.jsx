import React, { useState } from "react";
import { Target, Shuffle } from "lucide-react";
import { compute } from "../math.js";
import { fmt } from "./lesson.js";

export function Challenge({ kind, t }) {
  const [round, advance] = useState(0),
    [answer, type] = useState(""),
    [checked, check] = useState(false);
  const n = round % 10,
    gst = kind === "gst",
    tds = kind === "tds";
  const gross = 20000 + n * 1000,
    gap = 2000 + n * 100,
    withheld = 1500 + n * 50;
  const bill = (10 + n) * 118,
    salary = 850000 + n * 30000;
  const x = tds
    ? { kind, a: gross, b: gross - gap, c: withheld, d: 0 }
    : gst
      ? { kind, a: bill, b: 18 }
      : { kind, a: salary };
  const { delta, bands } = compute(x);
  const expected = bands ? bands[2] : delta;
  const prompt = tds
    ? t(
        `You earned ${fmt(gross)} and received ${fmt(gross - gap)}. Verified TDS is ${fmt(withheld)}. How much is still unexplained?`,
        `कमाई ${fmt(gross)}, जमा ${fmt(gross - gap)}, सत्यापित TDS ${fmt(withheld)}। कितनी रकम का हिसाब बाकी है?`,
      )
    : gst
      ? t(
          `Your bill is ${fmt(bill)} including 18% GST. What was the base price?`,
          `18% GST सहित बिल ${fmt(bill)} है। मूल कीमत क्या थी?`,
        )
      : t(
          `Of ${fmt(salary)} in taxable income, how much falls in this example’s 10% band?`,
          `${fmt(salary)} में से कितनी आय इस उदाहरण में 10% के दायरे में है?`,
        );
  const formula = tds
    ? fmt(gross) + " − " + fmt(gross - gap) + " − " + fmt(withheld)
    : gst
      ? fmt(bill) + " ÷ 1.18"
      : fmt(salary) + " − ₹8,00,000";
  const right = Number(answer) === expected;
  return (
    <section className="challenge">
      <div>
        <h2>
          <Target />
          {t("Try it without hints", "खुद हल करें")}
        </h2>
        <p>{prompt}</p>
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          check(true);
        }}
      >
        <div className="actions">
          <label>
            ₹{" "}
            <input
              required
              type="number"
              min="0"
              step=".01"
              aria-label={t("Your answer", "आपका जवाब")}
              value={answer}
              onChange={(e) => {
                type(e.target.value);
                check(false);
              }}
            />
          </label>
          <button className="pill">{t("Check", "जाँचें")}</button>
          <button
            type="button"
            aria-label={t("New problem", "नया सवाल")}
            onClick={() => {
              advance(round + 1);
              type("");
              check(false);
            }}
          >
            <Shuffle />
          </button>
        </div>
        <div role="status">
          {checked &&
            (right
              ? t("Correct! ", "सही! ") + formula + " = " + fmt(expected)
              : t("Try this calculation • ", "यह गणना करें • ") + formula)}
        </div>
      </form>
    </section>
  );
}
