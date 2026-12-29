import { spokenAmount } from "./spoken.js";
import React, { useState } from "react";
import { Target, Shuffle, Mic, Square } from "lucide-react";
import { compute, presets, matchesMoney } from "../math.js";
import { pathPreset } from "./paths.js";
import { fmt } from "./lesson.js";

export function Challenge({ kind, t, live, mic, recording, blocked, pathId }) {
  const [heard, report] = useState("");
  const [round, advance] = useState(0),
    [answer, type] = useState(""),
    [checked, check] = useState(false);
  const n = round % 10,
    gst = kind === "gst",
    tds = kind === "tds";
  const pay = pathPreset(pathId, 0, presets),
    purchase = pathPreset(pathId, 1, presets),
    annual = pathPreset(pathId, 2, presets);
  const gross = pay.a + n * 1000,
    gap = pay.a - pay.b + n * 100,
    withheld = (pathId ? pay.c : 1500) + n * 50;
  const bill = purchase.a + n * 118,
    salary =
      (pathId ? Math.min(930000, Math.max(850000, annual.a)) : 850000) +
      n * 30000;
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
  const right = matchesMoney(answer, expected);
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
              disabled={blocked}
              required
              type="number"
              min="0"
              step=".01"
              aria-label={t("Your answer", "आपका जवाब")}
              value={answer}
              onChange={(e) => {
                report("");
                type(e.target.value);
                check(false);
              }}
            />
          </label>
          <button disabled={blocked} className="pill">
            {t("Check", "जाँचें")}
          </button>
          <button
            type="button"
            disabled={blocked}
            aria-label={t("New problem", "नया सवाल")}
            onClick={() => {
              report("");
              advance(round + 1);
              type("");
              check(false);
            }}
          >
            <Shuffle />
          </button>
        </div>
        {live && (
          <div className="oral">
            <button
              type="button"
              disabled={blocked && !recording}
              onClick={() => {
                check(false);
                mic((transcript, message) => {
                  if (message) {
                    report(message);
                    return;
                  }
                  const n = spokenAmount(transcript);
                  check(false);
                  type(n === null ? "" : String(n));
                  report(
                    n === null
                      ? t(
                          "I couldn't isolate one amount. Please type it.",
                          "एक रकम नहीं मिली। कृपया लिखें।",
                        )
                      : t(
                          "Heard " + fmt(n) + ". Review before checking.",
                          "सुना " + fmt(n) + "। जाँचने से पहले पुष्टि करें।",
                        ),
                  );
                });
              }}
            >
              {recording ? <Square /> : <Mic />}
              {recording ? t("Stop", "रोकें") : t("Say answer", "जवाब बोलें")}
            </button>
            <small>
              {t(
                "Say one amount. Sarvam transcribes up to 8 seconds.",
                "एक रकम बोलें। Sarvam 8 सेकंड तक आवाज़ को लिखेगा।",
              )}
            </small>
          </div>
        )}
        <div role="status">
          {!checked && heard}
          {checked &&
            (right
              ? t("Correct! ", "सही! ") + formula + " = " + fmt(expected)
              : t("Try this calculation • ", "यह गणना करें • ") + formula)}
        </div>
      </form>
    </section>
  );
}
